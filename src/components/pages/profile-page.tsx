import { useState } from 'react';
import { useAuth } from '../auth-context';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { EnhancedAvatar } from '../enhanced-avatar';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import {
  User,
  Mail,
  Calendar,
  Award,
  BookOpen,
  Clock,
  TrendingUp,
  Edit2,
  Check,
  X
} from 'lucide-react';

interface ProfilePageProps {
  onNavigate: (page: string) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const { user, courseProgress, learningRecords, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <Card className="bg-white/5 border-white/10 p-8 text-center max-w-md">
          <h2 className="text-white mb-4">Please Log In</h2>
          <p className="text-white/70 mb-6">You need to be logged in to view your profile</p>
          <Button
            onClick={() => onNavigate('login')}
          >
            Go to Login
          </Button>
        </Card>
      </div>
    );
  }

  const handleSaveProfile = () => {
    updateProfile({ name: editName });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditName(user.name);
    setIsEditing(false);
  };

  // Calculate stats
  const totalTopicsCompleted = learningRecords.length;
  const totalTimeSpent = learningRecords.reduce((sum, record) => sum + record.timeSpent, 0);
  const activeCourses = courseProgress.length;

  // Group learning records by course
  const recordsByCourse = learningRecords.reduce((acc, record) => {
    if (!acc[record.courseId]) {
      acc[record.courseId] = {
        courseName: record.courseName,
        records: []
      };
    }
    acc[record.courseId].records.push(record);
    return acc;
  }, {} as Record<number, { courseName: string; records: typeof learningRecords }>);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Profile Header */}
        <Card className="bg-white/5 border-white/10 p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <EnhancedAvatar 
              src={user.avatar}
              name={user.name}
              size="xl"
              showRing={true}
              status="online"
            />

            <div className="flex-1">
              {isEditing ? (
                <div className="flex items-center gap-2 mb-2">
                  <Input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="bg-white/5 border-white/10 text-white max-w-xs"
                  />
                  <Button
                    size="sm"
                    onClick={handleSaveProfile}
                    className="bg-green-500 hover:bg-green-600 text-white border-0"
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCancelEdit}
                    className="border-white/10 text-white hover:bg-white/5"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-white">{user.name}</h1>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setIsEditing(true)}
                    className="text-white/70 hover:text-white hover:bg-white/5"
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                </div>
              )}
              
              <div className="flex flex-wrap gap-4 text-white/70">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>Joined {formatDate(user.createdAt)}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {user.isAdmin && (
                <Badge className="bg-gradient-to-r from-purple-500 to-blue-500 text-white border-0">
                  <Award className="h-3 w-3 mr-1" />
                  Administrator
                </Badge>
              )}
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                <BookOpen className="h-3 w-3 mr-1" />
                Learner
              </Badge>
              {totalTopicsCompleted >= 10 && (
                <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                  <Award className="h-3 w-3 mr-1" />
                  Dedicated
                </Badge>
              )}
              {totalTopicsCompleted >= 25 && (
                <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                  <Award className="h-3 w-3 mr-1" />
                  Expert
                </Badge>
              )}
            </div>
          </div>
        </Card>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-purple-500/20 to-purple-500/5 border-purple-500/20 p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-purple-500/30 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-purple-300" />
              </div>
              <div>
                <div className="text-white mb-1">{totalTopicsCompleted}</div>
                <p className="text-white/70">Topics Completed</p>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/20 to-blue-500/5 border-blue-500/20 p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-blue-500/30 flex items-center justify-center">
                <Clock className="h-6 w-6 text-blue-300" />
              </div>
              <div>
                <div className="text-white mb-1">
                  {Math.floor(totalTimeSpent / 60)}h {totalTimeSpent % 60}m
                </div>
                <p className="text-white/70">Time Spent</p>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-500/20 to-indigo-500/5 border-indigo-500/20 p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-indigo-500/30 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-indigo-300" />
              </div>
              <div>
                <div className="text-white mb-1">{activeCourses}</div>
                <p className="text-white/70">Active Courses</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Detailed Information */}
        <Card className="bg-white/5 border-white/10">
          <Tabs defaultValue="progress" className="w-full">
            <TabsList className="w-full border-b border-white/10 rounded-none bg-transparent p-0">
              <TabsTrigger 
                value="progress"
                className="rounded-none data-[state=active]:bg-white/5 data-[state=active]:border-b-2 data-[state=active]:border-purple-500"
              >
                Course Progress
              </TabsTrigger>
              <TabsTrigger 
                value="history"
                className="rounded-none data-[state=active]:bg-white/5 data-[state=active]:border-b-2 data-[state=active]:border-purple-500"
              >
                Learning History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="progress" className="p-6">
              {courseProgress.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="h-16 w-16 text-white/20 mx-auto mb-4" />
                  <p className="text-white/70 mb-4">You haven't started any courses yet</p>
                  <Button
                    onClick={() => onNavigate('tutorials')}
                  >
                    Browse Courses
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {courseProgress.map((course) => {
                    const progress = (course.completedTopics / course.totalTopics) * 100;
                    return (
                      <Card key={course.courseId} className="bg-white/5 border-white/10 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-white mb-1">{course.courseName}</h3>
                            <div className="flex items-center gap-4 text-white/60">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                Started {formatDate(course.startedAt)}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                Last accessed {formatDate(course.lastAccessed)}
                              </span>
                            </div>
                          </div>
                          <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                            {Math.round(progress)}% Complete
                          </Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-white/70">
                            <span>{course.completedTopics} of {course.totalTopics} topics</span>
                            <span>{Math.round(progress)}%</span>
                          </div>
                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>

            <TabsContent value="history" className="p-6">
              {learningRecords.length === 0 ? (
                <div className="text-center py-12">
                  <Clock className="h-16 w-16 text-white/20 mx-auto mb-4" />
                  <p className="text-white/70">No learning history yet</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {Object.entries(recordsByCourse).map(([courseId, { courseName, records }]) => (
                    <div key={courseId}>
                      <h3 className="text-white mb-4 flex items-center gap-2">
                        <BookOpen className="h-5 w-5" />
                        {courseName}
                        <Badge variant="outline" className="ml-2 border-white/20 text-white/70">
                          {records.length} {records.length === 1 ? 'topic' : 'topics'}
                        </Badge>
                      </h3>
                      <div className="space-y-2">
                        {records
                          .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
                          .map((record) => (
                            <div
                              key={record.id}
                              className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10"
                            >
                              <div className="flex items-center gap-3">
                                <div className="h-8 w-8 rounded bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
                                  <Award className="h-4 w-4 text-white" />
                                </div>
                                <div>
                                  <p className="text-white">{record.topicName}</p>
                                  <p className="text-white/60">{formatDateTime(record.completedAt)}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                                  {record.timeSpent} min
                                </Badge>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
