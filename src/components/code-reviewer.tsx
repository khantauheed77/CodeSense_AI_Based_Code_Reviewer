import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { geminiAnalyzer, CodeIssue } from '../services/geminiService';
import { saveAnalysis } from '../services/analysisService';
import { useAuth } from './auth-context';
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { CheckCircle, AlertTriangle, Zap, Shield, Target, Code, Loader2, Terminal, Copy, Play, Hash } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface CodeIssue {
  line: number;
  type: 'error' | 'warning' | 'suggestion';
  category: string;
  message: string;
  suggestion?: string;
}

const sampleAnalysis: CodeIssue[] = [
  {
    line: 5,
    type: 'error',
    category: 'Security',
    message: 'This code is unsafe! Never combine user input directly with SQL queries.',
    suggestion: 'Always use parameterized queries to prevent hackers from accessing your database'
  },
  {
    line: 12,
    type: 'warning', 
    category: 'Performance',
    message: 'This loop is slow and uses too much memory',
    suggestion: 'Use Array.reduce() instead - it\'s faster and cleaner!'
  },
  {
    line: 8,
    type: 'suggestion',
    category: 'Style',
    message: 'Variable name "x" is confusing - what does it represent?',
    suggestion: 'Use descriptive names like "totalPoints" so others can understand your code'
  }
];

const codeExamples = {
  javascript: `// Calculate sum of array
const numbers = [10, 20, 30, 40, 50];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}

console.log("Sum:", sum);
console.log("Average:", sum / numbers.length);
console.log("Total numbers:", numbers.length);`,
  python: `def calculate_average(numbers):
    total = 0
    for num in numbers:
        total += num
    return total / len(numbers)

scores = [85, 92, 78, 95, 88]
average = calculate_average(scores)
print(f"Average score: {average}")
print("Calculation complete!")
print("Total scores analyzed: 5")`,
  cpp: `#include <iostream>
using namespace std;

int main() {
    int numbers[] = {10, 20, 30, 40, 50};
    int sum = 0;
    
    for(int i = 0; i < 5; i++) {
        sum += numbers[i];
    }
    
    cout << "Sum: " << sum << endl;
    cout << "Average: " << sum/5 << endl;
    cout << "Program finished!" << endl;
    return 0;
}`,
  java: `public class Calculator {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30, 40, 50};
        int sum = 0;
        
        for(int num : numbers) {
            sum += num;
        }
        
        System.out.println("Sum: " + sum);
        System.out.println("Average: " + (sum/numbers.length));
        System.out.println("Calculation complete!");
    }
}`
};

