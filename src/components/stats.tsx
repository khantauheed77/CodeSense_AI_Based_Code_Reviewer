import { Card, CardContent } from "./ui/card";
import { Users, Code, Award, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: <Users className="h-8 w-8" />,
    value: "10,000+",
    label: "Active Learners",
    description: "Students improving their code every day",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20"
  },
  {
    icon: <Code className="h-8 w-8" />,
    value: "500K+",
    label: "Lines of Code Reviewed",
    description: "Code analyzed and improved",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20"
  },
  {
    icon: <Award className="h-8 w-8" />,
    value: "95%",
    label: "Student Satisfaction",
    description: "Would recommend to others",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20"
  },
  {
    icon: <TrendingUp className="h-8 w-8" />,
    value: "3x",
    label: "Faster Learning",
    description: "Average improvement in coding skills",
    color: "from-yellow-500 to-orange-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/20"
  }
];

export function Stats() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="flex items-center justify-center mb-4">
            <div className="h-2 w-2 bg-purple-500 rounded-full mr-2"></div>
            <span className="text-purple-300 text-sm uppercase tracking-wider">Success Stories</span>
          </div>
          <h2 className="text-4xl sm:text-5xl text-white mb-4">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Thousands
            </span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Join a growing community of developers learning to write better code
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className={`${stat.bgColor} ${stat.borderColor} border hover:scale-105 transition-all duration-300 group animate-fade-in-up cursor-pointer`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center">
                  <div className={`mb-4 p-4 rounded-xl bg-gradient-to-r ${stat.color} group-hover:scale-110 transition-transform`}>
                    <div className="text-white">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.value}
                    </div>
                    <div className="text-white font-medium">
                      {stat.label}
                    </div>
                    <p className="text-white/60 text-sm">
                      {stat.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional highlight */}
        <div className="mt-12 text-center animate-fade-in-up animation-delay-500">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30">
            <div className="flex -space-x-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 border-2 border-slate-900"></div>
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 border-2 border-slate-900"></div>
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 border-2 border-slate-900"></div>
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 border-2 border-slate-900"></div>
            </div>
            <span className="text-white/80">
              Join <span className="text-purple-300 font-semibold">10,000+</span> developers learning today
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
