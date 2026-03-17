import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { BarChart3, FileCode, Clock } from "lucide-react";

const programmingLanguages = [
  {
    id: 1,
    name: "Practice C++",
    description: "Master C++ programming with comprehensive practice problems and projects. Learn object-oriented programming, pointers, memory management, and build high-performance applications.",
    icon: "🔷",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-500/20",

    level: "Beginner level",
    available: true,
    highlights: ["OOP", "Pointers", "STL"]
  },
  {
    id: 2,
    name: "Practice Python",
    description: "Learn Python from basics to advanced concepts. Practice with real-world examples, data structures, web development, and automation. Perfect for beginners and professionals alike.",
    icon: "🐍",
    color: "from-yellow-500 to-yellow-600",
    bgColor: "bg-yellow-500/20",

    level: "Beginner level",
    available: true,
    highlights: ["Data Science", "Web Dev", "AI/ML"]
  },
  {
    id: 3,
    name: "Practice Java",
    description: "Complete your Java journey with hands-on coding practice. Master Java fundamentals and advanced concepts...",
    icon: "☕",
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-500/20",

    level: "Beginner level",
    available: true,
    highlights: ["OOP", "Collections", "Projects"]
  },
  {
    id: 4,
    name: "Practice C",
    description: "Build strong programming foundations with C. Learn memory management, pointers, and system programming...",
    icon: "🔵",
    color: "from-blue-600 to-purple-600",
    bgColor: "bg-blue-600/20",

    level: "Beginner level",
    available: false
  },
  {
    id: 5,
    name: "Practice JavaScript",
    description: "Master modern JavaScript development. Learn ES6+, DOM manipulation, and web development fundamentals...",
    icon: "📜",
    color: "from-yellow-400 to-yellow-500",
    bgColor: "bg-yellow-400/20",

    level: "Beginner level",
    available: false
  },
  {
    id: 6,
    name: "Practice C#",
    description: "Learn C# programming for modern application development. Master .NET framework and object-oriented design...",
    icon: "🔮",
    color: "from-purple-500 to-indigo-600",
    bgColor: "bg-purple-500/20",

    level: "Beginner level",
    available: false
  },
  {
    id: 7,
    name: "HTML / CSS Projects",
    description: "Create stunning web interfaces with HTML5 and CSS3. Build responsive websites and modern UI components...",
    icon: "🌐",
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-500/20",

    level: "Beginner level",
    available: false
  },
  {
    id: 8,
    name: "SQL Practice",
    description: "Master database queries and data manipulation. Learn joins, aggregations, and advanced SQL concepts...",
    icon: "🗄️",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-500/20",

    level: "Intermediate level",
    available: false
  }
];

interface TutorialsProps {
  onCourseClick?: (courseId: number, courseName: string) => void;
}

export function Tutorials({ onCourseClick }: TutorialsProps) {
  return (
    <section id="tutorial" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Programming Tutorials
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Master programming fundamentals with our interactive tutorials and practice problems designed for beginners
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programmingLanguages.map((lang) => (
            <Card 
              key={lang.id} 
              onClick={() => onCourseClick?.(lang.id, lang.name)}
              className={`${lang.bgColor} border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 cursor-pointer group`}
            >
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${lang.color} flex items-center justify-center text-2xl mb-3`}>
                    {lang.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {lang.name}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed mb-4">
                    {lang.description}
                  </p>
                </div>

                <div className="space-y-3">

                  
                  {(lang as any).highlights && (
                    <div className="flex gap-1 flex-wrap">
                      {(lang as any).highlights.map((highlight: string, idx: number) => (
                        <Badge 
                          key={idx}
                          variant="secondary"
                          className="text-xs bg-purple-500/20 text-purple-300 border-purple-500/30"
                        >
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-white/60" />
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${lang.level === 'Intermediate level' ? 'bg-orange-500/20 text-orange-300 border-orange-500/30' : 'bg-green-500/20 text-green-300 border-green-500/30'} border`}
                      >
                        {lang.level}
                      </Badge>
                    </div>
                    {!lang.available && (
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-amber-400" />
                        <Badge 
                          variant="secondary" 
                          className="text-xs bg-amber-500/20 text-amber-300 border-amber-500/30"
                        >
                          Coming Soon
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105">
            View All Tutorials
          </button>
        </div>
      </div>
    </section>
  );
}