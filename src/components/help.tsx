import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Mail, MessageCircle, Phone, MapPin, Code2, Users, Zap, Shield } from "lucide-react";

export function Help() {
  return (
    <section id="help" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Help & Support
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Get the help you need to become a better programmer. We're here to support your coding journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Contact Section */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center gap-2">
                <MessageCircle className="w-6 h-6 text-purple-400" />
                Contact Us
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Name</label>
                  <Input 
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Email</label>
                  <Input 
                    type="email"
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Message</label>
                  <Textarea 
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40 min-h-32"
                    placeholder="How can we help you with your coding journey?"
                  />
                </div>
                <Button className="w-full">
                  Send Message
                </Button>
              </form>

              <div className="pt-6 border-t border-white/10">
                <h4 className="text-lg font-semibold text-white mb-4">Get in Touch</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-white/70">
                    <Mail className="w-5 h-5 text-purple-400" />
                    <span>support@codesense.ai</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70">
                    <Phone className="w-5 h-5 text-purple-400" />
                    <span>+919689107503</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70">
                    <MapPin className="w-5 h-5 text-purple-400" />
                    <span>Bangalore, India</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* About Us Section */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center gap-2">
                <Users className="w-6 h-6 text-blue-400" />
                About Code Sense
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="text-white/70 leading-relaxed mb-4">
                  Code Sense is an AI-powered platform designed specifically for coding beginners. 
                  We believe that everyone should have access to intelligent, personalized feedback 
                  that helps them learn programming fundamentals and develop better coding habits.
                </p>
                <p className="text-white/70 leading-relaxed">
                  Our mission is to make code review accessible, educational, and encouraging for 
                  developers at all skill levels, with a special focus on creating a supportive 
                  learning environment for those just starting their programming journey.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Code2 className="w-5 h-5 text-purple-400" />
                    <h5 className="font-semibold text-white">Smart Analysis</h5>
                  </div>
                  <p className="text-sm text-white/60">
                    AI-powered code review that explains issues in beginner-friendly language
                  </p>
                </div>

                <div className="bg-white/5 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-5 h-5 text-yellow-400" />
                    <h5 className="font-semibold text-white">Instant Feedback</h5>
                  </div>
                  <p className="text-sm text-white/60">
                    Get immediate suggestions and learn as you code
                  </p>
                </div>

                <div className="bg-white/5 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-5 h-5 text-green-400" />
                    <h5 className="font-semibold text-white">Beginner Focused</h5>
                  </div>
                  <p className="text-sm text-white/60">
                    Educational approach designed for learning, not judgment
                  </p>
                </div>

                <div className="bg-white/5 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-5 h-5 text-blue-400" />
                    <h5 className="font-semibold text-white">Secure & Private</h5>
                  </div>
                  <p className="text-sm text-white/60">
                    Your code is analyzed securely and never stored permanently
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <h5 className="font-semibold text-white mb-2">Our Team</h5>
                <p className="text-sm text-white/60">
                  We're a team of passionate developers and educators committed to making 
                  programming more accessible and enjoyable for everyone.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="text-2xl text-white text-center">
              Frequently Asked Questions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-white mb-2">Is Code Sense free to use?</h4>
                <p className="text-white/70 text-sm">
                  Yes! Code Sense offers a free tier with basic code analysis features. 
                  Perfect for beginners to start learning.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">What programming languages are supported?</h4>
                <p className="text-white/70 text-sm">
                  We support all major programming languages including Python, JavaScript, 
                  Java, C++, C#, and more.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">How does the AI analysis work?</h4>
                <p className="text-white/70 text-sm">
                  Our AI analyzes your code for common issues, best practices, and provides 
                  educational explanations to help you improve.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Is my code data secure?</h4>
                <p className="text-white/70 text-sm">
                  Absolutely. Your code is analyzed in real-time and not permanently stored. 
                  We prioritize your privacy and security.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}