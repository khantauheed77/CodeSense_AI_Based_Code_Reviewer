import { useAuth } from '../auth-context';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { getDashboard } from '../../services/dashboardService';
import { getAnalysisHistory } from '../../services/analysisService';
import { getEnrolledCourses, getUserStreak } from '../../services/courseProgressService';
import { useState, useEffect } from 'react';
import { 
  BookOpen, 
  TrendingUp, 
  Award, 
  Clock, 
  Target,
  ChevronRight,
  Calendar,
  Flame
} from 'lucide-react';

interface DashboardPageProps {
  onNavigate: (page: string) => void;
  onCourseClick?: (courseId: number, courseName: string) => void;
}

export function DashboardPage({ onNavigate, onCourseClick }: DashboardPageProps) {
  const { user } = useAuth();
  const [realStats, setRealStats] = useState({
    totalAnalysis: 0,
    streak: 0,
    activeCourses: 0,
    recentHistory: []
  });
  const [streakData, setStreakData] = useState({ currentStreak: 0, longestStreak: 0 });
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user._id !== 'guest') {
      // Try to load data from backend for real users
      Promise.all([
        getDashboard(user._id).catch(() => ({ totalAnalysis: 0, streak: 0, activeCourses: 0, recentHistory: [], timeSpentMinutes: 0 })),
        getAnalysisHistory(user._id).catch(() => []),
        getEnrolledCourses(user._id).catch(() => []),
        getUserStreak(user._id).catch(() => ({ currentStreak: 0, longestStreak: 0 }))
      ]).then(([dashboardData, historyData, coursesData, streakInfo]) => {
        setRealStats({
          totalAnalysis: dashboardData?.totalAnalysis || 0,
          streak: dashboardData?.streak || 0,
          activeCourses: dashboardData?.activeCourses || 0,
          recentHistory: dashboardData?.recentHistory || [],
          timeSpentMinutes: dashboardData?.timeSpentMinutes || 0
        });
        setEnrolledCourses(Array.isArray(coursesData) ? coursesData : []);
        setStreakData(streakInfo || { currentStreak: 0, longestStreak: 0 });
        setLoading(false);
      }).catch((error) => {
        console.error('Dashboard data loading error:', error);
        setRealStats({
          totalAnalysis: 0,
          streak: 0,
          activeCourses: 0,
          recentHistory: [],
          timeSpentMinutes: 0
        });
        setEnrolledCourses([]);
        setStreakData({ currentStreak: 0, longestStreak: 0 });
        setLoading(false);
      });
    } else {
      // Guest user - use default values
      setRealStats({
        totalAnalysis: 0,
        streak: 0,
        activeCourses: 0,
        recentHistory: [],
        timeSpentMinutes: 0
      });
      setEnrolledCourses([]);
      setStreakData({ currentStreak: 0, longestStreak: 0 });
      setLoading(false);
    }
  }, [user]);

  // Auto-increment time every minute for active users
  useEffect(() => {
    if (user && user._id !== 'guest') {
      const interval = setInterval(async () => {
        try {
          await fetch(`http://localhost:5000/api/learning-time/add`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: user._id, minutesToAdd: 1 })
          });
          // Update local state
          setRealStats(prev => ({
            ...prev,
            timeSpentMinutes: (prev.timeSpentMinutes || 0) + 1
          }));
        } catch (error) {
          console.error('Failed to update learning time:', error);
        }
      }, 60000); // Every minute

      return () => clearInterval(interval);
    }
  }, [user]);

  // Use real statistics from database
  const totalTopicsCompleted = realStats.totalAnalysis;
  const totalTimeSpent = realStats.timeSpentMinutes || 0; // Real time from database
  const activeCourses = realStats.activeCourses;
  const streak = streakData.currentStreak;
  const recentActivity = realStats.recentHistory;
  
  // Calculate average progress from enrolled courses
  const avgProgress = enrolledCourses.length > 0 
    ? enrolledCourses.reduce((total, course) => {
        const completedLessons = Array.isArray(course.completedLessons) ? course.completedLessons : [];
        const getTopicCount = (courseId: number) => {
          const courseCounts = {
            1: 17,  // C++
            2: 18,  // Python
            3: 18,  // Java
            4: 18,  // C
            5: 18,  // JavaScript
            6: 18,  // C#
            7: 18,  // HTML/CSS
            8: 18   // SQL
          };
          return courseCounts[courseId as keyof typeof courseCounts] || 18;
        };
        const totalTopics = getTopicCount(course.courseId);
        const progress = totalTopics > 0 ? (completedLessons.length / totalTopics) * 100 : 0;
        return total + progress;
      }, 0) / enrolledCourses.length
    : 0;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  // Allow access to dashboard even without login
  const displayUser = user || { name: 'Guest User', _id: 'guest' };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-5xl text-white mb-2">
                Welcome back, <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">{displayUser.name.split(' ')[0]}</span>! 👋
              </h1>
              <p className="text-white/70 text-lg">
                {streak > 0 ? `You're on a ${streak} day streak! Keep it up! 🔥` : "Here's your learning progress and achievements"}
              </p>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => onNavigate('tutorials')} className="shadow-lg shadow-purple-500/30">
                <BookOpen className="w-4 h-4 mr-2" />
                Browse Courses
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20 p-6 hover:scale-105 transition-all hover:shadow-lg hover:shadow-purple-500/20 animate-fade-in-up">
            <div className="flex items-center justify-between mb-4">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                <BookOpen className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="text-4xl text-white font-bold mb-1">{totalTopicsCompleted}</div>
            <p className="text-purple-300">Topics Completed</p>
            <div className="mt-3 pt-3 border-t border-white/10">
              <span className="text-green-400 text-sm">↑ Great progress!</span>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/20 p-6 hover:scale-105 transition-all hover:shadow-lg hover:shadow-blue-500/20 animate-fade-in-up animation-delay-100">
            <div className="flex items-center justify-between mb-4">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <Clock className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="text-4xl text-white font-bold mb-1">{Math.floor(totalTimeSpent / 60)}h {totalTimeSpent % 60}m</div>
            <p className="text-blue-300">Time Spent Learning</p>
            <div className="mt-3 pt-3 border-t border-white/10">
              <span className="text-blue-400 text-sm">Keep it up!</span>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/20 p-6 hover:scale-105 transition-all hover:shadow-lg hover:shadow-indigo-500/20 animate-fade-in-up animation-delay-200">
            <div className="flex items-center justify-between mb-4">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
                <Target className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="text-4xl text-white font-bold mb-1">{activeCourses}</div>
            <p className="text-indigo-300">Active Courses</p>
            <div className="mt-3 pt-3 border-t border-white/10">
              <span className="text-indigo-400 text-sm">In Progress</span>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/20 p-6 hover:scale-105 transition-all hover:shadow-lg hover:shadow-orange-500/20 animate-fade-in-up animation-delay-300">
            <div className="flex items-center justify-between mb-4">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg animate-pulse">
                <Flame className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="text-4xl text-white font-bold mb-1">{streak}</div>
            <p className="text-orange-300">Day Streak 🔥</p>
            <div className="mt-3 pt-3 border-t border-white/10">
              <span className="text-orange-400 text-sm">{streak > 0 ? 'On fire!' : 'Start today!'}</span>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Course Progress */}
          <div className="lg:col-span-2 space-y-6">
            {/* Continue Learning */}
            <Card className="bg-white/5 border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white">Continue Learning</h2>
                <Button
                  onClick={() => onNavigate('tutorials')}
                  variant="ghost"
                  className="text-purple-400 hover:text-purple-300"
                >
                  View All
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>

              {enrolledCourses.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="h-12 w-12 text-white/20 mx-auto mb-4" />
                  <p className="text-white/70 mb-4">You haven't started any courses yet</p>
                  <Button
                    onClick={() => onNavigate('tutorials')}
                  >
                    Browse Courses
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {(Array.isArray(enrolledCourses) ? enrolledCourses : []).slice(0, 3).map((course: any) => {
                    // Use same calculation as course detail page
                    const completedLessons = Array.isArray(course.completedLessons) ? course.completedLessons : [];
                    // Match the exact topic counts from course detail page
                    const getTopicCount = (courseId: number) => {
                      const courseCounts = {
                        1: 17,  // C++
                        2: 18,  // Python
                        3: 18,  // Java
                        4: 18,  // C
                        5: 18,  // JavaScript
                        6: 18,  // C#
                        7: 18,  // HTML/CSS
                        8: 18   // SQL
                      };
                      return courseCounts[courseId as keyof typeof courseCounts] || 18;
                    };
                    const totalTopics = getTopicCount(course.courseId);
                    const progress = totalTopics > 0 ? (completedLessons.length / totalTopics) * 100 : 0;
                    return (
                      <div
                        key={course.courseId}
                        className="bg-white/5 rounded-lg p-4 border border-white/10 hover:border-white/20 transition-colors cursor-pointer"
                        onClick={() => onCourseClick?.(course.courseId, course.courseName)}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-white">{course.courseName}</h3>
                          <span className="text-white/60">{Math.round(progress) || 0}%</span>
                        </div>
                        <Progress value={progress} className="mb-2" />
                        <div className="flex items-center justify-between">
                          <p className="text-white/60">
                            {completedLessons.length} of {totalTopics} topics
                          </p>
                          <p className="text-white/50">
                            {course.lastAccessed ? formatDate(course.lastAccessed) : 'Recently'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>

            {/* Recent Activity */}
            <Card className="bg-white/5 border-white/10 p-6">
              <h2 className="text-white mb-6">Recent Activity</h2>
              
              {recentActivity.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-white/20 mx-auto mb-4" />
                  <p className="text-white/70">No code analysis yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentActivity.map((activity: any) => (
                    <div
                      key={activity._id}
                      className="flex items-start gap-4 p-4 bg-white/5 rounded-lg border border-white/10"
                    >
                      <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                        <Award className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white">{activity.description}</p>
                        <p className="text-white/60">{activity.courseName}</p>
                        <p className="text-white/50 mt-1">
                          {formatDate(activity.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Right Column - Quick Actions & Stats */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="bg-white/5 border-white/10 p-6">
              <h3 className="text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button
                  onClick={() => onNavigate('tutorials')}
                  className="w-full justify-start"
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Browse Courses
                </Button>
                <Button
                  onClick={() => onNavigate('tryit')}
                  variant="outline"
                  className="w-full border-white/10 text-white hover:bg-white/5 justify-start"
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Try Code Reviewer
                </Button>
              </div>
            </Card>

            {/* Overall Progress */}
            <Card className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-white/10 p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="text-white mb-1">{Math.round(avgProgress)}%</div>
                  <p className="text-white/70">Average Progress</p>
                </div>
              </div>
              <Progress value={avgProgress} className="mb-4" />
              <p className="text-white/80">
                {avgProgress < 30 
                  ? "You're just getting started! Keep going! 🚀"
                  : avgProgress < 70
                  ? "Great progress! You're doing amazing! 🌟"
                  : "Fantastic work! You're almost there! 🎯"}
              </p>
            </Card>

            {/* Learning Tips */}
            <Card className="bg-white/5 border-white/10 p-6">
              <h3 className="text-white mb-4">💡 Learning Tip</h3>
              <p className="text-white/70">
                Practice coding every day, even if it's just for 15 minutes. Consistency is key to mastering programming!
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
