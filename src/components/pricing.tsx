import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Perfect for getting started with AI code review",
    features: [
      "Basic code analysis",
      "Up to 10 reviews per month", 
      "Security scanning",
      "Community support",
      "Basic refactoring suggestions"
    ],
    buttonText: "Get Started",
    popular: false
  },
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Ideal for individual developers and small teams",
    features: [
      "Advanced code analysis",
      "Unlimited reviews",
      "Priority security scanning",
      "Performance optimization",
      "Email support",
      "Custom rule configurations",
      "IDE integrations"
    ],
    buttonText: "Start Free Trial",
    popular: true
  },
  {
    name: "Professional",
    price: "$99",
    period: "/month", 
    description: "Comprehensive solution for professional development teams",
    features: [
      "Everything in Starter",
      "Team collaboration tools",
      "Advanced metrics & reporting",
      "Custom AI model training",
      "Priority support",
      "SOC 2 compliance",
      "API access",
      "White-label options"
    ],
    buttonText: "Contact Sales",
    popular: false
  }
];

export function Pricing() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <div className="h-2 w-2 bg-purple-500 rounded-full mr-2"></div>
            <span className="text-purple-300 text-sm uppercase tracking-wider">Pricing</span>
          </div>
          <h2 className="text-4xl sm:text-5xl text-white mb-4">
            Empower Your Code,
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Pick Your Price
            </span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Choose the perfect plan to accelerate your development workflow with AI-powered code review
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative bg-white/5 border-white/10 hover:bg-white/10 transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-purple-500/50 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-purple-500 to-blue-500 text-white border-0">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center p-8">
                <CardTitle className="text-white text-2xl mb-2">{plan.name}</CardTitle>
                <div className="mb-4">
                  <span className="text-4xl text-white">{plan.price}</span>
                  <span className="text-white/60">{plan.period}</span>
                </div>
                <p className="text-white/70 text-sm">{plan.description}</p>
              </CardHeader>
              
              <CardContent className="p-8 pt-0">
                <Button 
                  className="w-full mb-8"
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {plan.buttonText}
                </Button>
                
                <div className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <Check className="h-4 w-4 text-green-400 flex-shrink-0" />
                      <span className="text-white/80 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/60 mb-4">Need something custom for your enterprise?</p>
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
            Contact Enterprise Sales
          </Button>
        </div>
      </div>
    </section>
  );
}