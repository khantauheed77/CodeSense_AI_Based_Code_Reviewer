import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { 
  Lightbulb, 
  Code, 
  Zap, 
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  Info,
  Play,
  Terminal,
  Copy,
  Sparkles,
  BookOpen,
  ArrowLeft
} from "lucide-react";
import { toast } from "sonner";

const codeExamples = {
  javascript: `// Calculate sum and average
const numbers = [10, 20, 30, 40, 50];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}

console.log("Sum:", sum);
console.log("Average:", sum / numbers.length);
console.log("Total numbers:", numbers.length);`,

  python: `# Calculate average score
def calculate_average(scores):
    total = sum(scores)
    return total / len(scores)

scores = [85, 92, 78, 95, 88]
average = calculate_average(scores)
print(f"Average score: {average}")
print(f"Total scores: {len(scores)}")`,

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
    }
}`
};

interface TryItPageProps {
  onNavigate?: (page: string) => void;
  onCourseClick?: (courseId: number, courseName: string) => void;
}

export function TryItPage({ onNavigate, onCourseClick }: TryItPageProps = {}) {
  // Get language from sessionStorage (set by Practice Exercises button)
  const getInitialLanguage = () => {
    const storedLanguage = sessionStorage.getItem('selectedLanguage');
    if (storedLanguage && Object.keys(codeExamples).includes(storedLanguage)) {
      // Clear the stored language after using it
      sessionStorage.removeItem('selectedLanguage');
      return storedLanguage;
    }
    return 'javascript';
  };

  const initialLanguage = getInitialLanguage();
  const [code, setCode] = useState(codeExamples[initialLanguage as keyof typeof codeExamples]);
  const [language, setLanguage] = useState(initialLanguage);
  const [fromTopic, setFromTopic] = useState<{topicId: number, topicTitle: string, courseId: number} | null>(null);

  // Check if navigated from Practice Exercises
  useEffect(() => {
    const topicInfo = sessionStorage.getItem('fromTopic');
    if (topicInfo) {
      setFromTopic(JSON.parse(topicInfo));
    }
  }, []);

  const handleBackToTopic = () => {
    if (fromTopic && onNavigate && onCourseClick) {
      sessionStorage.removeItem('fromTopic');
      onCourseClick(fromTopic.courseId, '');
      setFromTopic(null);
    }
  };
  const [codeOutput, setCodeOutput] = useState("");
  const [hasExecuted, setHasExecuted] = useState(false);
  const [showLineNumbers, setShowLineNumbers] = useState(true);

  // Real JavaScript execution
  const executeJavaScriptCode = (code: string): string => {
    const outputs: string[] = [];
    
    try {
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
      
      const safeEval = new Function('console', code);
      safeEval(customConsole);
      
      return outputs.length > 0 ? outputs.join('\n') : 'No output';
    } catch (error) {
      return `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
    }
  };

  // Simulate other languages
  const simulateCodeExecution = (code: string, lang: string): string => {
    const outputs: string[] = [];
    
    try {
      if (lang === 'javascript') {
        return executeJavaScriptCode(code);
      }

      // Python simulation
      if (lang === 'python') {
        const variables: Record<string, any> = {};
        
        const assignmentMatches = code.match(/(\w+)\s*=\s*(.+)/g);
        if (assignmentMatches) {
          assignmentMatches.forEach(assignment => {
            const [, varName, value] = assignment.match(/(\w+)\s*=\s*(.+)/) || [];
            if (varName && value && !value.includes('(')) {
              try {
                if (value.startsWith('[') && value.endsWith(']')) {
                  variables[varName] = JSON.parse(value.replace(/'/g, '"'));
                } else if (!isNaN(Number(value))) {
                  variables[varName] = Number(value);
                } else {
                  variables[varName] = value.replace(/['"]/g, '');
                }
              } catch (e) {}
            }
          });
        }
        
        const avgMatch = code.match(/calculate_average\((\w+)\)/);
        if (avgMatch && avgMatch[1]) {
          const arrName = avgMatch[1];
          if (variables[arrName] && Array.isArray(variables[arrName])) {
            const sum = variables[arrName].reduce((a: number, b: number) => a + b, 0);
            variables['average'] = sum / variables[arrName].length;
          }
        }
        
        const printMatches = code.match(/print\([^)]+\)/g);
        if (printMatches) {
          printMatches.forEach(match => {
            let content = match.replace(/print\((.*?)\)/, '$1');
            
            if (content.includes('f"') || content.includes("f'")) {
              content = content.replace(/f["']/, '').replace(/["']$/, '');
              content = content.replace(/\{(\w+)\}/g, (_, varName) => {
                return variables[varName] !== undefined ? String(variables[varName]) : varName;
              });
            } else {
              content = content.replace(/^["']|["']$/g, '');
            }
            
            outputs.push(content.trim());
          });
        }
      }

      // C++ simulation
      if (lang === 'cpp') {
        const variables: Record<string, any> = {};
        
        const arrayMatch = code.match(/int\s+(\w+)\[\]\s*=\s*\{([^}]+)\}/);
        if (arrayMatch) {
          const [, arrayName, values] = arrayMatch;
          variables[arrayName] = values.split(',').map(v => parseInt(v.trim()));
        }
        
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
        
        const coutMatches = code.match(/cout\s*<<[^;]+;/g);
        if (coutMatches) {
          coutMatches.forEach(statement => {
            const parts = statement.split('<<');
            parts.forEach((part, idx) => {
              if (idx === 0) return;
              let content = part.replace(/;|\s*endl\s*|\s*$/, '').trim()
                .replace(/^"|"$/g, '');
              
              Object.keys(variables).forEach(varName => {
                if (content === varName) {
                  content = String(variables[varName]);
                }
                if (content.includes(varName + '/')) {
                  const expr = content.replace(varName, String(variables[varName]));
                  try {
                    content = String(eval(expr));
                  } catch (e) {}
                }
              });
              
              if (content && content !== 'endl' && !content.startsWith('cout')) {
                outputs.push(content);
              }
            });
          });
        }
      }

      // Java simulation
      if (lang === 'java') {
        // Basic Java syntax validation
        if (!code.includes('public class') || !code.includes('public static void main')) {
          return 'Error: Missing required Java structure (public class and main method)';
        }
        
        // Check for basic syntax errors
        const openBraces = (code.match(/\{/g) || []).length;
        const closeBraces = (code.match(/\}/g) || []).length;
        if (openBraces !== closeBraces) {
          return 'Error: Mismatched braces { }';
        }
        
        // Check for invalid characters in class declaration
        if (code.includes('public class') && code.match(/public class\s+\w+\s*\(/)) {
          return 'Error: Invalid class syntax - use { } not ( )';
        }
        
        const variables: Record<string, any> = {};
        
        const arrayMatch = code.match(/int\[\]\s+(\w+)\s*=\s*\{([^}]+)\}/);
        if (arrayMatch) {
          const [, arrayName, values] = arrayMatch;
          variables[arrayName] = values.split(',').map(v => parseInt(v.trim()));
          variables[arrayName + '.length'] = variables[arrayName].length;
        }
        
        const forEachMatch = code.match(/for\s*\(\s*int\s+(\w+)\s*:\s*(\w+)\s*\)\s*\{([^}]+)\}/);
        if (forEachMatch) {
          const [, itemVar, arrName, loopBody] = forEachMatch;
          if (loopBody.includes('sum += ') && variables[arrName]) {
            variables['sum'] = variables[arrName].reduce((a: number, b: number) => a + b, 0);
          }
        }
        
        const printMatches = code.match(/System\.out\.println\([^)]+\)/g);
        if (printMatches) {
          printMatches.forEach(match => {
            let content = match.replace(/System\.out\.println\((.*?)\)/, '$1')
              .replace(/^"|"$/g, '').trim();
            
            // Check if it's a variable name
            if (variables[content]) {
              outputs.push(String(variables[content]));
            } else if (content.startsWith('"') && content.endsWith('"')) {
              // String literal
              outputs.push(content.slice(1, -1));
            } else {
              // Try to evaluate expression
              let result = content;
              Object.keys(variables).forEach(varName => {
                result = result.replace(new RegExp(`\\b${varName}\\b`, 'g'), String(variables[varName]));
              });
              try {
                if (result !== content) {
                  result = String(eval(result));
                }
                outputs.push(result);
              } catch (e) {
                outputs.push(content);
              }
            }
          });
        }
      }

      return outputs.length > 0 ? outputs.join('\n') : 'No output generated';
    } catch (error) {
      return `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
    }
  };

  const handleLanguageChange = (newLang: string) => {
    setLanguage(newLang);
    setCode(codeExamples[newLang as keyof typeof codeExamples] || codeExamples.javascript);
    setHasExecuted(false);
  };

  const handleRunCode = () => {
    if (!code.trim()) {
      setCodeOutput('Error: No code to execute');
      setHasExecuted(true);
      return;
    }
    const output = simulateCodeExecution(code, language);
    setCodeOutput(output || 'No output generated');
    setHasExecuted(true);
    toast.success(`✓ Code ${language === 'javascript' ? 'executed' : 'simulated'} successfully!`);
  };

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
  };

  const codeLines = code.split('\n');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 mb-4">
            <Sparkles className="h-4 w-4 text-purple-400" />
            <span className="text-purple-300 text-sm">Interactive Code Playground</span>
          </div>
          <h1 className="text-5xl text-white mb-4">
            Try <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Code Sense</span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Write code, see it run in real-time, and learn with instant feedback
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Code Editor - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Editor Card */}
            <Card className="bg-slate-900/50 backdrop-blur-sm border-purple-500/20 animate-fade-in-up animation-delay-100">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <CardTitle className="text-white flex items-center gap-2">
                    <Code className="h-5 w-5 text-purple-400" />
                    Code Editor
                  </CardTitle>
                  <div className="flex items-center gap-3 flex-wrap">
                    <Select value={language} onValueChange={handleLanguageChange}>
                      <SelectTrigger className="w-40 bg-white/5 border-white/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-white/20">
                        <SelectItem value="javascript" className="text-white">JavaScript</SelectItem>
                        <SelectItem value="python" className="text-white">Python</SelectItem>
                        <SelectItem value="cpp" className="text-white">C++</SelectItem>
                        <SelectItem value="java" className="text-white">Java</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setShowLineNumbers(!showLineNumbers)}
                      className="text-white/70 hover:text-white"
                    >
                      {showLineNumbers ? 'Hide' : 'Show'} Lines
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-950/70 rounded-lg p-4 border border-purple-500/30">
                  <div className="flex">
                    {showLineNumbers && (
                      <div className="pr-4 border-r border-white/10 text-white/30 font-mono text-sm select-none">
                        {codeLines.map((_, i) => (
                          <div key={i} className="leading-6">{i + 1}</div>
                        ))}
                      </div>
                    )}
                    <Textarea
                      value={code}
                      onChange={(e) => {
                        setCode(e.target.value);
                        setHasExecuted(false);
                      }}
                      className="flex-1 min-h-96 bg-transparent border-0 text-white placeholder:text-white/40 font-mono text-sm resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
                      placeholder="Write your code here..."
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <Button 
                    onClick={handleRunCode}
                    disabled={!code.trim()}
                    className="flex-1 shadow-lg shadow-green-500/20 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  >
                    <Play className="mr-2 h-4 w-4" />
                    {language === 'javascript' ? 'Execute Code' : 'Run Simulation'}
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setCode('');
                      setCodeOutput('');
                    }}
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    Clear
                  </Button>
                  {fromTopic && (
                    <Button 
                      variant="outline"
                      onClick={handleBackToTopic}
                      className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back to Topic
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Output Section */}
            {hasExecuted && codeOutput && (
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
          </div>

          {/* Tips Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-900/50 backdrop-blur-sm border-yellow-500/20 sticky top-24 animate-fade-in-up animation-delay-200">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-yellow-400" />
                  Learning Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 rounded-lg border bg-blue-500/10 text-blue-300 border-blue-500/30">
                    <div className="flex items-start gap-2">
                      <Code className="w-4 h-4 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-sm mb-1">Code Structure</h4>
                        <p className="text-xs opacity-90">
                          Use meaningful variable names that describe what the data represents
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg border bg-green-500/10 text-green-300 border-green-500/30">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-sm mb-1">Best Practice</h4>
                        <p className="text-xs opacity-90">
                          {language === 'javascript' && 'Use const for values that won\'t change'}
                          {language === 'python' && 'Follow PEP 8 style guidelines'}
                          {language === 'cpp' && 'Initialize variables before use'}
                          {language === 'java' && 'Use camelCase for method names'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg border bg-yellow-500/10 text-yellow-300 border-yellow-500/30">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-sm mb-1">Watch Out</h4>
                        <p className="text-xs opacity-90">
                          Always validate input parameters to prevent runtime errors
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg border bg-purple-500/10 text-purple-300 border-purple-500/30">
                    <div className="flex items-start gap-2">
                      <Shield className="w-4 h-4 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-sm mb-1">Security</h4>
                        <p className="text-xs opacity-90">
                          Handle errors gracefully and avoid exposing sensitive data
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <h4 className="font-medium text-white mb-3 flex items-center gap-2">
                    <Info className="w-4 h-4 text-blue-400" />
                    Code Stats
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Lines:</span>
                      <Badge variant="secondary" className="bg-white/10 text-white">
                        {code.split('\n').length}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Characters:</span>
                      <Badge variant="secondary" className="bg-white/10 text-white">
                        {code.length}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Language:</span>
                      <Badge className="bg-gradient-to-r from-purple-500 to-blue-500">
                        {language.charAt(0).toUpperCase() + language.slice(1)}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <Button 
                    variant="outline" 
                    className="w-full border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    View Tutorials
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
