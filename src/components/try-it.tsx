import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Lightbulb, Code, Zap, Shield, CheckCircle, AlertTriangle, Info } from "lucide-react";

const sampleCode = {
  python: `def calculate_factorial(n):
    if n == 0:
        return 1
    else:
        return n * calculate_factorial(n-1)

number = 5
result = calculate_factorial(number)
print(f"Factorial of {number} is {result}")`,
  
  javascript: `function calculateFactorial(n) {
    if (n === 0) {
        return 1;
    } else {
        return n * calculateFactorial(n - 1);
    }
}

const number = 5;
const result = calculateFactorial(number);
console.log(\`Factorial of \${number} is \${result}\`);`,
  
  java: `public class Factorial {
    public static int calculateFactorial(int n) {
        if (n == 0) {
            return 1;
        } else {
            return n * calculateFactorial(n - 1);
        }
    }
    
    public static void main(String[] args) {
        int number = 5;
        int result = calculateFactorial(number);
        System.out.println("Factorial of " + number + " is " + result);
    }
}`
};

const smartTips = {
  general: [
    {
      icon: <Code className="w-4 h-4" />,
      title: "Code Structure",
      tip: "Use meaningful variable names that describe what the data represents",
      type: "info"
    },
    {
      icon: <Lightbulb className="w-4 h-4" />,
      title: "Best Practice",
      tip: "Add comments to explain complex logic or algorithms",
      type: "tip"
    },
    {
      icon: <Shield className="w-4 h-4" />,
      title: "Error Handling",
      tip: "Always validate input parameters to prevent runtime errors",
      type: "warning"
    }
  ],
  python: [
    {
      icon: <Zap className="w-4 h-4" />,
      title: "Python Tip",
      tip: "Use f-strings for string formatting instead of % or .format()",
      type: "tip"
    },
    {
      icon: <CheckCircle className="w-4 h-4" />,
      title: "PEP 8",
      tip: "Follow PEP 8 naming conventions: snake_case for functions and variables",
      type: "success"
    }
  ],
  javascript: [
    {
      icon: <Zap className="w-4 h-4" />,
      title: "JavaScript Tip",
      tip: "Use const for values that won't change, let for variables that will",
      type: "tip"
    },
    {
      icon: <AlertTriangle className="w-4 h-4" />,
      title: "Type Safety",
      tip: "Use strict equality (===) instead of loose equality (==)",
      type: "warning"
    }
  ],
  java: [
    {
      icon: <CheckCircle className="w-4 h-4" />,
      title: "Java Convention",
      tip: "Use camelCase for method names and variables, PascalCase for classes",
      type: "success"
    },
    {
      icon: <Shield className="w-4 h-4" />,
      title: "Memory Management",
      tip: "Consider using StringBuilder for multiple string concatenations",
      type: "warning"
    }
  ]
};

export function TryIt() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simulate analysis
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 2000);
  };

  const loadSample = () => {
    setCode(sampleCode[language as keyof typeof sampleCode] || sampleCode.python);
  };

  const currentTips = [...smartTips.general, ...(smartTips[language as keyof typeof smartTips] || [])];

  const getTipTypeStyle = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'warning':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'tip':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      default:
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
    }
  };

  return (
    <section id="tryit" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Try Code Sense
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Paste your code below and get instant AI-powered feedback to improve your programming skills
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Code Input Section */}
          <div className="lg:col-span-2">
            <Card className="bg-white/5 border-white/10 h-full">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <CardTitle className="text-xl text-white">Code Editor</CardTitle>
                  <div className="flex items-center gap-3">
                    <Select value={language} onValueChange={setLanguage}>
                      <SelectTrigger className="w-40 bg-white/5 border-white/20 text-white">
                        <SelectValue placeholder="Language" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-white/20">
                        <SelectItem value="python" className="text-white">Python</SelectItem>
                        <SelectItem value="javascript" className="text-white">JavaScript</SelectItem>
                        <SelectItem value="java" className="text-white">Java</SelectItem>
                        <SelectItem value="cpp" className="text-white">C++</SelectItem>
                        <SelectItem value="csharp" className="text-white">C#</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button 
                      variant="outline" 
                      onClick={loadSample}
                      className="border-white/20 text-white hover:bg-white/10"
                    >
                      Load Sample
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Paste your code here or click 'Load Sample' to try with example code..."
                  className="min-h-96 bg-slate-900/50 border-white/20 text-white placeholder:text-white/40 font-mono text-sm resize-none"
                />
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    onClick={handleAnalyze}
                    disabled={!code.trim() || isAnalyzing}
                    className="flex-1"
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 mr-2" />
                        Analyze Code
                      </>
                    )}
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setCode("")}
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    Clear
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tips Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-white/5 border-white/10 h-full">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-400" />
                  Smart Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-white/60 mb-4">
                  {language === "python" && "Python-specific tips and general coding advice"}
                  {language === "javascript" && "JavaScript best practices and coding tips"}
                  {language === "java" && "Java conventions and optimization tips"}
                  {!["python", "javascript", "java"].includes(language) && "General coding tips and best practices"}
                </div>

                <div className="space-y-3">
                  {currentTips.map((tip, index) => (
                    <div 
                      key={index}
                      className={`p-3 rounded-lg border ${getTipTypeStyle(tip.type)}`}
                    >
                      <div className="flex items-start gap-2">
                        <div className="mt-0.5">
                          {tip.icon}
                        </div>
                        <div>
                          <h4 className="font-medium text-sm mb-1">
                            {tip.title}
                          </h4>
                          <p className="text-xs opacity-90">
                            {tip.tip}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10">
                  <h4 className="font-medium text-white mb-2 flex items-center gap-2">
                    <Info className="w-4 h-4 text-blue-400" />
                    Quick Stats
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/60">Lines of code:</span>
                      <Badge variant="secondary" className="bg-white/10 text-white">
                        {code.split('\n').length}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Characters:</span>
                      <Badge variant="secondary" className="bg-white/10 text-white">
                        {code.length}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Language:</span>
                      <Badge variant="secondary" className="bg-white/10 text-white">
                        {language.charAt(0).toUpperCase() + language.slice(1)}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Analysis Results (shown when analyzing is complete) */}
        {isAnalyzing && (
          <Card className="bg-white/5 border-white/10 mt-8">
            <CardHeader>
              <CardTitle className="text-xl text-white">Analysis in Progress...</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mr-4"></div>
                <span className="text-white/70">Analyzing your code for improvements...</span>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}