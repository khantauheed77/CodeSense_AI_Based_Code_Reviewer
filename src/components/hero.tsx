import { Button } from "./ui/button";
import { useAuth } from "./auth-context";
import { LayoutDashboard, Sparkles, TrendingUp, Award, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import { getDashboard } from "../services/dashboardService";
import { getEnrolledCourses, getUserStreak } from "../services/courseProgressService";

interface HeroProps {
  onNavigate?: (page: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const { user, isAuthenticated } = useAuth();
  const [userStats, setUserStats] = useState({
    streak: 0,
    totalTopics: 0,
    xpPoints: 0,
    rank: 'Learner'
  });

  useEffect(() => {
    if (user && user._id !== 'guest') {
      Promise.all([
        getDashboard(user._id).catch(() => ({ totalAnalysis: 0 })),
        getUserStreak(user._id).catch(() => ({ currentStreak: 0 })),
        fetch(`http://localhost:5000/api/user-profile/${user._id}`).then(res => res.json()).catch(() => ({ xpPoints: 0, rank: 'Learner', totalTopicsCompleted: 0 }))
      ]).then(([dashboardData, streakData, profileData]) => {
        setUserStats({
          streak: streakData?.currentStreak || 0,
          totalTopics: profileData?.totalTopicsCompleted || 0,
          xpPoints: profileData?.xpPoints || 0,
          rank: profileData?.rank || 'Learner'
        });
      });
    }
  }, [user]);

  return (
    <section className="relative overflow-hidden px-4 py-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        <div className="mb-8 animate-fade-in">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-500/20 px-4 py-2 text-sm text-purple-300 border border-purple-500/30 shadow-lg shadow-purple-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            Code Sense
            <span className="text-white/60">[ Your Smart Code Review Assistant ]</span>
          </span>
        </div>
        
        {isAuthenticated && user ? (
          <>
            <h1 className="mb-6 text-5xl sm:text-6xl lg:text-7xl text-white animate-fade-in-up">
              Welcome Back,
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                {user.name.split(' ')[0]}! 👋
              </span>
            </h1>
            
            <p className="mb-8 text-xl text-white/70 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Ready to continue your coding journey? Check out your dashboard or explore new tutorials.
            </p>
            
            {/* Quick Stats */}
            <div className="mb-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-all">
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp className="h-5 w-5 text-green-400" />
                </div>
                <div className="text-white/60 text-sm">Learning Streak</div>
                <div className="text-white text-xl font-semibold">{userStats.streak} days</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-all">
                <div className="flex items-center justify-center mb-2">
                  <Award className="h-5 w-5 text-yellow-400" />
                </div>
                <div className="text-white/60 text-sm">Completed</div>
                <div className="text-white text-xl font-semibold">{userStats.totalTopics} topics</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-all">
                <div className="flex items-center justify-center mb-2">
                  <Zap className="h-5 w-5 text-purple-400" />
                </div>
                <div className="text-white/60 text-sm">XP Points</div>
                <div className="text-white text-xl font-semibold">{userStats.xpPoints.toLocaleString()}</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-all">
                <div className="flex items-center justify-center mb-2">
                  <Sparkles className="h-5 w-5 text-blue-400" />
                </div>
                <div className="text-white/60 text-sm">Rank</div>
                <div className="text-white text-xl font-semibold">{userStats.rank}</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-300">
              <Button 
                onClick={() => onNavigate?.('dashboard')}
                className="px-8 py-6 text-lg shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all hover:scale-105"
              >
                <LayoutDashboard className="w-5 h-5 mr-2" />
                Go to Dashboard
              </Button>
              <Button 
                onClick={() => onNavigate?.('tutorials')}
                variant="outline" 
                className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg hover:scale-105 transition-all"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Browse Courses
              </Button>
            </div>
          </>
        ) : (
          <>
            <h1 className="mb-6 text-5xl sm:text-6xl lg:text-7xl text-white animate-fade-in-up">
              Learn to Write
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                Better Code
              </span>
            </h1>
            
            <p className="mb-8 text-xl text-white/70 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Get instant feedback on your code! Code Sense helps you learn best practices, 
              fix bugs, and write cleaner code - perfect for beginners and students.
            </p>
            
            {/* Feature Pills */}
            <div className="mb-8 flex flex-wrap justify-center gap-3 animate-fade-in-up animation-delay-200">
              <span className="px-4 py-2 rounded-full bg-green-500/20 text-green-300 text-sm border border-green-500/30">
                ✓ Free Forever
              </span>
              <span className="px-4 py-2 rounded-full bg-blue-500/20 text-blue-300 text-sm border border-blue-500/30">
                ✓ Beginner Friendly
              </span>
              <span className="px-4 py-2 rounded-full bg-purple-500/20 text-purple-300 text-sm border border-purple-500/30">
                ✓ AI Powered
              </span>
              <span className="px-4 py-2 rounded-full bg-yellow-500/20 text-yellow-300 text-sm border border-yellow-500/30">
                ✓ Interactive Learning
              </span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-300">
              <Button 
                onClick={() => onNavigate?.('login')}
                className="px-8 py-6 text-lg shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all hover:scale-105"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Get Started Free
              </Button>
              <Button 
                onClick={() => onNavigate?.('tutorials')}
                variant="outline" 
                className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg hover:scale-105 transition-all"
              >
                Browse Courses
              </Button>
            </div>
          </>
        )}
      </div>
      
      {/* Enhanced Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 h-72 w-72 rounded-full bg-pink-500/10 blur-3xl animate-pulse animation-delay-500"></div>
      </div>
    </section>
  );
}