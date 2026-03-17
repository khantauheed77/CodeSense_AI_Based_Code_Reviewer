import { useState, useEffect } from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { ChevronLeft, Clock, Star, Users, PlayCircle, CheckCircle, Lock, Calendar, Sparkles, FileCode } from "lucide-react";
import { useAuth } from "../auth-context";
import { enrollInCourse, updateLesson, getLessonProgress } from "../../services/courseProgressService";
import { toast } from "sonner@2.0.3";
import { TopicDetailModal } from "../topic-detail-modal";

const courseTopics = {
  1: { // C++
    name: "Practice C++",
    description: "Master C++ programming with comprehensive practice problems and projects. Build a strong foundation in object-oriented programming and system-level development.",

    available: true,
    topics: [
      { id: 1, name: "Getting Started with C++", completed: true, duration: "2 hours", difficulty: "Beginner", description: "Learn to set up your C++ environment, write your first program, and understand compilation." },
      { id: 2, name: "Variables and Data Types", completed: true, duration: "3 hours", difficulty: "Beginner", description: "Master int, float, double, char, bool and understand memory allocation." },
      { id: 3, name: "Operators and Expressions", completed: false, duration: "2.5 hours", difficulty: "Beginner", description: "Arithmetic, relational, logical, and bitwise operators with practical examples." },
      { id: 4, name: "Strings and Text Processing", completed: false, duration: "4 hours", difficulty: "Beginner", description: "Work with string class, character arrays, and text manipulation functions." },
      { id: 5, name: "User Input and Output", completed: false, duration: "2 hours", difficulty: "Beginner", description: "Master cin, cout, getline, and formatted I/O operations." },
      { id: 6, name: "Control Flow and Loops", completed: false, duration: "5 hours", difficulty: "Beginner", description: "If-else statements, switch cases, for, while, do-while loops with real examples." },
      { id: 7, name: "Strings and Character Arrays (Advanced)", completed: false, duration: "6 hours", difficulty: "Intermediate", description: "Deep dive into C-style strings, string algorithms, and optimization techniques." },
      { id: 8, name: "Code Debugging and Error Handling", completed: false, duration: "3 hours", difficulty: "Intermediate", description: "Learn debugging strategies, common errors, and exception handling." },
      { id: 9, name: "Functions and Recursion", completed: false, duration: "4 hours", difficulty: "Beginner", description: "Function declarations, parameters, return types, recursion, and function overloading." },
      { id: 10, name: "Arrays and Vectors", completed: false, duration: "5 hours", difficulty: "Beginner", description: "Static arrays, dynamic arrays, vectors, and multi-dimensional arrays." },
      { id: 11, name: "Pointers and Memory Management", completed: false, duration: "6 hours", difficulty: "Intermediate", description: "Pointer basics, dynamic memory allocation, pointer arithmetic, and memory leaks." },
      { id: 12, name: "Structures and Classes", completed: false, duration: "4 hours", difficulty: "Intermediate", description: "User-defined types, constructors, destructors, and member functions." },
      { id: 13, name: "File I/O and Streams", completed: false, duration: "3 hours", difficulty: "Intermediate", description: "Reading and writing files, binary files, and stream manipulation." },
      { id: 14, name: "Object-Oriented Programming", completed: false, duration: "8 hours", difficulty: "Intermediate", description: "Encapsulation, inheritance, polymorphism, and abstraction in depth." },
      { id: 15, name: "STL and Algorithms", completed: false, duration: "6 hours", difficulty: "Advanced", description: "Standard Template Library: containers, iterators, and algorithms." },
      { id: 16, name: "Beginner Level Projects", completed: false, duration: "8 hours", difficulty: "Beginner", description: "Build calculator, grade manager, and simple games." },
      { id: 17, name: "Intermediate Level Projects", completed: false, duration: "12 hours", difficulty: "Intermediate", description: "Create student database, file manager, and mini text editor." }
    ]
  },
  2: { // Python
    name: "Practice Python",
    description: "Learn Python programming from basics to advanced concepts. Perfect for beginners with step-by-step tutorials and real-world projects.",

    available: true,
    topics: [
      { id: 1, name: "Getting Started with Python", completed: true, duration: "2 hours", difficulty: "Beginner", description: "Install Python, set up your IDE, and write your first Python program." },
      { id: 2, name: "Variables and Data Types", completed: true, duration: "3 hours", difficulty: "Beginner", description: "Numbers, strings, booleans, and type conversion in Python." },
      { id: 3, name: "Operators and Expressions", completed: false, duration: "2.5 hours", difficulty: "Beginner", description: "Arithmetic, comparison, logical operators, and operator precedence." },
      { id: 4, name: "Control Flow and Conditionals", completed: false, duration: "4 hours", difficulty: "Beginner", description: "If-elif-else statements and decision making in Python." },
      { id: 5, name: "Loops and Iteration", completed: false, duration: "3 hours", difficulty: "Beginner", description: "For loops, while loops, break, continue, and nested loops." },
      { id: 6, name: "Functions and Scope", completed: false, duration: "5 hours", difficulty: "Beginner", description: "Defining functions, parameters, return values, and variable scope." },
      { id: 7, name: "Lists and List Comprehensions", completed: false, duration: "4 hours", difficulty: "Intermediate", description: "List operations, slicing, methods, and powerful list comprehensions." },
      { id: 8, name: "Tuples and Sets", completed: false, duration: "3 hours", difficulty: "Intermediate", description: "Immutable sequences, set operations, and when to use each." },
      { id: 9, name: "Dictionaries and Data Structures", completed: false, duration: "6 hours", difficulty: "Intermediate", description: "Key-value pairs, dictionary methods, and nested data structures." },
      { id: 10, name: "String Manipulation", completed: false, duration: "3 hours", difficulty: "Beginner", description: "String methods, formatting, f-strings, and text processing." },
      { id: 11, name: "File I/O Operations", completed: false, duration: "4 hours", difficulty: "Intermediate", description: "Reading, writing files, context managers, and working with CSV/JSON." },
      { id: 12, name: "Error and Exception Handling", completed: false, duration: "3 hours", difficulty: "Intermediate", description: "Try-except blocks, raising exceptions, and custom exceptions." },
      { id: 13, name: "Object-Oriented Programming", completed: false, duration: "8 hours", difficulty: "Intermediate", description: "Classes, objects, inheritance, encapsulation, and polymorphism." },
      { id: 14, name: "Modules and Packages", completed: false, duration: "5 hours", difficulty: "Intermediate", description: "Importing modules, creating packages, and organizing code." },
      { id: 15, name: "Lambda Functions and Iterators", completed: false, duration: "4 hours", difficulty: "Advanced", description: "Anonymous functions, map, filter, reduce, and generators." },
      { id: 16, name: "Working with APIs and Web Scraping", completed: false, duration: "6 hours", difficulty: "Advanced", description: "Requests library, parsing HTML, and working with JSON APIs." },
      { id: 17, name: "Beginner Python Projects", completed: false, duration: "8 hours", difficulty: "Beginner", description: "Build calculator, to-do list, and number guessing games." },
      { id: 18, name: "Intermediate Python Projects", completed: false, duration: "12 hours", difficulty: "Intermediate", description: "Create web scraper, data analyzer, and automation scripts." }
    ]
  },
  3: { // Java
    name: "Practice Java",
    description: "Complete your Java journey with hands-on coding practice. Master Java fundamentals and advanced concepts with 14 comprehensive topics.",
    available: true,
    topics: [
      { id: 1, name: "Getting Started with Java", completed: false, duration: "2 hours", difficulty: "Beginner", description: "Set up Java, configure environment, write your first program." },
      { id: 2, name: "Variables and Data Types", completed: false, duration: "3 hours", difficulty: "Beginner", description: "int, float, double, char, boolean, String." },
      { id: 3, name: "Operators and Expressions", completed: false, duration: "2.5 hours", difficulty: "Beginner", description: "Arithmetic, relational, logical, and bitwise operators." },
      { id: 4, name: "Strings and Text Processing", completed: false, duration: "4 hours", difficulty: "Beginner", description: "String class, string methods, manipulation." },
      { id: 5, name: "User Input and Output", completed: false, duration: "2 hours", difficulty: "Beginner", description: "Scanner, System.out, formatted output." },
      { id: 6, name: "Control Flow and Loops", completed: false, duration: "5 hours", difficulty: "Beginner", description: "if-else, switch, for, while, do-while." },
      { id: 7, name: "Arrays and Lists (Advanced)", completed: false, duration: "6 hours", difficulty: "Intermediate", description: "Arrays, ArrayList, iteration, operations." },
      { id: 8, name: "Debugging & Error Handling", completed: false, duration: "3 hours", difficulty: "Intermediate", description: "Try-catch, exceptions, error types." },
      { id: 9, name: "Functions and Recursion", completed: false, duration: "4 hours", difficulty: "Beginner", description: "Methods, parameters, return types, recursion, overloading." },
      { id: 10, name: "OOP in Java (Core)", completed: false, duration: "8 hours", difficulty: "Intermediate", description: "Classes, objects, inheritance, polymorphism." },
      { id: 11, name: "File I/O and Streams", completed: false, duration: "3 hours", difficulty: "Intermediate", description: "FileReader, FileWriter, BufferedReader, input streams." },
      { id: 12, name: "Java Collections Framework", completed: false, duration: "6 hours", difficulty: "Advanced", description: "Lists, Sets, Maps, HashMap, LinkedList." },
      { id: 13, name: "Beginner Projects", completed: false, duration: "8 hours", difficulty: "Beginner", description: "Build calculator, contact manager, simple games." },
      { id: 14, name: "Intermediate Projects", completed: false, duration: "12 hours", difficulty: "Intermediate", description: "Student DB, banking system, file-based apps." }
    ]
  },
  4: { // C
    name: "Practice C",
    description: "Build strong programming foundations with C. Learn memory management, pointers, and system programming...",

    available: false
  },
  5: { // JavaScript
    name: "Practice JavaScript",
    description: "Master modern JavaScript development. Learn ES6+, DOM manipulation, and web development fundamentals...",

    available: false
  },
  6: { // C#
    name: "Practice C#",
    description: "Learn C# programming for modern application development. Master .NET framework and object-oriented design...",

    available: false
  },
  7: { // HTML/CSS
    name: "HTML / CSS Projects",
    description: "Create stunning web interfaces with HTML5 and CSS3. Build responsive websites and modern UI components...",

    available: false
  },
  8: { // SQL
    name: "SQL Practice",
    description: "Master database queries and data manipulation. Learn joins, aggregations, and advanced SQL concepts...",

    available: false
  }
};

