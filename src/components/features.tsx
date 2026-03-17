import { Card, CardContent } from "./ui/card";
import { 
  Shield, 
  Zap, 
  Search, 
  BarChart3, 
  Bug, 
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Code
} from "lucide-react";

const features = [
  {
    icon: <Search className="h-8 w-8 text-blue-400" />,
    title: "Instant Code Review",
    description: "Get friendly feedback on your code instantly! Learn what's working well and what could be better.",
    badge: "Beginner-Friendly"
  },
  {
    icon: <Shield className="h-8 w-8 text-green-400" />,
    title: "Security Learning",
    description: "Learn how to write safe code that protects against hackers and data breaches.",
    badge: "Stay Safe"
  },
  {
    icon: <Zap className="h-8 w-8 text-yellow-400" />,
    title: "Make Code Faster", 
    description: "Learn simple tricks to make your programs run faster and use less memory.",
    badge: "Speed Tips"
  },
  {
    icon: <Bug className="h-8 w-8 text-red-400" />,
    title: "Bug Hunter",
    description: "Find and fix bugs before they cause problems. Learn debugging like a pro!",
    badge: "Bug Fixes"
  },
  {
    icon: <RefreshCw className="h-8 w-8 text-purple-400" />,
    title: "Code Cleanup",
    description: "Learn how to organize and clean up messy code so it's easy to read and understand.",
    badge: "Clean Code"
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-cyan-400" />,
    title: "Progress Tracking",
    description: "See how much you're improving! Track your coding skills as you learn and grow.",
    badge: "Level Up"
  }
];

export function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <div className="h-2 w-2 bg-purple-500 rounded-full mr-2"></div>
            <span className="text-purple-300 text-sm uppercase tracking-wider">Features</span>
          </div>
          <h2 className="text-4xl sm:text-5xl text-white mb-4">
            Everything You Need to
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Learn Coding
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white/5 border-white/10 hover:bg-white/10 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 group">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-white/10 group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:to-blue-500 transition-all">
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h3 className="text-white group-hover:text-white/90">{feature.title}</h3>
                      <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full border border-purple-500/30 group-hover:bg-purple-500/30 transition-colors">
                        {feature.badge}
                      </span>
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional feature showcase */}
        <div className="mt-16 grid lg:grid-cols-3 gap-8">
          <Card className="bg-white/5 border-white/10 lg:col-span-2">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-3 w-3 bg-green-400 rounded-full"></div>
                <h3 className="text-white text-xl">Real-time Code Analysis</h3>
              </div>
              <div className="bg-black/40 rounded-lg p-4 border border-white/10">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-green-300 text-sm">Security scan completed - No vulnerabilities found</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-4 w-4 text-yellow-400" />
                    <span className="text-yellow-300 text-sm">Performance warning - Consider optimizing loop on line 23</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Code className="h-4 w-4 text-blue-400" />
                    <span className="text-blue-300 text-sm">Style suggestion - Use const instead of var for immutable variables</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-8">
              <div className="text-center">
                <div className="h-16 w-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-white text-lg mb-2">Code Quality Score</h3>
                <div className="text-4xl text-white mb-2">94%</div>
                <p className="text-white/60 text-sm">Excellent code quality with minor improvements suggested</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}