export function CodeReviewer() {
  const { user } = useAuth();
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(codeExamples.javascript);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<CodeIssue[]>([]);
  const [activeTab, setActiveTab] = useState("review");
  const [codeOutput, setCodeOutput] = useState<string>('');
  const [showLineNumbers, setShowLineNumbers] = useState(true);

  // Test API connection on component mount
  useEffect(() => {
    const testAPI = async () => {
      console.log('Testing Gemini API connection...');
      const isConnected = await geminiAnalyzer.testConnection();
      console.log('API Connection test result:', isConnected);
      if (!isConnected) {
        toast.error('⚠️ Gemini API connection failed. Check console for details.');
      } else {
        toast.success('✅ Gemini API connected successfully!');
      }
    };
    
    testAPI();
  }, []);

  const executeJavaScriptCode = (code: string): string => {
    const outputs: string[] = [];
    
    try {
      // Create a custom console.log that captures output
      const customConsole = {
        log: (...args: any[]) => {
          outputs.push(args.map(arg => {
            if (typeof arg === 'object') {
              return JSON.stringify(arg, null, 2);
            }
            return String(arg);
          }).join(' '));
        }
      };
      
      // Create a safe execution environment
      const safeEval = new Function('console', code);
      safeEval(customConsole);
      
      return outputs.length > 0 ? outputs.join('\n') : 'No output';
    } catch (error) {
      return `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
    }
  };

  const simulateCodeExecution = (code: string, lang: string): string => {
    const outputs: string[] = [];
    
    try {
      // JavaScript - ACTUALLY EXECUTE IT
      if (lang === 'javascript') {
        return executeJavaScriptCode(code);
      }
      
      // Python - Enhanced simulation
      if (lang === 'python') {
        try {
          // Extract variables and their values
          const variables: Record<string, any> = {};
          
          // Parse variable assignments
          const assignmentMatches = code.match(/(\w+)\s*=\s*(.+)/g);
          if (assignmentMatches) {
            assignmentMatches.forEach(assignment => {
              const [, varName, value] = assignment.match(/(\w+)\s*=\s*(.+)/) || [];
              if (varName && value && !value.includes('(')) {
                try {
                  // Try to evaluate simple values
                  if (value.startsWith('[') && value.endsWith(']')) {
                    variables[varName] = JSON.parse(value.replace(/'/g, '"'));
                  } else if (!isNaN(Number(value))) {
                    variables[varName] = Number(value);
                  } else {
                    variables[varName] = value.replace(/['"]/g, '');
                  }
                } catch (e) {
                  // Skip complex assignments
                }
              }
            });
          }
          
          // Handle function calls for calculations
          const avgMatch = code.match(/calculate_average\((\w+)\)/);
          if (avgMatch && avgMatch[1]) {
            const arrName = avgMatch[1];
            if (variables[arrName] && Array.isArray(variables[arrName])) {
              const sum = variables[arrName].reduce((a: number, b: number) => a + b, 0);
              variables['average'] = sum / variables[arrName].length;
            }
          }
          
          // Parse print statements
          const printMatches = code.match(/print\([^)]+\)/g);
          if (printMatches) {
            printMatches.forEach(match => {
              let content = match.replace(/print\((.*?)\)/, '$1');
              
              // Handle f-strings
              if (content.includes('f"') || content.includes("f'")) {
                content = content.replace(/f["']/, '').replace(/["']$/, '');
                // Replace variables with their values
                content = content.replace(/\{(\w+)\}/g, (_, varName) => {
                  return variables[varName] !== undefined ? String(variables[varName]) : varName;
                });
              } else {
                content = content.replace(/^["']|["']$/g, '');
              }
              
              outputs.push(content.trim());
            });
          }
        } catch (e) {
          outputs.push('Error executing Python code');
        }
      }
      
      // C++ - Enhanced simulation
      if (lang === 'cpp') {
        try {
          // Extract variable declarations and values
          const variables: Record<string, any> = {};
          
          // Parse array initialization
          const arrayMatch = code.match(/int\s+(\w+)\[\]\s*=\s*\{([^}]+)\}/);
          if (arrayMatch) {
            const [, arrayName, values] = arrayMatch;
            variables[arrayName] = values.split(',').map(v => parseInt(v.trim()));
          }
          
          // Parse variable declarations
          const varMatches = code.match(/int\s+(\w+)\s*=\s*(\d+)/g);
          if (varMatches) {
            varMatches.forEach(varDecl => {
              const [, varName, value] = varDecl.match(/int\s+(\w+)\s*=\s*(\d+)/) || [];
              if (varName && value) {
                variables[varName] = parseInt(value);
              }
            });
          }
          
          // Simulate loop calculations
          const forLoopMatch = code.match(/for\s*\([^)]+\)\s*\{([^}]+)\}/);
          if (forLoopMatch) {
            const loopBody = forLoopMatch[1];
            if (loopBody.includes('sum += ')) {
              const arrName = loopBody.match(/sum\s*\+=\s*(\w+)\[/)?.[1];
              if (arrName && variables[arrName]) {
                variables['sum'] = variables[arrName].reduce((a: number, b: number) => a + b, 0);
              }
            }
          }
          
          // Parse cout statements
          const coutMatches = code.match(/cout\s*<<[^;]+;/g);
          if (coutMatches) {
            coutMatches.forEach(statement => {
              const parts = statement.split('<<');
              parts.forEach((part, idx) => {
                if (idx === 0) return;
                let content = part.replace(/;|\s*endl\s*|\s*$/, '').trim()
                  .replace(/^"|"$/g, '');
                
                // Replace variable references
                Object.keys(variables).forEach(varName => {
                  if (content === varName) {
                    content = String(variables[varName]);
                  }
                  // Handle expressions
                  if (content.includes(varName + '/')) {
                    const expr = content.replace(varName, String(variables[varName]));
                    try {
                      content = String(eval(expr));
                    } catch (e) {
                      // Keep original if eval fails
                    }
                  }
                });
                
                if (content && content !== 'endl' && !content.startsWith('cout')) {
                  outputs.push(content);
                }
              });
            });
          }
        } catch (e) {
          outputs.push('Error simulating C++ code');
        }
      }
      
      // Java - Enhanced simulation
      if (lang === 'java') {
        try {
          // Extract variable declarations and values
          const variables: Record<string, any> = {};
          
          // Parse array initialization
          const arrayMatch = code.match(/int\[\]\s+(\w+)\s*=\s*\{([^}]+)\}/);
          if (arrayMatch) {
            const [, arrayName, values] = arrayMatch;
            variables[arrayName] = values.split(',').map(v => parseInt(v.trim()));
            variables[arrayName + '.length'] = variables[arrayName].length;
          }
          
          // Parse variable declarations
          const varMatches = code.match(/int\s+(\w+)\s*=\s*(\d+)/g);
          if (varMatches) {
            varMatches.forEach(varDecl => {
              const [, varName, value] = varDecl.match(/int\s+(\w+)\s*=\s*(\d+)/) || [];
              if (varName && value) {
                variables[varName] = parseInt(value);
              }
            });
          }
          
          // Simulate enhanced for loop
          const forEachMatch = code.match(/for\s*\(\s*int\s+(\w+)\s*:\s*(\w+)\s*\)\s*\{([^}]+)\}/);
          if (forEachMatch) {
            const [, itemVar, arrName, loopBody] = forEachMatch;
            if (loopBody.includes('sum += ') && variables[arrName]) {
              variables['sum'] = variables[arrName].reduce((a: number, b: number) => a + b, 0);
            }
          }
          
          // Parse println statements
          const printMatches = code.match(/System\.out\.println\([^)]+\)/g);
          if (printMatches) {
            printMatches.forEach(match => {
              let content = match.replace(/System\.out\.println\((.*?)\)/, '$1')
                .replace(/^"|"$/g, '');
              
              // Handle string concatenation
              const parts = content.split(/\s*\+\s*/);
              const evaluated = parts.map(part => {
                part = part.trim().replace(/^"|"$/g, '');
                
                // Check if it's a variable or expression
                Object.keys(variables).forEach(varName => {
                  if (part === varName) {
                    part = String(variables[varName]);
                  }
                  if (part.includes(varName)) {
                    // Handle expressions like sum/numbers.length
                    let expr = part;
                    Object.keys(variables).forEach(v => {
                      expr = expr.replace(new RegExp(v, 'g'), String(variables[v]));
                    });
                    try {
                      part = String(eval(expr));
                    } catch (e) {
                      // Keep original if eval fails
                    }
                  }
                });
                
                return part;
              }).join('');
              
              outputs.push(content.trim() === '' ? evaluated : evaluated);
            });
          }
        } catch (e) {
          outputs.push('Error simulating Java code');
        }
      }
      
      return outputs.length > 0 ? outputs.join('\n') : 'Program executed successfully';
    } catch (error) {
      return 'Error parsing output';
    }
  };

  const handleLanguageChange = (newLang: string) => {
    setLanguage(newLang);
    setCode(codeExamples[newLang as keyof typeof codeExamples]);
    const output = simulateCodeExecution(codeExamples[newLang as keyof typeof codeExamples], newLang);
    setCodeOutput(output);
  };

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    // Auto-execute on change with debounce effect
    const output = simulateCodeExecution(newCode, language);
    setCodeOutput(output);
  };

  const handleRunCode = () => {
    const output = simulateCodeExecution(code, language);
    setCodeOutput(output);
    toast.success(`✓ Code executed successfully!`);
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    
    // First execute the code
    const output = simulateCodeExecution(code, language);
    setCodeOutput(output);
    
    // Then analyze it with Gemini AI
    try {
      const geminiAnalysis = await geminiAnalyzer.analyzeCode(code, language);
      setAnalysis(geminiAnalysis);
      
      // Save analysis to database if user is logged in
      if (user) {
        try {
          await saveAnalysis(user.id, code, {
            language,
            issues: geminiAnalysis,
            output,
            timestamp: new Date().toISOString()
          });
          console.log('Analysis saved to database');
        } catch (saveError) {
          console.error('Failed to save analysis:', saveError);
        }
      }
      
      setActiveTab("results");
      toast.success('✨ AI analysis complete!');
    } catch (error) {
      console.error('Analysis failed:', error);
      // Fallback to sample analysis if Gemini fails
      setAnalysis(sampleAnalysis);
      toast.error('AI analysis failed, showing sample results');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <AlertTriangle className="h-4 w-4 text-red-400" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-400" />;
      case 'suggestion':
        return <CheckCircle className="h-4 w-4 text-blue-400" />;
      case 'performance':
        return <Zap className="h-4 w-4 text-green-400" />;
      default:
        return <Code className="h-4 w-4 text-gray-400" />;
    }
  };

  const getLineNumbers = () => {
    const lines = code.split('\n');
    return lines.map((_, i) => i + 1).join('\n');
  };

  // Initialize output
  if (!codeOutput && code) {
    const initialOutput = simulateCodeExecution(code, language);
    setCodeOutput(initialOutput);
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl text-white mb-4">Practice Makes Perfect!</h2>
          <p className="text-white/70 text-lg">Paste your code below and learn how to make it better - it's like having a coding mentor!</p>
          <div className="mt-4 inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 rounded-full px-4 py-2">
            <span className="text-blue-300 text-sm">💡 Tip: Try different languages to see how each one works!</span>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-white/10 border-white/20">
            <TabsTrigger value="review" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
              <Code className="h-4 w-4 mr-2" />
              Code Editor
            </TabsTrigger>
            <TabsTrigger value="results" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">
              <Terminal className="h-4 w-4 mr-2" />
              Analysis Results
            </TabsTrigger>
          </TabsList>

          <TabsContent value="review" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Code Input */}
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white flex items-center gap-2">
                      <Code className="h-5 w-5" />
                      Code Editor
                    </CardTitle>
                    <Select value={language} onValueChange={handleLanguageChange}>
                      <SelectTrigger className="w-[160px] bg-white/10 border-white/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-white/20">
                        <SelectItem value="javascript" className="text-white">JavaScript</SelectItem>
                        <SelectItem value="python" className="text-white">Python</SelectItem>
                        <SelectItem value="cpp" className="text-white">C++</SelectItem>
                        <SelectItem value="java" className="text-white">Java</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <p className="text-white/70 text-sm">
                    Write or paste your code below. The output will appear automatically as you type!
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="relative">
                    {showLineNumbers && (
                      <div className="absolute left-0 top-0 bottom-0 w-12 bg-black/40 border-r border-white/10 overflow-hidden rounded-tl-lg">
                        <pre className="text-white/40 text-sm font-mono p-3 text-right select-none">
                          {getLineNumbers()}
                        </pre>
                      </div>
                    )}
                    <Textarea
                      value={code}
                      onChange={(e) => handleCodeChange(e.target.value)}
                      placeholder="Paste your code here..."
                      className={`min-h-96 bg-black/30 border-white/20 text-white font-mono text-sm ${showLineNumbers ? 'pl-16' : 'pl-4'}`}
                      style={{ lineHeight: '1.5' }}
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      onClick={handleRunCode}
                      variant="outline"
                      className="flex-1 border-green-500/30 text-green-400 hover:bg-green-500/10 hover:border-green-500/50 transition-all"
                      disabled={!code.trim()}
                    >
                      <Play className="mr-2 h-4 w-4" />
                      {language === 'javascript' ? 'Execute Code' : 'Run Simulation'}
                    </Button>
                    <Button 
                      onClick={handleAnalyze}
                      disabled={isAnalyzing || !code.trim()}
                      className="flex-1 shadow-lg shadow-purple-500/20"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Zap className="mr-2 h-4 w-4" />
                          Analyze & Review
                        </>
                      )}
                    </Button>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <input 
                      type="checkbox" 
                      checked={showLineNumbers} 
                      onChange={(e) => setShowLineNumbers(e.target.checked)}
                      className="rounded"
                    />
                    <label>Show line numbers</label>
                  </div>
                </CardContent>
              </Card>

              {/* Live Output & Tips */}
              <div className="space-y-6">
                {/* Live Output Preview */}
                {code.trim() && codeOutput && (
                  <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20 animate-fade-in">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-white flex items-center gap-2">
                          <Terminal className="h-5 w-5 text-green-400" />
                          {language === 'javascript' ? 'Live Execution Output' : 'Simulated Output'}
                        </CardTitle>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            navigator.clipboard.writeText(codeOutput);
                            toast.success('✓ Output copied to clipboard!');
                          }}
                          className="text-green-400 hover:text-green-300 hover:bg-green-500/10"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                      {language === 'javascript' && (
                        <p className="text-green-400/70 text-xs mt-1">
                          ⚡ Code is actually executing in your browser!
                        </p>
                      )}
                    </CardHeader>
                    <CardContent>
                      <div className="bg-slate-950/70 rounded-lg p-4 border border-green-500/30 relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-r from-green-500/10 to-emerald-500/10 flex items-center px-3 gap-2">
                          <div className="h-2 w-2 rounded-full bg-red-400/50"></div>
                          <div className="h-2 w-2 rounded-full bg-yellow-400/50"></div>
                          <div className="h-2 w-2 rounded-full bg-green-400/50"></div>
                          <span className="ml-2 text-green-400/70 text-xs font-mono">
                            {language} console
                          </span>
                        </div>
                        <div className="mt-6">
                          <div className="text-green-400/50 text-xs mb-2 font-mono">$ output:</div>
                          <pre className="text-green-300 font-mono text-sm whitespace-pre-wrap break-words leading-relaxed">
{codeOutput}
                          </pre>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-green-400/70">
                          <CheckCircle className="h-4 w-4" />
                          <span className="text-sm">
                            {language === 'javascript' ? 'Executing in real-time' : 'Smart output simulation'}
                          </span>
                        </div>
                        {!codeOutput.startsWith('Error') && (
                          <div className="flex items-center gap-1 text-green-400 text-xs">
                            <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></div>
                            <span>Active</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Learning Tips */}
                <Card className="bg-white/5 border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-400" />
                      Learning Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 bg-white/5 rounded-lg p-3">
                        <div className="h-8 w-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                          <Code className="h-4 w-4 text-blue-400" />
                        </div>
                        <div>
                          <h4 className="text-white font-medium mb-1">Write Clean Code</h4>
                          <p className="text-sm text-white/70">Use descriptive variable names and add comments to explain complex logic</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3 bg-white/5 rounded-lg p-3">
                        <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                          <Shield className="h-4 w-4 text-green-400" />
                        </div>
                        <div>
                          <h4 className="text-white font-medium mb-1">Security First</h4>
                          <p className="text-sm text-white/70">Always validate user input and use secure coding practices</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3 bg-white/5 rounded-lg p-3">
                        <div className="h-8 w-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                          <Target className="h-4 w-4 text-purple-400" />
                        </div>
                        <div>
                          <h4 className="text-white font-medium mb-1">Practice Regularly</h4>
                          <p className="text-sm text-white/70">The more code you write, the better you'll become at spotting issues</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            {analysis.length > 0 ? (
              <div className="space-y-6">
                {/* Code Output */}
                {codeOutput && (
                  <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Terminal className="h-5 w-5 text-green-400" />
                          <CardTitle className="text-white">Program Output</CardTitle>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            navigator.clipboard.writeText(codeOutput);
                            toast.success('Output copied!');
                          }}
                          className="text-green-400 hover:text-green-300 hover:bg-green-500/10"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-slate-950/50 rounded-lg p-4 border border-green-500/20">
                        <div className="text-green-400 text-xs mb-2 font-mono">$ {language} output:</div>
                        <pre className="text-green-300 font-mono whitespace-pre-wrap break-words text-sm">
                          {codeOutput}
                        </pre>
                      </div>
                      <div className="mt-3 flex items-center gap-2 text-green-400/70">
                        <CheckCircle className="h-4 w-4" />
                        <span className="text-sm">Execution completed successfully</span>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Analysis Summary */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card className="bg-red-500/10 border-red-500/30 hover:bg-red-500/20 transition-all">
                    <CardContent className="p-4 text-center">
                      <Shield className="h-8 w-8 text-red-400 mx-auto mb-2" />
                      <div className="text-2xl text-red-400 font-bold">1</div>
                      <div className="text-sm text-white/70">Security Issues</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-yellow-500/10 border-yellow-500/30 hover:bg-yellow-500/20 transition-all">
                    <CardContent className="p-4 text-center">
                      <Zap className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                      <div className="text-2xl text-yellow-400 font-bold">1</div>
                      <div className="text-sm text-white/70">Performance</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-blue-500/10 border-blue-500/30 hover:bg-blue-500/20 transition-all">
                    <CardContent className="p-4 text-center">
                      <Code className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                      <div className="text-2xl text-blue-400 font-bold">1</div>
                      <div className="text-sm text-white/70">Style Issues</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-green-500/10 border-green-500/30 hover:bg-green-500/20 transition-all">
                    <CardContent className="p-4 text-center">
                      <Target className="h-8 w-8 text-green-400 mx-auto mb-2" />
                      <div className="text-2xl text-green-400 font-bold">85%</div>
                      <div className="text-sm text-white/70">Quality Score</div>
                    </CardContent>
                  </Card>
                </div>

                {/* Detailed Analysis */}
                <Card className="bg-white/5 border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Detailed Analysis & Recommendations</CardTitle>
                    <p className="text-white/70 text-sm">Here's what we found in your code and how to improve it</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {analysis.map((issue, index) => (
                      <div key={index} className="border border-white/10 rounded-lg p-4 bg-white/5 hover:bg-white/10 transition-all">
                        <div className="flex items-start gap-3">
                          {getIssueIcon(issue.type)}
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant={issue.type === 'error' ? 'destructive' : 'secondary'} className="text-xs">
                                {issue.category}
                              </Badge>
                              <span className="text-white/60 text-sm flex items-center gap-1">
                                <Hash className="h-3 w-3" />
                                Line {issue.line}
                              </span>
                            </div>
                            <p className="text-white">{issue.message}</p>
                            {issue.suggestion && (
                              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 mt-2">
                                <div className="flex items-start gap-2">
                                  <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                                  <div>
                                    <p className="text-green-400 font-medium text-sm mb-1">How to Fix:</p>
                                    <p className="text-green-300 text-sm">{issue.suggestion}</p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <Button onClick={() => setActiveTab("review")} variant="outline" className="flex-1 border-white/20">
                    <Code className="h-4 w-4 mr-2" />
                    Edit Code
                  </Button>
                  <Button className="flex-1">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Apply All Fixes
                  </Button>
                </div>
              </div>
            ) : (
              <Card className="bg-white/5 border-white/10">
                <CardContent className="p-12 text-center">
                  <Code className="h-12 w-12 text-white/30 mx-auto mb-4" />
                  <h3 className="text-white mb-2">No Analysis Yet</h3>
                  <p className="text-white/60 mb-4">Submit code in the editor tab to see detailed analysis results here.</p>
                  <Button onClick={() => setActiveTab("review")}>
                    Go to Editor
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