interface CourseDetailPageProps {
  courseId: number;
  courseName: string;
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export function CourseDetailPage({ courseId, courseName, onBack, onNavigate }: CourseDetailPageProps) {
  const { user } = useAuth();
  const course = courseTopics[courseId as keyof typeof courseTopics];

  const handleNavigateToTryIt = (language: string) => {
    // Navigate to Try It page with selected language
    if (onNavigate) {
      onNavigate('tryit');
      // Store the language in sessionStorage to be picked up by TryItPage
      sessionStorage.setItem('selectedLanguage', language);
    }
  };
  
  // Track which topics the user has completed (from database)
  const [completedTopicIds, setCompletedTopicIds] = useState<Set<number>>(new Set());
  const [selectedTopic, setSelectedTopic] = useState<{ id: number; title: string; duration: string; completed: boolean } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load REAL progress from database
  useEffect(() => {
    if (user) {
      getLessonProgress(user._id, courseId)
        .then((data) => {
          if (data?.completedLessons) {
            setCompletedTopicIds(new Set(data.completedLessons));
          }
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [user, courseId]);

  const handleTopicComplete = async (topicId: number, topicName: string) => {
    if (!user) {
      toast.error("Please log in to track progress");
      return;
    }

    try {
      // 1️⃣ Auto-enroll user in this course (if not enrolled)
      await enrollInCourse(user._id, courseId, course.name);

      // 2️⃣ Save completed topic to database
      await updateLesson(user._id, courseId, topicId);

      // 3️⃣ Update UI instantly
      setCompletedTopicIds(prev => new Set([...prev, topicId]));

      toast.success(`Completed: ${topicName}`);
    } catch (error) {
      console.error('Failed to update progress:', error);
      toast.error('Failed to save progress. Please try again.');
    }
  };

  const handleViewTopicDetails = (topic: { id: number; title: string; duration: string; completed: boolean }) => {
    setSelectedTopic(topic);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTopic(null);
  };
  
  if (!course || !course.available) {
    return (
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Button 
            variant="outline"
            onClick={onBack}
            className="mb-6 border-white/20 text-white hover:bg-white/10"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Courses
          </Button>
          
          <div className="text-center bg-white/5 border-white/10 rounded-lg p-12">
            <div className="mb-6">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">{courseName}</h2>
              <div className="flex items-center justify-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-amber-400" />
                <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30">
                  Coming Soon
                </Badge>
              </div>
            </div>
            
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              We're working hard to bring you this amazing course! Our team is crafting comprehensive tutorials, 
              interactive exercises, and real-world projects to help you master this technology.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/5 rounded-lg p-4">
                <div className="w-12 h-12 mx-auto mb-3 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <FileCode className="w-6 h-6 text-blue-400" />
                </div>
                <h4 className="text-white font-medium mb-2">Interactive Lessons</h4>
                <p className="text-white/60 text-sm">Step-by-step tutorials with hands-on coding practice</p>
              </div>
              
              <div className="bg-white/5 rounded-lg p-4">
                <div className="w-12 h-12 mx-auto mb-3 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </div>
                <h4 className="text-white font-medium mb-2">Real Projects</h4>
                <p className="text-white/60 text-sm">Build actual applications to solidify your knowledge</p>
              </div>
              
              <div className="bg-white/5 rounded-lg p-4">
                <div className="w-12 h-12 mx-auto mb-3 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-purple-400" />
                </div>
                <h4 className="text-white font-medium mb-2">Expert Support</h4>
                <p className="text-white/60 text-sm">Get help from experienced developers when you need it</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={onBack}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Explore Other Courses
              </Button>
              <Button 
                variant="outline" 
                className="border-white/20 text-white hover:bg-white/10"
              >
                <Clock className="w-4 h-4 mr-2" />
                Notify Me When Ready
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Use REAL database progress only
  const completedTopics = completedTopicIds.size;
  const progressPercentage = course.topics ? (completedTopics / course.topics.length) * 100 : 0;

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="outline"
            onClick={onBack}
            className="mb-6 border-white/20 text-white hover:bg-white/10"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Courses
          </Button>
          
          <div className="bg-white/5 border-white/10 rounded-lg p-6 mb-6">
            <h1 className="text-3xl font-bold text-white mb-2">{course.name}</h1>
            <p className="text-white/70 mb-4">{course.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="flex items-center gap-2 text-white/60">
                <Clock className="w-4 h-4" />
                <span>{course.topics.length} Topics</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <Star className="w-4 h-4" />
                <span>4.8 Rating</span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/80">Progress</span>
                <span className="text-white/60">{completedTopics}/{course.topics.length} completed</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>

            <div className="flex gap-3">
              <Button>
                <PlayCircle className="w-4 h-4 mr-2" />
                Continue Learning
              </Button>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                Download Resources
              </Button>
            </div>
          </div>
        </div>

        {/* Course Topics */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white mb-6">Course Content</h2>
          
          {course.topics?.map((topic, index) => {
            const isCompleted = completedTopicIds.has(topic.id);
            const isAvailable = isCompleted || index < 18; // All 18 topics are always available
            
            return (
              <Card key={topic.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-all hover:shadow-lg hover:shadow-purple-500/10">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`flex items-center justify-center w-10 h-10 rounded-full transition-all ${
                        isCompleted 
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 animate-pulse' 
                          : isAvailable 
                          ? 'bg-gradient-to-r from-purple-500 to-blue-500' 
                          : 'bg-white/10'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle className="w-5 h-5 text-white" />
                        ) : isAvailable ? (
                          <PlayCircle className="w-5 h-5 text-white" />
                        ) : (
                          <Lock className="w-5 h-5 text-white/60" />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <h3 className={`font-medium ${isCompleted ? 'text-white line-through decoration-green-500' : isAvailable ? 'text-white' : 'text-white/60'}`}>
                          {topic.name}
                        </h3>
                        {(topic as any).description && (
                          <p className="text-sm text-white/50 mt-1 line-clamp-1">{(topic as any).description}</p>
                        )}
                        <div className="flex items-center gap-4 mt-1">
                          <span className="text-sm text-white/60 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {topic.duration}
                          </span>
                          <Badge 
                            variant="secondary" 
                            className={`text-xs ${
                              topic.difficulty === 'Beginner' 
                                ? 'bg-green-500/20 text-green-300 border-green-500/30' 
                                : topic.difficulty === 'Advanced'
                                ? 'bg-red-500/20 text-red-300 border-red-500/30'
                                : 'bg-orange-500/20 text-orange-300 border-orange-500/30'
                            } border`}
                          >
                            {topic.difficulty}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={!isAvailable}
                        onClick={() => handleViewTopicDetails({ id: topic.id, title: topic.name, duration: topic.duration, completed: isCompleted })}
                        className="border-white/20 text-white hover:bg-white/10"
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          }) || (
            <div className="text-center py-8">
              <p className="text-white/60">Course content will be available soon!</p>
            </div>
          )}
        </div>

        {/* Bottom Action */}
        <div className="mt-8 text-center bg-white/5 border-white/10 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-white mb-2">Ready to start coding?</h3>
          <p className="text-white/70 mb-4">
            Begin your journey with {course.name} and master programming step by step.
          </p>
          <Button>
            <PlayCircle className="w-4 h-4 mr-2" />
            Start Course
          </Button>
        </div>

        {/* Topic Detail Modal */}
        <TopicDetailModal 
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          topic={selectedTopic}
          onComplete={handleTopicComplete}
          courseId={courseId}
          onNavigateToTryIt={handleNavigateToTryIt}
        />
      </div>
    </div>
  );
}