import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { PlayCircle, BookOpen, Users, Star } from "lucide-react";

const steps = [
  {
    step: "1",
    title: "Paste Your Code",
    description: "Copy and paste any code you're working on - Python, JavaScript, Java, or any language!",
    icon: <BookOpen className="h-6 w-6 text-blue-400" />
  },
  {
    step: "2", 
    title: "Get Instant Feedback",
    description: "Code Sense will analyze your code and explain what's good and what could be improved.",
    icon: <Star className="h-6 w-6 text-yellow-400" />
  },
  {
    step: "3",
    title: "Learn & Improve",
    description: "Follow the friendly suggestions to make your code better and learn new techniques!",
    icon: <Users className="h-6 w-6 text-green-400" />
  }
];

export function GettingStarted() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <div className="h-2 w-2 bg-purple-500 rounded-full mr-2"></div>
            <span className="text-purple-300 text-sm uppercase tracking-wider">Getting Started</span>
          </div>
          <h2 className="text-4xl sm:text-5xl text-white mb-4">
            Ready to Start Learning?
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              It's Super Easy!
            </span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            No experience required! Follow these simple steps and start improving your coding skills today.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <Card key={index} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300 relative">
              <div className="absolute -top-4 left-6">
                <div className="h-8 w-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  {step.step}
                </div>
              </div>
              <CardHeader className="pt-8">
                <CardTitle className="text-white flex items-center gap-3">
                  {step.icon}
                  {step.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/70 leading-relaxed">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Video Tutorial Section */}
        <Card className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500/20 mb-16">
          <CardContent className="p-12 text-center">
            <PlayCircle className="h-16 w-16 text-white mx-auto mb-6" />
            <h3 className="text-2xl text-white mb-4">Watch Our 5-Minute Tutorial</h3>
            <p className="text-white/70 mb-6 max-w-2xl mx-auto">
              See Code Sense in action! This quick video shows you exactly how to use the platform 
              and get the most out of your learning experience.
            </p>
            <Button>
              <PlayCircle className="mr-2 h-4 w-4" />
              Watch Tutorial
            </Button>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">💡 Do I need coding experience?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-white/70">
                Not at all! Code Sense is perfect for complete beginners. We explain everything in simple terms 
                and help you learn step by step.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">🔒 Is my code private?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-white/70">
                Yes! Your code is only used to give you feedback. We don't store or share your code with anyone else.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">💻 Which languages are supported?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-white/70">
                We support all popular programming languages including Python, JavaScript, Java, C++, and many more!
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">🆓 Is it really free?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-white/70">
                Yes! Code Sense is completely free for students and beginners. Start learning today with no cost!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}