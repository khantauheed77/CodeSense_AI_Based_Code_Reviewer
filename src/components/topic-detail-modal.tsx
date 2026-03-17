import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { CheckCircle, Clock, BookOpen, Code, Lightbulb, Target, X, Info, Video, FileText, ExternalLink } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

interface TopicDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  topic: {
    id: number;
    title: string;
    duration: string;
    completed: boolean;
  } | null;
  onComplete?: (topicId: number, topicName: string) => void;
  courseId?: number;
  onNavigateToTryIt?: (language: string) => void;
}

// Comprehensive topic content database with video links
const topicContent: Record<number, {
  overview: string;
  objectives: string[];
  keyPoints: {
    title: string;
    description: string;
    example?: string;
  }[];
  practiceExercises: {
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    description: string;
  }[];
  resources: {
    title: string;
    url: string;
    type: 'video' | 'article' | 'tutorial';
  }[];
}> = {
  // C++ Topics (Course ID: 1)
  101: {
    overview: "C++ is a powerful programming language used for system programming, game engines, and high-performance applications. This topic helps you install your compiler (like g++), set up an editor, and write your very first C++ program.",
    objectives: [
      "Install a C++ compiler and configure your environment",
      "Write and run your first C++ program",
      "Understand how compilation and linking work",
      "Practice using basic input/output"
    ],
    keyPoints: [
      {
        title: "The Structure of a C++ Program",
        description: "Every C++ program has a main function that serves as the entry point. Include statements bring in necessary libraries.",
        example: "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello World!\";\n    return 0;\n}"
      },
      {
        title: "Compilation Process",
        description: "C++ code goes through preprocessing, compilation, assembly, and linking to create an executable.",
        example: "Preprocessing → Compilation → Assembly → Linking"
      },
      {
        title: "Running C++ Programs",
        description: "Use g++ compiler to compile your code and create executable files.",
        example: "g++ main.cpp -o app\n./app"
      }
    ],
    practiceExercises: [
      {
        title: "Print a Message",
        difficulty: "Easy",
        description: "Write a program that displays your name."
      },
      {
        title: "Compilation Practice",
        difficulty: "Easy",
        description: "Compile using g++ and run the output."
      },
      {
        title: "Modify & Run",
        difficulty: "Easy",
        description: "Change the message and print multiple lines."
      }
    ],
    resources: [
      {
        title: "Introduction to C++",
        url: "https://youtu.be/vLnPwxZdW4Y",
        type: "video"
      },
      {
        title: "How C++ Programs Execute",
        url: "https://youtu.be/TzaO1VdZx3U",
        type: "video"
      },
      {
        title: "Setting Up Compiler",
        url: "https://youtu.be/_bYFu9mBnr4",
        type: "video"
      },
      {
        title: "C++ Basics",
        url: "https://cplusplus.com/doc/tutorial/program_structure/",
        type: "article"
      },
      {
        title: "GCC Compilation",
        url: "https://gcc.gnu.org/onlinedocs/",
        type: "article"
      }
    ]
  },
  102: {
    overview: "Variables store information in memory. C++ offers many data types depending on what value you need—numbers, characters, decimals, or true/false values.",
    objectives: [
      "Understand primitive data types",
      "Declare and initialize variables",
      "Learn how much memory each type uses",
      "Practice choosing the right data type"
    ],
    keyPoints: [
      {
        title: "Declaring Variables",
        description: "C++ has several built-in data types for different kinds of data.",
        example: "int age = 20;\nfloat price = 99.5f;\ndouble salary = 50000.99;\nchar grade = 'A';\nbool isActive = true;"
      },
      {
        title: "Type Sizes",
        description: "Different data types use different amounts of memory.",
        example: "cout << sizeof(int);   // Usually 4 bytes"
      },
      {
        title: "Type Casting",
        description: "Convert between different data types when needed.",
        example: "double x = 5.9;\nint y = (int)x;  // Explicit conversion"
      }
    ],
    practiceExercises: [
      {
        title: "Declare Variables",
        difficulty: "Easy",
        description: "Create variables of all types and print them."
      },
      {
        title: "Size Checker",
        difficulty: "Easy",
        description: "Use sizeof() to print memory usage."
      },
      {
        title: "Type Conversion",
        difficulty: "Medium",
        description: "Convert double → int and print values."
      }
    ],
    resources: [
      {
        title: "C++ Variables & Types",
        url: "https://youtu.be/YnYtaZwYw0w",
        type: "video"
      },
      {
        title: "Memory & Data Types",
        url: "https://youtu.be/6y0bp-mnYU0",
        type: "video"
      },
      {
        title: "Type Casting Explained",
        url: "https://youtu.be/s3jG0tXv7PE",
        type: "video"
      },
      {
        title: "C++ Data Types",
        url: "https://cplusplus.com/doc/tutorial/variables/",
        type: "article"
      }
    ]
  },
  103: {
    overview: "Operators allow you to perform calculations, comparisons, and decision-making. Expressions combine variables and operators to produce a result.",
    objectives: [
      "Use arithmetic, logical, and relational operators",
      "Understand precedence rules",
      "Work with bitwise operations",
      "Build valid expressions"
    ],
    keyPoints: [
      {
        title: "Arithmetic Operators",
        description: "Basic mathematical operations in C++.",
        example: "int a = 10, b = 3;\ncout << a + b;"
      },
      {
        title: "Relational & Logical",
        description: "Compare values and combine conditions.",
        example: "if (a > b && b != 0) { }"
      },
      {
        title: "Bitwise Operators",
        description: "Work with individual bits of numbers.",
        example: "cout << (5 & 3);  // AND\ncout << (5 | 3);  // OR"
      }
    ],
    practiceExercises: [
      {
        title: "Basic Arithmetic",
        difficulty: "Easy",
        description: "Perform basic arithmetic operations"
      },
      {
        title: "Logical Expressions",
        difficulty: "Easy",
        description: "Write logical expressions"
      },
      {
        title: "Bitwise Operations",
        difficulty: "Medium",
        description: "Try bitwise operations on integers"
      }
    ],
    resources: [
      {
        title: "C++ Operators",
        url: "https://youtu.be/3WfT3KkR4Ec",
        type: "video"
      },
      {
        title: "Bitwise Operators",
        url: "https://youtu.be/7G1JX0JLWz4",
        type: "video"
      },
      {
        title: "Operators in C++",
        url: "https://cplusplus.com/doc/tutorial/operators/",
        type: "article"
      }
    ]
  },
  104: {
    overview: "C++ supports two types of strings: C-style character arrays and C++ string class. You'll learn how to manipulate, modify, and process text efficiently.",
    objectives: [
      "Work with std::string",
      "Use char arrays",
      "Apply text manipulation functions",
      "Convert between string types"
    ],
    keyPoints: [
      {
        title: "Using std::string",
        description: "The modern C++ way to handle text.",
        example: "string name = \"Alice\";\ncout << name.length();"
      },
      {
        title: "Character Arrays",
        description: "Traditional C-style strings.",
        example: "char city[10] = \"Delhi\";"
      },
      {
        title: "String Functions",
        description: "Built-in methods for string manipulation.",
        example: "name.append(\" Kumar\");\nname.substr(0, 3);"
      }
    ],
    practiceExercises: [
      {
        title: "Create and Print Strings",
        difficulty: "Easy",
        description: "Create and print strings"
      },
      {
        title: "Extract Substrings",
        difficulty: "Easy",
        description: "Extract substrings"
      },
      {
        title: "String Conversion",
        difficulty: "Medium",
        description: "Convert char[] ↔ string"
      }
    ],
    resources: [
      {
        title: "C++ Strings Basics",
        url: "https://youtu.be/iZhIZhY9aKo",
        type: "video"
      },
      {
        title: "Text Manipulation",
        url: "https://youtu.be/1u8o2mtZLxU",
        type: "video"
      },
      {
        title: "C++ String Reference",
        url: "https://cplusplus.com/reference/string/string/",
        type: "article"
      }
    ]
  },
  105: {
    overview: "Input/output is essential for interacting with users. C++ uses cin for input and cout for output.",
    objectives: [
      "Print output using cout",
      "Accept input using cin",
      "Read full lines with getline()",
      "Use formatting manipulators"
    ],
    keyPoints: [
      {
        title: "Reading Input",
        description: "Get user input with cin.",
        example: "int age;\ncin >> age;"
      },
      {
        title: "getline()",
        description: "Read complete lines including spaces.",
        example: "string name;\ngetline(cin, name);"
      },
      {
        title: "Formatting",
        description: "Format output for better presentation.",
        example: "cout << setw(10) << \"Hello\";"
      }
    ],
    practiceExercises: [
      {
        title: "Input Name & Age",
        difficulty: "Easy",
        description: "Input name & age"
      },
      {
        title: "Full Name Input",
        difficulty: "Easy",
        description: "Use getline for full name"
      },
      {
        title: "Formatted Output",
        difficulty: "Medium",
        description: "Format output in table form"
      }
    ],
    resources: [
      {
        title: "C++ Input Output Basics",
        url: "https://youtu.be/MoN3s4Fj5KA",
        type: "video"
      },
      {
        title: "C++ I/O Streams",
        url: "https://cplusplus.com/doc/tutorial/basic_io/",
        type: "article"
      }
    ]
  },
  106: {
    overview: "Control flow determines how your program makes decisions and repeats tasks. Loops allow you to run code multiple times.",
    objectives: [
      "Use if-else and switch",
      "Write for, while, do-while loops",
      "Combine loops with conditions",
      "Build menu-driven programs"
    ],
    keyPoints: [
      {
        title: "If–Else",
        description: "Make decisions in your code.",
        example: "if (x > 0) { }"
      },
      {
        title: "Switch",
        description: "Handle multiple conditions efficiently.",
        example: "switch(choice) { case 1: break; }"
      },
      {
        title: "Loops",
        description: "Repeat code multiple times.",
        example: "for (int i=0; i<5; i++) { }"
      }
    ],
    practiceExercises: [
      {
        title: "Menu System",
        difficulty: "Easy",
        description: "Write a menu system"
      },
      {
        title: "Counting Numbers",
        difficulty: "Easy",
        description: "Print counting numbers"
      },
      {
        title: "Nested Loops",
        difficulty: "Medium",
        description: "Use nested loops"
      }
    ],
    resources: [
      {
        title: "C++ Control Flow",
        url: "https://youtu.be/ykZcQ7Nx9Tg",
        type: "video"
      },
      {
        title: "C++ Loops",
        url: "https://youtu.be/ybPgmjTRvMo",
        type: "video"
      },
      {
        title: "C++ Conditions",
        url: "https://cplusplus.com/doc/tutorial/control/",
        type: "article"
      }
    ]
  },
  107: {
    overview: "Learn low-level string manipulation, memory optimization, and efficient algorithms using character arrays.",
    objectives: [
      "Work with null-terminated char arrays",
      "Master strcpy, strlen, strcmp",
      "Optimize memory usage",
      "Implement custom string algorithms"
    ],
    keyPoints: [
      {
        title: "C-style Strings",
        description: "Traditional null-terminated character arrays.",
        example: "char name[20] = \"Alice\";\ncout << strlen(name);"
      },
      {
        title: "String Functions",
        description: "Built-in C string manipulation functions.",
        example: "strcmp(a, b);\nstrcpy(dest, src);"
      },
      {
        title: "Manual String Logic",
        description: "Implement substring search or reverse manually."
      }
    ],
    practiceExercises: [
      {
        title: "Custom strlen",
        difficulty: "Medium",
        description: "Custom strlen"
      },
      {
        title: "Reverse Array",
        difficulty: "Medium",
        description: "Reverse a char array"
      },
      {
        title: "String Compare",
        difficulty: "Hard",
        description: "Manual string compare"
      }
    ],
    resources: [
      {
        title: "Advanced C Strings",
        url: "https://youtu.be/hJpF7Q9J7EY",
        type: "video"
      },
      {
        title: "C-string Functions",
        url: "https://cplusplus.com/reference/cstring/",
        type: "article"
      }
    ]
  },
  108: {
    overview: "Errors happen! C++ offers debugging tools and exception handling to help you fix and prevent crashes.",
    objectives: [
      "Identify common runtime and compile-time errors",
      "Use debugging tools",
      "Write try-catch blocks",
      "Create custom exceptions"
    ],
    keyPoints: [
      {
        title: "Debugging",
        description: "Use breakpoints, watch variables, and step-through."
      },
      {
        title: "try–catch",
        description: "Handle exceptions gracefully.",
        example: "try { throw 10; }\ncatch(int x) { cout << x; }"
      },
      {
        title: "Common Errors",
        description: "Segmentation fault, uninitialized variables, memory leaks."
      }
    ],
    practiceExercises: [
      {
        title: "Debug Program",
        difficulty: "Medium",
        description: "Debug a faulty program"
      },
      {
        title: "Exception Handling",
        difficulty: "Medium",
        description: "Use try-catch"
      },
      {
        title: "Multiple Exceptions",
        difficulty: "Hard",
        description: "Handle multiple exceptions"
      }
    ],
    resources: [
      {
        title: "Debugging C++",
        url: "https://youtu.be/D8c3MU2-KcM",
        type: "video"
      },
      {
        title: "C++ Exceptions",
        url: "https://cplusplus.com/doc/tutorial/exceptions/",
        type: "article"
      }
    ]
  },
  109: {
    overview: "Functions break code into smaller parts. Recursion allows a function to call itself to solve problems step-by-step.",
    objectives: [
      "Write reusable functions",
      "Pass parameters by value & reference",
      "Use recursive functions",
      "Overload functions"
    ],
    keyPoints: [
      {
        title: "Defining Functions",
        description: "Create reusable code blocks.",
        example: "int add(int a, int b) { return a+b; }"
      },
      {
        title: "Reference Parameters",
        description: "Pass variables by reference to modify them.",
        example: "void update(int &x) { x++; }"
      },
      {
        title: "Recursion",
        description: "Functions that call themselves.",
        example: "int fact(int n) { return n==1 ? 1 : n*fact(n-1); }"
      }
    ],
    practiceExercises: [
      {
        title: "Simple Functions",
        difficulty: "Easy",
        description: "Write simple functions"
      },
      {
        title: "Pass by Reference",
        difficulty: "Medium",
        description: "Pass-by-reference example"
      },
      {
        title: "Recursive Functions",
        difficulty: "Hard",
        description: "Recursive factorial / Fibonacci"
      }
    ],
    resources: [
      {
        title: "Functions in C++",
        url: "https://youtu.be/yGB9jhsEsr8",
        type: "video"
      },
      {
        title: "Recursion",
        url: "https://youtu.be/nghUeSJZ3VY",
        type: "video"
      },
      {
        title: "C++ Functions",
        url: "https://cplusplus.com/doc/tutorial/functions/",
        type: "article"
      }
    ]
  },
  110: {
    overview: "Arrays store multiple values of the same type. Vectors are dynamic arrays that grow automatically.",
    objectives: [
      "Declare and use 1D/2D arrays",
      "Work with std::vector",
      "Understand dynamic arrays",
      "Use loops to process array data"
    ],
    keyPoints: [
      {
        title: "Static Arrays",
        description: "Fixed-size arrays.",
        example: "int arr[5];"
      },
      {
        title: "2D Arrays",
        description: "Arrays of arrays for matrix data.",
        example: "int matrix[2][3];"
      },
      {
        title: "Vectors",
        description: "Dynamic arrays that can grow.",
        example: "vector<int> v = {1,2,3};\nv.push_back(4);"
      }
    ],
    practiceExercises: [
      {
        title: "Array Sum",
        difficulty: "Easy",
        description: "Sum of array elements"
      },
      {
        title: "Matrix Operations",
        difficulty: "Medium",
        description: "2D matrix operations"
      },
      {
        title: "Vector Operations",
        difficulty: "Medium",
        description: "Vector inserting/removing"
      }
    ],
    resources: [
      {
        title: "Arrays in C++",
        url: "https://youtu.be/HcESUwzS-g4",
        type: "video"
      },
      {
        title: "Vectors in C++",
        url: "https://youtu.be/3KxXTflZK_g",
        type: "video"
      },
      {
        title: "Vector Reference",
        url: "https://cplusplus.com/reference/vector/vector/",
        type: "article"
      }
    ]
  },
  111: {
    overview: "Pointers store memory addresses. Dynamic memory (using new and delete) gives you full control over how memory is managed.",
    objectives: [
      "Declare pointers",
      "Use dynamic memory",
      "Understand pointer arithmetic",
      "Avoid memory leaks"
    ],
    keyPoints: [
      {
        title: "Pointers",
        description: "Variables that store memory addresses.",
        example: "int x = 10;\nint *p = &x;"
      },
      {
        title: "Dynamic Memory",
        description: "Allocate memory at runtime.",
        example: "int *ptr = new int(5);\ndelete ptr;"
      },
      {
        title: "Pointer Arithmetic",
        description: "Move pointers to different memory locations.",
        example: "p++;"
      }
    ],
    practiceExercises: [
      {
        title: "Pointer Basics",
        difficulty: "Easy",
        description: "Basic pointer operations"
      },
      {
        title: "Dynamic Arrays",
        difficulty: "Medium",
        description: "Create & delete dynamic arrays"
      },
      {
        title: "Pointer Arithmetic",
        difficulty: "Hard",
        description: "Pointer arithmetic challenges"
      }
    ],
    resources: [
      {
        title: "C++ Pointers",
        url: "https://youtu.be/h-HBipu_1P0",
        type: "video"
      },
      {
        title: "Dynamic Memory",
        url: "https://youtu.be/wN0x9eZLix4",
        type: "video"
      },
      {
        title: "Pointers Tutorial",
        url: "https://cplusplus.com/doc/tutorial/pointers/",
        type: "article"
      }
    ]
  },
  112: {
    overview: "Structures and classes let you group variables and functions into organized units.",
    objectives: [
      "Create structs & classes",
      "Write constructors",
      "Use destructors",
      "Define member functions"
    ],
    keyPoints: [
      {
        title: "Structures",
        description: "Group related data together.",
        example: "struct Student {\n    int id;\n    string name;\n};"
      },
      {
        title: "Classes",
        description: "Objects with data and methods.",
        example: "class Car {\npublic:\n    Car() { }\n};"
      },
      {
        title: "Constructors & Destructors",
        description: "Initialize and cleanup objects.",
        example: "Car() { cout<<\"Created\"; }\n~Car() { cout<<\"Destroyed\"; }"
      }
    ],
    practiceExercises: [
      {
        title: "Employee Struct",
        difficulty: "Easy",
        description: "Create struct for employee"
      },
      {
        title: "Class with Methods",
        difficulty: "Medium",
        description: "Create class with methods"
      },
      {
        title: "Constructor Practice",
        difficulty: "Medium",
        description: "Practice constructors"
      }
    ],
    resources: [
      {
        title: "Structs & Classes Basics",
        url: "https://youtu.be/wN0x9eZLix4",
        type: "video"
      },
      {
        title: "Constructors Explained",
        url: "https://youtu.be/8jLOx1hD3_o",
        type: "video"
      },
      {
        title: "C++ Classes",
        url: "https://cplusplus.com/doc/tutorial/classes/",
        type: "article"
      }
    ]
  },
  113: {
    overview: "C++ streams allow working with text and binary files for data persistence.",
    objectives: [
      "Open files",
      "Read & write text",
      "Work with binary files",
      "Use file streams safely"
    ],
    keyPoints: [
      {
        title: "Writing Files",
        description: "Save data to files.",
        example: "ofstream file(\"data.txt\");\nfile << \"Hello\";"
      },
      {
        title: "Reading Files",
        description: "Load data from files.",
        example: "ifstream file(\"data.txt\");\ngetline(file, line);"
      },
      {
        title: "Binary Files",
        description: "Work with binary data.",
        example: "ofstream f(\"bin.dat\", ios::binary);"
      }
    ],
    practiceExercises: [
      {
        title: "Write to File",
        difficulty: "Easy",
        description: "Write data to file"
      },
      {
        title: "Read Line by Line",
        difficulty: "Medium",
        description: "Read line-by-line"
      },
      {
        title: "Binary File I/O",
        difficulty: "Hard",
        description: "Binary file write/read"
      }
    ],
    resources: [
      {
        title: "File Handling in C++",
        url: "https://youtu.be/Oz3W-LKfafE",
        type: "video"
      },
      {
        title: "File I/O",
        url: "https://cplusplus.com/doc/tutorial/files/",
        type: "article"
      }
    ]
  },
  114: {
    overview: "C++ is one of the strongest OOP languages. This topic covers all major OOP pillars in detail.",
    objectives: [
      "Write class hierarchies",
      "Use access specifiers",
      "Implement inheritance",
      "Use virtual functions for polymorphism"
    ],
    keyPoints: [
      {
        title: "Encapsulation",
        description: "Hide internal implementation details.",
        example: "class A { private: int x; };"
      },
      {
        title: "Inheritance",
        description: "Create classes based on existing ones.",
        example: "class B : public A { };"
      },
      {
        title: "Polymorphism",
        description: "Same interface, different implementations.",
        example: "virtual void speak();"
      }
    ],
    practiceExercises: [
      {
        title: "Class Hierarchy",
        difficulty: "Medium",
        description: "Build a class hierarchy"
      },
      {
        title: "Runtime Polymorphism",
        difficulty: "Hard",
        description: "Implement runtime polymorphism"
      },
      {
        title: "Abstraction Practice",
        difficulty: "Hard",
        description: "Practice abstraction"
      }
    ],
    resources: [
      {
        title: "C++ OOP Full Tutorial",
        url: "https://youtu.be/8jLOx1hD3_o",
        type: "video"
      },
      {
        title: "OOP in C++",
        url: "https://cplusplus.com/doc/tutorial/inheritance/",
        type: "article"
      }
    ]
  },
  115: {
    overview: "The Standard Template Library (STL) provides powerful containers and algorithms that make coding easier and faster.",
    objectives: [
      "Use vectors, lists, sets, maps",
      "Understand iterators",
      "Use sorting, searching, transformations",
      "Apply built-in algorithms"
    ],
    keyPoints: [
      {
        title: "Containers",
        description: "STL data structures.",
        example: "vector<int> v;\nset<int> s;\nmap<int,string> m;"
      },
      {
        title: "Iterators",
        description: "Navigate through containers.",
        example: "for(auto it = v.begin(); it != v.end(); it++) {}"
      },
      {
        title: "Algorithms",
        description: "Built-in functions for common operations.",
        example: "sort(v.begin(), v.end());"
      }
    ],
    practiceExercises: [
      {
        title: "Sort Elements",
        difficulty: "Easy",
        description: "Sort elements"
      },
      {
        title: "Map Usage",
        difficulty: "Medium",
        description: "Use map for key-value data"
      },
      {
        title: "Iterator Practice",
        difficulty: "Medium",
        description: "Practice iterators"
      }
    ],
    resources: [
      {
        title: "STL in C++",
        url: "https://youtu.be/R6FJ6D1tL40",
        type: "video"
      },
      {
        title: "STL Reference",
        url: "https://cplusplus.com/reference/stl/",
        type: "article"
      }
    ]
  },
  116: {
    overview: "Hands-on projects to help you apply what you've learned.",
    objectives: [
      "Combine various concepts",
      "Write real programs",
      "Solve practical problems"
    ],
    keyPoints: [
      {
        title: "Calculator",
        description: "Calculator using functions."
      },
      {
        title: "Grade Management System",
        description: "Grade management system."
      },
      {
        title: "Number Guessing Game",
        description: "Number guessing game."
      }
    ],
    practiceExercises: [
      {
        title: "Build Calculator",
        difficulty: "Easy",
        description: "Build a calculator"
      },
      {
        title: "Grade Tracker",
        difficulty: "Medium",
        description: "Implement menu-based grade tracker"
      },
      {
        title: "Guessing Game",
        difficulty: "Medium",
        description: "Create a random number game"
      }
    ],
    resources: [
      {
        title: "Beginner C++ Projects",
        url: "https://youtu.be/Va7cI5yU2O4",
        type: "video"
      }
    ]
  },
  117: {
    overview: "Larger projects teaching file handling, structs/classes, and organization.",
    objectives: [
      "Build complete applications",
      "Use file I/O with data structures",
      "Manage larger codebases"
    ],
    keyPoints: [
      {
        title: "Student Database (CRUD)",
        description: "Student database (CRUD)."
      },
      {
        title: "Simple File Manager",
        description: "Simple file manager."
      },
      {
        title: "Text Editor",
        description: "Text editor with saving/loading."
      }
    ],
    practiceExercises: [
      {
        title: "Student Records",
        difficulty: "Hard",
        description: "Student record manager"
      },
      {
        title: "File Organizer",
        difficulty: "Hard",
        description: "File rename/organizer"
      },
      {
        title: "Text Editor",
        difficulty: "Hard",
        description: "Basic editor using file streams"
      }
    ],
    resources: [
      {
        title: "Intermediate C++ Projects",
        url: "https://youtu.be/1uFY60CESlM",
        type: "video"
      },
      {
        title: "Project Ideas",
        url: "https://www.geeksforgeeks.org/c-plus-plus-projects/",
        type: "article"
      }
    ]
  },
  // Python Topics (Course ID: 2)
  1: {
    overview: "Variables are containers that store data values. Think of them like labeled boxes where you can put different types of information that your program needs to remember and use.",
    objectives: [
      "Understand what variables are and why they're important",
      "Learn how to declare and initialize variables",
      "Recognize different variable naming conventions",
      "Practice creating variables with meaningful names"
    ],
    keyPoints: [
      {
        title: "What is a Variable?",
        description: "A variable is a named storage location in your computer's memory. It's like a labeled container that holds a value you can use and change throughout your program.",
        example: "x = 5  # 'x' is the variable name, 5 is the value"
      },
      {
        title: "Naming Variables",
        description: "Variable names should be descriptive and follow naming conventions. Use lowercase with underscores for Python (snake_case) or camelCase for JavaScript.",
        example: "user_age = 25  # Good: descriptive\nx = 25  # Bad: not descriptive"
      },
      {
        title: "Variable Types",
        description: "Variables can store different types of data: numbers (integers, floats), text (strings), boolean values (True/False), and more complex structures.",
        example: "name = \"Alice\"  # String\nage = 30  # Integer\nis_student = True  # Boolean"
      }
    ],
    practiceExercises: [
      {
        title: "Create Your First Variables",
        difficulty: "Easy",
        description: "Create variables to store your name, age, and favorite color. Print them to see the output."
      },
      {
        title: "Variable Math",
        difficulty: "Easy",
        description: "Create two number variables and use them to calculate sum, difference, and product."
      },
      {
        title: "Update Variables",
        difficulty: "Medium",
        description: "Create a counter variable starting at 0, then increase it by 1 five times using a loop."
      }
    ],
    resources: [
      {
        title: "Variables Explained for Beginners",
        url: "https://www.youtube.com/watch?v=Z1Yd7upQsXY",
        type: "video"
      },
      {
        title: "Python Variables Tutorial",
        url: "https://www.youtube.com/watch?v=cQT33yu9pY8",
        type: "video"
      },
      {
        title: "Python Variables Documentation",
        url: "https://docs.python.org/3/tutorial/introduction.html#using-python-as-a-calculator",
        type: "article"
      }
    ]
  },
  2: {
    overview: "Data types define what kind of value a variable can hold. Understanding data types is crucial because different types support different operations and behave differently in your programs.",
    objectives: [
      "Identify common data types (int, float, string, boolean)",
      "Understand when to use each data type",
      "Learn about type conversion",
      "Practice working with different data types"
    ],
    keyPoints: [
      {
        title: "Numbers: Integers and Floats",
        description: "Integers are whole numbers (1, 42, -5), while floats have decimal points (3.14, -0.5). Use integers for counting, floats for measurements.",
        example: "age = 25  # Integer\nheight = 5.9  # Float"
      },
      {
        title: "Strings (Text)",
        description: "Strings are sequences of characters used for text. Enclose them in quotes (single or double). You can combine strings using + operator.",
        example: "greeting = \"Hello\"\nname = 'Alice'\nmessage = greeting + \" \" + name"
      },
      {
        title: "Booleans",
        description: "Booleans represent True or False values. They're essential for making decisions in your code.",
        example: "is_raining = True\nhas_umbrella = False"
      }
    ],
    practiceExercises: [
      {
        title: "Type Explorer",
        difficulty: "Easy",
        description: "Create one variable of each type (int, float, string, boolean) and print their values and types."
      },
      {
        title: "String Manipulation",
        difficulty: "Medium",
        description: "Create a first name and last name variable, combine them into a full name, and make it all uppercase."
      },
      {
        title: "Type Conversion",
        difficulty: "Medium",
        description: "Convert a string number '42' to an integer, perform math operations, then convert back to string."
      }
    ],
    resources: [
      {
        title: "Python Data Types Tutorial",
        url: "https://www.youtube.com/watch?v=A37-3lflh8I",
        type: "video"
      },
      {
        title: "Understanding Data Types in Programming",
        url: "https://www.youtube.com/watch?v=ppsCxnNm-JI",
        type: "video"
      },
      {
        title: "Python Data Types Documentation",
        url: "https://docs.python.org/3/library/stdtypes.html",
        type: "article"
      }
    ]
  },
  3: {
    overview: "Control flow determines the order in which your code executes. Using if statements, you can make your program make decisions based on conditions, just like you make decisions in real life.",
    objectives: [
      "Understand conditional logic and decision making",
      "Learn if, elif, and else statement syntax",
      "Master comparison operators (==, !=, <, >, <=, >=)",
      "Combine multiple conditions using and/or"
    ],
    keyPoints: [
      {
        title: "The If Statement",
        description: "An if statement runs code only when a condition is True. It's like saying 'If it's raining, take an umbrella.'",
        example: "age = 18\nif age >= 18:\n    print('You can vote!')"
      },
      {
        title: "If-Else",
        description: "Use else to handle what happens when the condition is False. Every if can have an else to cover both possibilities.",
        example: "if temperature > 30:\n    print('Hot day!')\nelse:\n    print('Nice weather!')"
      },
      {
        title: "Multiple Conditions with elif",
        description: "Use elif (else if) to check multiple different conditions in order. Only the first True condition runs.",
        example: "score = 85\nif score >= 90:\n    grade = 'A'\nelif score >= 80:\n    grade = 'B'\nelse:\n    grade = 'C'"
      }
    ],
    practiceExercises: [
      {
        title: "Age Checker",
        difficulty: "Easy",
        description: "Write a program that checks if a person is a child (<13), teenager (13-19), or adult (20+)."
      },
      {
        title: "Grade Calculator",
        difficulty: "Medium",
        description: "Create a program that assigns letter grades based on numeric scores (A: 90-100, B: 80-89, etc.)."
      },
      {
        title: "Login Validator",
        difficulty: "Hard",
        description: "Build a simple login system that checks username AND password, with appropriate messages for each failure case."
      }
    ],
    resources: [
      {
        title: "If Statements in Python - Full Tutorial",
        url: "https://www.youtube.com/watch?v=f4KOjWS_KZs",
        type: "video"
      },
      {
        title: "Python Conditional Statements Explained",
        url: "https://www.youtube.com/watch?v=DZwmZ8Usvnk",
        type: "video"
      },
      {
        title: "Python If...Else Guide",
        url: "https://docs.python.org/3/tutorial/controlflow.html#if-statements",
        type: "article"
      }
    ]
  },
  4: {
    overview: "Control flow decides which parts of your code run and when. Using conditionals (if, elif, else), you can instruct your program to make decisions based on conditions—just like humans make choices in real life.",
    objectives: [
      "Understand how programs make decisions",
      "Learn how to use if, elif, and else statements",
      "Practice writing conditions using comparison and logical operators",
      "Build programs that behave differently based on user input or data"
    ],
    keyPoints: [
      {
        title: "What Are Conditionals?",
        description: "Conditionals run different blocks of code depending on whether a statement is True or False. They help your program 'think' and respond to different situations.",
        example: "age = 18\nif age >= 18:\n    print(\"You are an adult\")"
      },
      {
        title: "If–Elif–Else Structure",
        description: "When multiple conditions need to be checked, use if, followed by elif (else if), and finally else.",
        example: "score = 85\n\nif score >= 90:\n    print(\"Grade: A\")\nelif score >= 80:\n    print(\"Grade: B\")\nelse:\n    print(\"Grade: C\")"
      },
      {
        title: "Comparison & Logical Operators",
        description: "You use operators to compare values or combine multiple conditions.\n\nComparison operators: ==, !=, >, <, >=, <=\nLogical operators: and, or, not",
        example: "temperature = 25\n\nif temperature > 20 and temperature < 30:\n    print(\"The weather is pleasant\")"
      }
    ],
    practiceExercises: [
      {
        title: "Basic If Statement",
        difficulty: "Easy",
        description: "Ask the user for their age and print whether they are a minor or adult."
      },
      {
        title: "Grade Checker",
        difficulty: "Easy",
        description: "Write a program using if-elif-else that outputs grades based on a score from 0–100."
      },
      {
        title: "Login Simulation",
        difficulty: "Medium",
        description: "Using conditionals, check whether the username and password match stored values."
      }
    ],
    resources: [
      {
        title: "Python If…Else Explained – Programming with Mosh",
        url: "https://youtu.be/f4KOjWS_KZs",
        type: "video"
      },
      {
        title: "Python Conditionals Tutorial – Corey Schafer",
        url: "https://youtu.be/DZwmZ8Usvnk",
        type: "video"
      },
      {
        title: "Comparison & Logical Operators – Telusko",
        url: "https://youtu.be/chPhlsHoEPo",
        type: "video"
      },
      {
        title: "Python If-Elif-Else Documentation",
        url: "https://docs.python.org/3/tutorial/controlflow.html#if-statements",
        type: "article"
      },
      {
        title: "W3Schools – Python If Statements",
        url: "https://www.w3schools.com/python/python_conditions.asp",
        type: "article"
      }
    ]
  },
  5: {
    overview: "Loops allow you to repeat a block of code multiple times without writing it again. Think of a loop as a machine that performs the same task repeatedly until a condition is met or a sequence ends.",
    objectives: [
      "Understand what loops are and why they're important",
      "Learn different types of loops in Python (for and while)",
      "Identify when to use each loop",
      "Practice writing loops to automate repetitive tasks"
    ],
    keyPoints: [
      {
        title: "What is a Loop?",
        description: "A loop lets you execute a block of code multiple times. This helps keep your program clean and avoids repeating lines of code.",
        example: "for i in range(5):\n    print(i)  # Prints numbers 0 to 4"
      },
      {
        title: "For Loop",
        description: "A for loop is used to iterate over sequences such as lists, strings, or ranges.",
        example: 'fruits = ["apple", "banana", "mango"]\nfor fruit in fruits:\n    print(fruit)'
      },
      {
        title: "While Loop",
        description: "A while loop continues to run as long as its condition remains True.",
        example: "count = 1\nwhile count <= 5:\n    print(count)\n    count += 1"
      }
    ],
    practiceExercises: [
      {
        title: "Simple Counting Loop",
        difficulty: "Easy",
        description: "Write a loop that prints numbers from 1 to 10."
      },
      {
        title: "Loop Through a List",
        difficulty: "Easy",
        description: "Create a list of 5 favorite movies and print each using a loop."
      },
      {
        title: "While Loop Challenge",
        difficulty: "Medium",
        description: "Using a while loop, print numbers until the user enters 0."
      }
    ],
    resources: [
      {
        title: "Python Loops Explained (For Beginners) – Programming with Mosh",
        url: "https://youtu.be/6iF8Xb7Z3wQ",
        type: "video"
      },
      {
        title: "Python For Loop Tutorial – Corey Schafer",
        url: "https://youtu.be/0ZvaDa8eT5s",
        type: "video"
      },
      {
        title: "Python While Loop Tutorial – Telusko",
        url: "https://youtu.be/JuYeHPFR3f0",
        type: "video"
      },
      {
        title: "Official Python Loops Documentation",
        url: "https://docs.python.org/3/tutorial/controlflow.html#for-statements",
        type: "article"
      }
    ]
  },
  6: {
    overview: "Data structures are ways to organize and store data efficiently. In Python, lists are the most versatile data structure, allowing you to store multiple values in a single variable and manipulate them easily.",
    objectives: [
      "Understand what data structures are",
      "Master Python lists and their methods",
      "Learn list indexing and slicing",
      "Practice manipulating collections of data"
    ],
    keyPoints: [
      {
        title: "Creating and Accessing Lists",
        description: "Lists store multiple items in a single variable. Access elements using their index (starting at 0).",
        example: "fruits = ['apple', 'banana', 'orange']\nprint(fruits[0])  # apple\nprint(fruits[-1])  # orange (last item)"
      },
      {
        title: "List Methods",
        description: "Lists have built-in methods for adding, removing, and modifying elements.",
        example: "numbers = [1, 2, 3]\nnumbers.append(4)  # [1, 2, 3, 4]\nnumbers.remove(2)  # [1, 3, 4]"
      },
      {
        title: "List Slicing",
        description: "Extract portions of a list using slice notation [start:end]. This creates a new list with the selected elements.",
        example: "numbers = [0, 1, 2, 3, 4, 5]\nslice = numbers[1:4]  # [1, 2, 3]\nlast_three = numbers[-3:]  # [3, 4, 5]"
      }
    ],
    practiceExercises: [
      {
        title: "Shopping List Manager",
        difficulty: "Easy",
        description: "Create a program that adds, removes, and displays items in a shopping list."
      },
      {
        title: "Grade Analyzer",
        difficulty: "Medium",
        description: "Store student grades in a list and calculate average, highest, and lowest scores."
      },
      {
        title: "List Merger",
        difficulty: "Medium",
        description: "Combine two sorted lists into one sorted list without using built-in sort functions."
      }
    ],
    resources: [
      {
        title: "Python Lists Tutorial for Beginners",
        url: "https://www.youtube.com/watch?v=W8KRzm-HUcc",
        type: "video"
      },
      {
        title: "Python Lists - Complete Course",
        url: "https://www.youtube.com/watch?v=ORPuq_EIjvE",
        type: "video"
      },
      {
        title: "Python Lists Documentation",
        url: "https://docs.python.org/3/tutorial/introduction.html#lists",
        type: "article"
      }
    ]
  },
  7: {
    overview: "Lists are one of the most important data structures in Python. They allow you to store multiple values in a single variable. List Comprehension provides a shorter, cleaner, and more efficient way to create or transform lists using a single line of code.",
    objectives: [
      "Understand what lists are and how to store multiple values",
      "Learn common list operations like adding, removing, and accessing items",
      "Understand how list iteration works",
      "Master list comprehension to write cleaner and more efficient code"
    ],
    keyPoints: [
      {
        title: "What is a List?",
        description: "A list is an ordered collection of items. Lists can store numbers, strings, or even other lists. They are flexible and commonly used in programs.",
        example: 'fruits = ["apple", "banana", "mango"]\nprint(fruits[0])  # Output: apple'
      },
      {
        title: "Common List Operations",
        description: "You can add, remove, update, and access items using simple methods and indexing.",
        example: "numbers = [10, 20, 30]\nnumbers.append(40)      # Add item\nnumbers.remove(20)      # Remove item\nprint(numbers)          # Output: [10, 30, 40]"
      },
      {
        title: "List Comprehension",
        description: "List comprehension allows you to create new lists using a more readable, concise syntax. It is often used to transform or filter items.",
        example: "squares = [x*x for x in range(5)]\nprint(squares)  # Output: [0, 1, 4, 9, 16]"
      }
    ],
    practiceExercises: [
      {
        title: "Create Your First List",
        difficulty: "Easy",
        description: "Create a list of 5 favorite foods and print each one using a loop."
      },
      {
        title: "List Operations",
        difficulty: "Easy",
        description: "Start with a list of numbers. Add a number, remove a number, and print the updated list."
      },
      {
        title: "List Comprehension Challenge",
        difficulty: "Medium",
        description: "Using list comprehension, create a list of all even numbers from 1 to 50."
      }
    ],
    resources: [
      {
        title: "Python Lists Explained – Programming with Mosh",
        url: "https://youtu.be/W8KRzm-HUcc",
        type: "video"
      },
      {
        title: "Python List Operations – Telusko",
        url: "https://youtu.be/9Jry5-82I68",
        type: "video"
      },
      {
        title: "List Comprehension Tutorial – Corey Schafer",
        url: "https://youtu.be/3dt4OGnU5sM",
        type: "video"
      },
      {
        title: "Python Lists Documentation",
        url: "https://docs.python.org/3/tutorial/introduction.html#lists",
        type: "article"
      },
      {
        title: "W3Schools – Python Lists",
        url: "https://www.w3schools.com/python/python_lists.asp",
        type: "article"
      },
      {
        title: "Real Python – List Comprehension Guide",
        url: "https://realpython.com/list-comprehension-python/",
        type: "article"
      }
    ]
  },
  8: {
    overview: "Tuples and Sets are two important data structures in Python. Tuples are ordered and immutable collections — perfect for fixed data. Sets are unordered collections that automatically remove duplicates — great for fast lookup and uniqueness checks.",
    objectives: [
      "Understand what tuples are and why they are immutable",
      "Learn how to access and use tuple elements",
      "Understand what sets are and why they don't allow duplicates",
      "Practice using set operations like union, intersection, and difference"
    ],
    keyPoints: [
      {
        title: "What is a Tuple?",
        description: "A tuple is similar to a list but cannot be changed after creation. It is useful for storing fixed collections of data.",
        example: 'person = ("Alice", 25, "Engineer")\nprint(person[0])  # Output: Alice'
      },
      {
        title: "What is a Set?",
        description: "A set is an unordered collection with no duplicate values. Great for checking membership or removing repeated items.",
        example: "numbers = {1, 2, 2, 3, 4}\nprint(numbers)  # Output: {1, 2, 3, 4}"
      },
      {
        title: "Set Operations",
        description: "Sets support mathematical operations like union, intersection, and difference.",
        example: "a = {1, 2, 3}\nb = {3, 4, 5}\n\nprint(a.union(b))         # {1, 2, 3, 4, 5}\nprint(a.intersection(b))  # {3}\nprint(a.difference(b))    # {1, 2}"
      }
    ],
    practiceExercises: [
      {
        title: "Tuple Basics",
        difficulty: "Easy",
        description: "Create a tuple with your name, age, and city. Print each value using indexing."
      },
      {
        title: "Set Without Duplicates",
        difficulty: "Easy",
        description: "Create a list with duplicate items and convert it to a set to remove duplicates."
      },
      {
        title: "Set Operations Challenge",
        difficulty: "Medium",
        description: "Given two sets of numbers, print their union, intersection, and difference."
      }
    ],
    resources: [
      {
        title: "Python Tuples Explained – Programming with Mosh",
        url: "https://youtu.be/W8r3C9HxZig",
        type: "video"
      },
      {
        title: "Python Sets Tutorial – Corey Schafer",
        url: "https://youtu.be/sBvaPopWOmQ",
        type: "video"
      },
      {
        title: "Tuples & Sets in Python – Telusko",
        url: "https://youtu.be/MnVvLwO3jUQ",
        type: "video"
      },
      {
        title: "Python Tuples Documentation",
        url: "https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences",
        type: "article"
      },
      {
        title: "Python Sets Documentation",
        url: "https://docs.python.org/3/tutorial/datastructures.html#sets",
        type: "article"
      },
      {
        title: "W3Schools – Python Sets",
        url: "https://www.w3schools.com/python/python_sets.asp",
        type: "article"
      }
    ]
  },
  9: {
    overview: "Dictionaries store information in key-value pairs, making data easy to access and organize. They're perfect for storing structured information like user profiles, settings, or records. You'll also explore nested data structures like dictionaries inside lists, and lists inside dictionaries.",
    objectives: [
      "Understand how dictionaries work",
      "Learn common dictionary methods (get, keys, values, update)",
      "Work with nested lists and dictionaries",
      "Practice building and accessing structured data"
    ],
    keyPoints: [
      {
        title: "Key–Value Pairs",
        description: "A dictionary maps a key to a specific value—like a real dictionary where a word maps to its meaning.",
        example: 'student = {"name": "Alice", "age": 20}\nprint(student["name"])  # Output: Alice'
      },
      {
        title: "Dictionary Methods",
        description: "Python provides built-in methods to work with dictionaries easily.",
        example: 'details = {"id": 101, "city": "Pune"}\ndetails.update({"city": "Mumbai"})\nprint(details)  # {\'id\': 101, \'city\': \'Mumbai\'}'
      },
      {
        title: "Nested Data Structures",
        description: "You can store lists inside dictionaries and dictionaries inside lists.",
        example: 'users = [\n    {"name": "Aman", "age": 22},\n    {"name": "Riya", "age": 19}\n]\nprint(users[0]["name"])  # Output: Aman'
      }
    ],
    practiceExercises: [
      {
        title: "Basic Dictionary",
        difficulty: "Easy",
        description: "Create a dictionary storing your name, age, and hobby. Print each value."
      },
      {
        title: "Updating Records",
        difficulty: "Easy",
        description: "Create a dictionary and update one of the values using .update()."
      },
      {
        title: "Nested Structure Challenge",
        difficulty: "Medium",
        description: "Access a specific value inside a nested dictionary that contains lists."
      }
    ],
    resources: [
      {
        title: "Introduction to Dictionaries",
        url: "https://youtu.be/daefaLgNkw0",
        type: "video"
      },
      {
        title: "Dictionary Methods Explained",
        url: "https://youtu.be/BH5FOzyE1W0",
        type: "video"
      },
      {
        title: "Nested Data Structures",
        url: "https://youtu.be/wRW6k8AnThM",
        type: "video"
      },
      {
        title: "Python Dictionaries Docs",
        url: "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
        type: "article"
      },
      {
        title: "W3Schools – Dictionaries",
        url: "https://www.w3schools.com/python/python_dictionaries.asp",
        type: "article"
      }
    ]
  },
  10: {
    overview: "Strings are used to store and work with text. Python provides powerful tools for formatting text, cleaning data, and manipulating characters using built-in string methods.",
    objectives: [
      "Learn common string methods (upper, lower, replace, split)",
      "Use f-strings for clean formatting",
      "Practice slicing strings",
      "Process user input and clean text"
    ],
    keyPoints: [
      {
        title: "String Methods",
        description: "Python strings come with helpful built-in functions.",
        example: 'name = "python"\nprint(name.upper())  # PYTHON'
      },
      {
        title: "String Formatting (f-strings)",
        description: "The cleanest way to format text in Python.",
        example: 'user = "Tauheed"\nprint(f"Hello, {user}!")'
      },
      {
        title: "Splitting & Joining",
        description: "Useful for text processing and data cleaning.",
        example: 'sentence = "I love Python"\nwords = sentence.split()\nprint(words)  # [\'I\', \'love\', \'Python\']'
      }
    ],
    practiceExercises: [
      {
        title: "Basic String Methods",
        difficulty: "Easy",
        description: "Use .upper() and .replace() on a sample string."
      },
      {
        title: "Format a Message",
        difficulty: "Easy",
        description: "Create a greeting using f-strings."
      },
      {
        title: "Word Counter",
        difficulty: "Medium",
        description: "Split a paragraph into words and count them."
      }
    ],
    resources: [
      {
        title: "Python String Basics",
        url: "https://youtu.be/k9TUPpGqYTo",
        type: "video"
      },
      {
        title: "String Formatting & f-strings",
        url: "https://youtu.be/5cqCvcX7buo",
        type: "video"
      },
      {
        title: "Python String Methods",
        url: "https://youtu.be/CN-g9k86y5E",
        type: "video"
      },
      {
        title: "Python Strings Docs",
        url: "https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str",
        type: "article"
      },
      {
        title: "W3Schools – Strings",
        url: "https://www.w3schools.com/python/python_strings.asp",
        type: "article"
      }
    ]
  },
  11: {
    overview: "File handling allows your program to store and retrieve data from the computer's filesystem. You'll learn how to read/write files, work with CSV/JSON formats, and use context managers safely.",
    objectives: [
      "Open, read, and write text files",
      "Use with open() context managers",
      "Load and save JSON data",
      "Handle CSV files for structured data"
    ],
    keyPoints: [
      {
        title: "Reading & Writing Files",
        description: "Use built-in functions to interact with files.",
        example: 'with open("data.txt", "r") as file:\n    content = file.read()'
      },
      {
        title: "Working with JSON",
        description: "JSON is used for configuration and API responses.",
        example: 'import json\ndata = {"name": "Alice"}\njson.dump(data, open("user.json", "w"))'
      },
      {
        title: "Working with CSV",
        description: "CSV files store tabular data.",
        example: 'import csv\nwith open("data.csv") as file:\n    reader = csv.reader(file)\n    for row in reader:\n        print(row)'
      }
    ],
    practiceExercises: [
      {
        title: "Read a Text File",
        difficulty: "Easy",
        description: "Open a file and print its contents."
      },
      {
        title: "Write User Input to a File",
        difficulty: "Medium",
        description: "Prompt the user and save the input to a file."
      },
      {
        title: "JSON Mini-Project",
        difficulty: "Medium",
        description: "Create a JSON file that stores user profiles. Load and print them."
      }
    ],
    resources: [
      {
        title: "Reading & Writing Files in Python",
        url: "https://youtu.be/Uh2ebFW8OYM",
        type: "video"
      },
      {
        title: "JSON Handling in Python",
        url: "https://youtu.be/9N6a-VLBa2I",
        type: "video"
      },
      {
        title: "Working with CSV Files",
        url: "https://youtu.be/2Fp1N6dof0Y",
        type: "video"
      },
      {
        title: "Python File I/O Docs",
        url: "https://docs.python.org/3/tutorial/inputoutput.html",
        type: "article"
      },
      {
        title: "W3Schools File Handling",
        url: "https://www.w3schools.com/python/python_file_handling.asp",
        type: "article"
      }
    ]
  },
  12: {
    overview: "Error handling ensures your program does not crash when unexpected situations occur. You'll learn how to manage errors gracefully using try-except blocks and create custom exceptions.",
    objectives: [
      "Handle runtime errors using try-except",
      "Understand different exception types",
      "Raise custom exceptions",
      "Prevent program crashes gracefully"
    ],
    keyPoints: [
      {
        title: "Try–Except Block",
        description: "Wrap risky code inside try-except to prevent crashes.",
        example: 'try:\n    x = int("hello")\nexcept ValueError:\n    print("Invalid number!")'
      },
      {
        title: "Raising Exceptions",
        description: "You can raise your own exceptions.",
        example: 'if age < 0:\n    raise ValueError("Age cannot be negative")'
      },
      {
        title: "Custom Exceptions",
        description: "Useful for bigger applications.",
        example: 'class LoginError(Exception):\n    pass'
      }
    ],
    practiceExercises: [
      {
        title: "Basic Error Handler",
        difficulty: "Easy",
        description: "Catch a division-by-zero error."
      },
      {
        title: "Convert Input Safely",
        difficulty: "Easy",
        description: "Ask for a number and catch invalid input."
      },
      {
        title: "Custom Exception Challenge",
        difficulty: "Medium",
        description: "Create and raise a custom exception."
      }
    ],
    resources: [
      {
        title: "Python Error Handling Basics",
        url: "https://youtu.be/NIWwJbo-9_8",
        type: "video"
      },
      {
        title: "Try–Except Explained",
        url: "https://youtu.be/M3Cq5xYTXZI",
        type: "video"
      },
      {
        title: "Raising & Creating Exceptions",
        url: "https://youtu.be/Juhtx2Rx1Jk",
        type: "video"
      },
      {
        title: "Python Exceptions Docs",
        url: "https://docs.python.org/3/tutorial/errors.html",
        type: "article"
      },
      {
        title: "W3Schools – Error Handling",
        url: "https://www.w3schools.com/python/python_try_except.asp",
        type: "article"
      }
    ]
  },
  13: {
    overview: "OOP helps you structure programs by grouping related data and functions inside classes. You'll learn how objects behave, inherit features, and interact.",
    objectives: [
      "Understand what classes and objects are",
      "Create methods and attributes",
      "Implement inheritance",
      "Use encapsulation & polymorphism"
    ],
    keyPoints: [
      {
        title: "Classes & Objects",
        description: "Classes define the blueprint; objects are instances.",
        example: 'class Car:\n    def __init__(self, brand):\n        self.brand = brand\n\nc = Car("BMW")'
      },
      {
        title: "Inheritance",
        description: "A child class can reuse code from a parent class.",
        example: 'class Animal:\n    def sound(self): print("Sound")\n\nclass Dog(Animal):\n    pass'
      },
      {
        title: "Encapsulation & Polymorphism",
        description: "Hide internal details and allow flexible method overriding.",
        example: 'class Bird:\n    def fly(self): print("Flying...")'
      }
    ],
    practiceExercises: [
      {
        title: "Create a Class",
        difficulty: "Easy",
        description: "Make a Student class with attributes."
      },
      {
        title: "Inheritance Example",
        difficulty: "Medium",
        description: "Create two classes with parent-child relation."
      },
      {
        title: "Polymorphism Challenge",
        difficulty: "Medium",
        description: "Override a method in multiple classes."
      }
    ],
    resources: [
      {
        title: "Python Classes & Objects",
        url: "https://youtu.be/ZDa-Z5JzLYM",
        type: "video"
      },
      {
        title: "Inheritance & OOP Concepts",
        url: "https://youtu.be/RSl87lqOXDE",
        type: "video"
      },
      {
        title: "Polymorphism & Encapsulation",
        url: "https://youtu.be/qiSCMNBIP2g",
        type: "video"
      },
      {
        title: "Python Classes Docs",
        url: "https://docs.python.org/3/tutorial/classes.html",
        type: "article"
      }
    ]
  },
  14: {
    overview: "Modules allow you to split your code into multiple files. Packages organize these modules into meaningful folders. This makes large projects clean and manageable.",
    objectives: [
      "Import and use Python modules",
      "Create your own modules",
      "Build packages with __init__.py",
      "Understand project organization"
    ],
    keyPoints: [
      {
        title: "Importing Modules",
        description: "Use built-in and external modules in your code.",
        example: 'import math\nprint(math.sqrt(25))'
      },
      {
        title: "Creating a Module",
        description: "Write functions in a separate .py file and import them.",
        example: 'from utils import greet\ngreet("Aman")'
      },
      {
        title: "Packages",
        description: "A folder with multiple modules and an __init__.py file.",
        example: 'mypackage/\n    __init__.py\n    utils.py'
      }
    ],
    practiceExercises: [
      {
        title: "Basic Module Import",
        difficulty: "Easy",
        description: "Use the math module for calculations."
      },
      {
        title: "Create Your Own Module",
        difficulty: "Medium",
        description: "Make a file containing helper functions."
      },
      {
        title: "Build a Package",
        difficulty: "Medium",
        description: "Create a package with multiple modules."
      }
    ],
    resources: [
      {
        title: "Importing Modules in Python",
        url: "https://youtu.be/CqvZ3vGoGs0",
        type: "video"
      },
      {
        title: "Creating Custom Modules",
        url: "https://youtu.be/0oTh1CXRaQ0",
        type: "video"
      },
      {
        title: "Python Package Structure",
        url: "https://youtu.be/Mp7YjDzi55k",
        type: "video"
      },
      {
        title: "Python Modules Docs",
        url: "https://docs.python.org/3/tutorial/modules.html",
        type: "article"
      }
    ]
  },
  15: {
    overview: "Lambda functions provide a quick way to create small anonymous functions. Combined with iterators like map, filter, reduce, and generators, they help write powerful and efficient code.",
    objectives: [
      "Create lambda (anonymous) functions",
      "Use map, filter, and reduce",
      "Understand iterators and iterable objects",
      "Create generators using yield"
    ],
    keyPoints: [
      {
        title: "Lambda Functions",
        description: "Create small anonymous functions for quick operations.",
        example: 'square = lambda x: x * x\nprint(square(5))'
      },
      {
        title: "Map, Filter, Reduce",
        description: "Transform and filter data efficiently.",
        example: 'nums = [1, 2, 3]\nprint(list(map(lambda x: x*2, nums)))'
      },
      {
        title: "Generators",
        description: "Create memory-efficient iterators using yield.",
        example: 'def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1'
      }
    ],
    practiceExercises: [
      {
        title: "Simple Lambda",
        difficulty: "Easy",
        description: "Create a lambda that doubles a number."
      },
      {
        title: "Map & Filter",
        difficulty: "Medium",
        description: "Use map to transform and filter to remove odd numbers."
      },
      {
        title: "Generator Challenge",
        difficulty: "Medium",
        description: "Create a generator that yields even numbers."
      }
    ],
    resources: [
      {
        title: "Lambda Functions in Python",
        url: "https://youtu.be/25ovCm9jKfA",
        type: "video"
      },
      {
        title: "Map, Filter & Reduce",
        url: "https://youtu.be/2Fp1N6dof0Y",
        type: "video"
      },
      {
        title: "Python Generators Explained",
        url: "https://youtu.be/bD05uGo_sVI",
        type: "video"
      },
      {
        title: "Python Functional Tools",
        url: "https://docs.python.org/3/library/functools.html",
        type: "article"
      },
      {
        title: "W3Schools – Lambda",
        url: "https://www.w3schools.com/python/python_lambda.asp",
        type: "article"
      }
    ]
  },
  16: {
    overview: "APIs allow your program to communicate with web servers. Web scraping lets you extract data from websites. You'll learn how to fetch API data, parse JSON, and scrape content from webpages safely.",
    objectives: [
      "Use the requests library for API calls",
      "Parse JSON responses",
      "Scrape HTML using BeautifulSoup",
      "Build simple data extractors"
    ],
    keyPoints: [
      {
        title: "API Requests",
        description: "Make HTTP requests to fetch data from web APIs.",
        example: 'import requests\nresponse = requests.get("https://api.github.com")\nprint(response.json())'
      },
      {
        title: "JSON API Parsing",
        description: "Extract specific data from JSON responses.",
        example: 'data = response.json()\nprint(data["current_user_url"])'
      },
      {
        title: "Web Scraping",
        description: "Extract data from HTML pages using BeautifulSoup.",
        example: 'from bs4 import BeautifulSoup\nsoup = BeautifulSoup(html, "html.parser")'
      }
    ],
    practiceExercises: [
      {
        title: "Basic API Call",
        difficulty: "Easy",
        description: "Fetch JSON data from a public API."
      },
      {
        title: "API Data Processing",
        difficulty: "Medium",
        description: "Extract specific fields from the JSON response."
      },
      {
        title: "Web Scraper",
        difficulty: "Hard",
        description: "Scrape headlines from a website (safe, allowed domains)."
      }
    ],
    resources: [
      {
        title: "Using the Requests Library",
        url: "https://youtu.be/tb8gHvYlCFs",
        type: "video"
      },
      {
        title: "Web Scraping with BeautifulSoup",
        url: "https://youtu.be/ng2o98k983k",
        type: "video"
      },
      {
        title: "Parsing JSON API Data",
        url: "https://youtu.be/Juhtx2Rx1Jk",
        type: "video"
      },
      {
        title: "Requests Documentation",
        url: "https://requests.readthedocs.io/en/latest/",
        type: "article"
      },
      {
        title: "BeautifulSoup Docs",
        url: "https://www.crummy.com/software/BeautifulSoup/",
        type: "article"
      }
    ]
  },
  17: {
    overview: "Hands-on beginner projects help strengthen your basics. You'll build simple but useful applications like a calculator, a to-do list program, and a number guessing game.",
    objectives: [
      "Apply loops, conditionals, and functions",
      "Handle user input",
      "Build simple menu-driven programs",
      "Improve logical thinking"
    ],
    keyPoints: [
      {
        title: "Calculator",
        description: "Perform basic operations using conditionals.",
        example: 'a = 5\nb = 3\nprint(a + b)'
      },
      {
        title: "To-Do List Program",
        description: "Manage a list of tasks.",
        example: 'tasks = []\ntasks.append("Study Python")'
      },
      {
        title: "Number Guessing Game",
        description: "Use loops to build interactive games.",
        example: 'import random\nnum = random.randint(1, 10)'
      }
    ],
    practiceExercises: [
      {
        title: "Simple Calculator",
        difficulty: "Easy",
        description: "Menu with +, -, *, /."
      },
      {
        title: "To-Do Manager",
        difficulty: "Medium",
        description: "Add, view, delete tasks."
      },
      {
        title: "Number Guessing Challenge",
        difficulty: "Medium",
        description: "Let user guess a random number."
      }
    ],
    resources: [
      {
        title: "Beginner Project Ideas",
        url: "https://youtu.be/8ext9G7xspg",
        type: "video"
      },
      {
        title: "Build Simple Python Games",
        url: "https://youtu.be/th4OBktqK1I",
        type: "video"
      }
    ]
  },
  18: {
    overview: "Advance your skills with projects that use real-world concepts like scraping, data processing, and automating tasks. These projects reflect practical programming abilities.",
    objectives: [
      "Build functional scripts and tools",
      "Work with APIs & scraping",
      "Analyze and visualize data",
      "Automate repetitive tasks"
    ],
    keyPoints: [
      {
        title: "Web Scraper",
        description: "Extract data like product prices or headlines.",
        example: '# BeautifulSoup scraper example'
      },
      {
        title: "Data Analyzer",
        description: "Read CSV/JSON and derive insights.",
        example: '# count lines, find averages, etc.'
      },
      {
        title: "Automation Script",
        description: "Automate tasks like renaming files.",
        example: '# os.rename example'
      }
    ],
    practiceExercises: [
      {
        title: "Build a Simple Scraper",
        difficulty: "Medium",
        description: "Scrape headlines or titles."
      },
      {
        title: "CSV Analyzer",
        difficulty: "Medium",
        description: "Summaries like max, min, average."
      },
      {
        title: "Automation Challenge",
        difficulty: "Hard",
        description: "Write a script to bulk rename files."
      }
    ],
    resources: [
      {
        title: "Python Intermediate Project Ideas",
        url: "https://youtu.be/Qn-Prs-AWIc",
        type: "video"
      },
      {
        title: "Automation with Python",
        url: "https://youtu.be/1uFY60CESlM",
        type: "video"
      },
      {
        title: "Web Scraping Project",
        url: "https://youtu.be/XQgXKtPSzUI",
        type: "video"
      }
    ]
  },
  // Java Topics (Course ID: 3)
  301: {
    overview: "Java is a platform-independent, object-oriented language widely used in enterprise applications. This topic helps you install JDK, set PATH, and write your first Java program.",
    objectives: [
      "Install the Java Development Kit (JDK)",
      "Configure PATH and environment variables",
      "Write and run your first Java program",
      "Understand the compilation & execution process"
    ],
    keyPoints: [
      {
        title: "Basic Java Program",
        description: "Every Java program starts with a class and a main method.",
        example: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello World!\");\n    }\n}"
      },
      {
        title: "Compilation & Execution",
        description: "Java code is compiled to bytecode, then executed by the JVM.",
        example: "javac Main.java\njava Main"
      },
      {
        title: "Java Structure",
        description: "Java programs consist of classes, methods, and statements.",
        example: "Class → Main method → Statements"
      }
    ],
    practiceExercises: [
      {
        title: "Print Your Name",
        difficulty: "Easy",
        description: "Write a program that prints your name to the console."
      },
      {
        title: "Multiple Lines",
        difficulty: "Easy",
        description: "Modify program to print 3 different lines of text."
      },
      {
        title: "Compile and Run",
        difficulty: "Easy",
        description: "Practice compiling with javac and running with java command."
      }
    ],
    resources: [
      {
        title: "Java Setup & Installation",
        url: "https://youtu.be/t8pPdKYpowI",
        type: "video"
      },
      {
        title: "Java Basics Overview",
        url: "https://youtu.be/grEKMHGYyns",
        type: "video"
      },
      {
        title: "Your First Java Program",
        url: "https://youtu.be/A74TOX803D0",
        type: "video"
      },
      {
        title: "Java Getting Started",
        url: "https://docs.oracle.com/javase/tutorial/getStarted/",
        type: "article"
      }
    ]
  },
  302: {
    overview: "Variables store data. Java is strongly-typed, so every variable has a specific type defined when declared.",
    objectives: [
      "Declare and initialize variables",
      "Understand primitive and non-primitive data types",
      "Learn memory sizes",
      "Use type casting"
    ],
    keyPoints: [
      {
        title: "Variable Declaration",
        description: "Java has several primitive data types for different kinds of data.",
        example: "int age = 20;\ndouble salary = 50000.50;\nchar grade = 'A';\nboolean isActive = true;\nString name = \"Alice\";"
      },
      {
        title: "Type Casting",
        description: "Convert between different data types when needed.",
        example: "double x = 9.7;\nint y = (int)x;  // narrowing"
      },
      {
        title: "Primitive vs Non-Primitive",
        description: "Primitive types store values directly, non-primitive store references.",
        example: "Primitive: int, float, double, char, boolean\nNon-Primitive: String, Arrays, Classes"
      }
    ],
    practiceExercises: [
      {
        title: "Declare All Types",
        difficulty: "Easy",
        description: "Declare variables of all primitive types and print them."
      },
      {
        title: "Type Conversion",
        difficulty: "Easy",
        description: "Convert double to int and observe the result."
      },
      {
        title: "Variable Description",
        difficulty: "Medium",
        description: "Print values with descriptive text using concatenation."
      }
    ],
    resources: [
      {
        title: "Java Data Types",
        url: "https://youtu.be/xk4_1vDrzzo",
        type: "video"
      },
      {
        title: "Type Casting",
        url: "https://youtu.be/p2-lZKvtg6U",
        type: "video"
      },
      {
        title: "Java Data Types Documentation",
        url: "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html",
        type: "article"
      }
    ]
  },
  303: {
    overview: "Operators perform operations on variables. Expressions combine operators and values to produce results.",
    objectives: [
      "Use all types of operators",
      "Understand operator precedence",
      "Build boolean expressions"
    ],
    keyPoints: [
      {
        title: "Arithmetic Operators",
        description: "Basic mathematical operations in Java.",
        example: "int a = 10, b = 3;\nSystem.out.println(a + b);"
      },
      {
        title: "Relational & Logical",
        description: "Compare values and combine conditions.",
        example: "if (a > b && b != 0) { }"
      },
      {
        title: "Bitwise",
        description: "Work with individual bits of numbers.",
        example: "System.out.println(5 & 3);  // AND"
      }
    ],
    practiceExercises: [
      {
        title: "Arithmetic Operations",
        difficulty: "Easy",
        description: "Write a program using all arithmetic operators."
      },
      {
        title: "Boolean Expressions",
        difficulty: "Easy",
        description: "Use AND, OR expressions in if statements."
      },
      {
        title: "Bitwise Operations",
        difficulty: "Medium",
        description: "Try bitwise operations on integers."
      }
    ],
    resources: [
      {
        title: "Java Operators",
        url: "https://youtu.be/GOvEW5pj1H8",
        type: "video"
      },
      {
        title: "Operators in Java",
        url: "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/opsummary.html",
        type: "article"
      }
    ]
  },
  304: {
    overview: "Strings in Java are immutable objects used for text processing.",
    objectives: [
      "Create and use strings",
      "Apply string methods",
      "Extract substrings",
      "Compare strings"
    ],
    keyPoints: [
      {
        title: "String Methods",
        description: "Java strings have many built-in methods for manipulation.",
        example: "String s = \"Hello\";\ns.length();\ns.toUpperCase();"
      },
      {
        title: "Substrings",
        description: "Extract parts of strings using substring method.",
        example: "s.substring(0, 3);"
      },
      {
        title: "String Comparison",
        description: "Use equals() method to compare strings properly.",
        example: "s.equals(\"Hello\");"
      }
    ],
    practiceExercises: [
      {
        title: "String Length",
        difficulty: "Easy",
        description: "Print the length of a string."
      },
      {
        title: "String Conversion",
        difficulty: "Easy",
        description: "Convert string to uppercase and lowercase."
      },
      {
        title: "Extract Substring",
        difficulty: "Medium",
        description: "Extract and print part of a string."
      }
    ],
    resources: [
      {
        title: "Strings in Java",
        url: "https://youtu.be/Qgl81fPcLc8",
        type: "video"
      },
      {
        title: "Java String Reference",
        url: "https://docs.oracle.com/javase/8/docs/api/java/lang/String.html",
        type: "article"
      }
    ]
  },
  305: {
    overview: "User input is handled using the Scanner class. Output is printed using System.out.println.",
    objectives: [
      "Read integers, strings, doubles",
      "Use formatted output",
      "Handle input properly"
    ],
    keyPoints: [
      {
        title: "Scanner Input",
        description: "Use Scanner class to read user input.",
        example: "Scanner sc = new Scanner(System.in);\nint age = sc.nextInt();"
      },
      {
        title: "Reading Strings",
        description: "Use nextLine() to read complete lines including spaces.",
        example: "String name = sc.nextLine();"
      },
      {
        title: "Formatted Output",
        description: "Use printf for formatted output.",
        example: "System.out.printf(\"Age: %d\", age);"
      }
    ],
    practiceExercises: [
      {
        title: "Input Name and Age",
        difficulty: "Easy",
        description: "Read user's name and age, then display them."
      },
      {
        title: "Full Sentence Input",
        difficulty: "Easy",
        description: "Read a complete sentence with spaces."
      },
      {
        title: "Table Format Output",
        difficulty: "Medium",
        description: "Display data in a formatted table."
      }
    ],
    resources: [
      {
        title: "Java Input Output",
        url: "https://youtu.be/EVj2MDI5zsU",
        type: "video"
      },
      {
        title: "Scanner Class Docs",
        url: "https://docs.oracle.com/javase/7/docs/api/java/util/Scanner.html",
        type: "article"
      }
    ]
  },
  306: {
    overview: "Control flow decides how your program executes. Loops repeat actions.",
    objectives: [
      "Use decision-making statements",
      "Write different loops",
      "Combine loops and conditions"
    ],
    keyPoints: [
      {
        title: "If-Else",
        description: "Make decisions in your code based on conditions.",
        example: "if (x > 10) {\n    System.out.println(\"Greater than 10\");\n}"
      },
      {
        title: "Switch",
        description: "Handle multiple conditions efficiently.",
        example: "switch(option) {\n    case 1: \n        System.out.println(\"Option 1\");\n        break;\n}"
      },
      {
        title: "Loops",
        description: "Repeat code multiple times using for, while, do-while.",
        example: "for (int i=0; i<5; i++) {\n    System.out.println(i);\n}"
      }
    ],
    practiceExercises: [
      {
        title: "Calculator with Switch",
        difficulty: "Easy",
        description: "Create a calculator using switch statement."
      },
      {
        title: "Number Counting",
        difficulty: "Easy",
        description: "Print numbers from 1 to 100 using loops."
      },
      {
        title: "Nested Loops",
        difficulty: "Medium",
        description: "Write nested loops to create patterns."
      }
    ],
    resources: [
      {
        title: "Java Control Flow",
        url: "https://youtu.be/6iF8Xb7Z3wQ",
        type: "video"
      },
      {
        title: "Java Loops",
        url: "https://youtu.be/UmzFNgE8J90",
        type: "video"
      },
      {
        title: "Control Statements",
        url: "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flow.html",
        type: "article"
      }
    ]
  },
  307: {
    overview: "Java supports static arrays and dynamic lists using ArrayList.",
    objectives: [
      "Use arrays",
      "Work with ArrayLists",
      "Add, remove, update items"
    ],
    keyPoints: [
      {
        title: "Arrays",
        description: "Fixed-size collections of elements of the same type.",
        example: "int[] arr = {1, 2, 3};"
      },
      {
        title: "ArrayList",
        description: "Dynamic arrays that can grow and shrink.",
        example: "ArrayList<String> list = new ArrayList<>();\nlist.add(\"A\");"
      },
      {
        title: "Iteration",
        description: "Loop through arrays and lists using enhanced for loops.",
        example: "for (int x : arr) {\n    System.out.println(x);\n}"
      }
    ],
    practiceExercises: [
      {
        title: "Array Sum",
        difficulty: "Easy",
        description: "Calculate sum of array elements."
      },
      {
        title: "ArrayList Operations",
        difficulty: "Medium",
        description: "Add, remove items from ArrayList."
      },
      {
        title: "Array Search",
        difficulty: "Medium",
        description: "Search for an element in array."
      }
    ],
    resources: [
      {
        title: "Java Arrays",
        url: "https://youtu.be/t2CEgPsws3U",
        type: "video"
      },
      {
        title: "ArrayList Tutorial",
        url: "https://youtu.be/9OGmkbZ9R_M",
        type: "video"
      },
      {
        title: "Arrays Documentation",
        url: "https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html",
        type: "article"
      }
    ]
  },
  308: {
    overview: "Java provides strong exception handling to catch and manage runtime errors.",
    objectives: [
      "Recognize error types",
      "Use try-catch",
      "Handle multiple exceptions"
    ],
    keyPoints: [
      {
        title: "Try-Catch",
        description: "Handle exceptions gracefully to prevent program crashes.",
        example: "try {\n    int a = 5/0;\n} catch(Exception e) {\n    System.out.println(\"Error: \" + e.getMessage());\n}"
      },
      {
        title: "Finally Block",
        description: "Code that always executes, regardless of exceptions.",
        example: "finally {\n    System.out.println(\"Done\");\n}"
      },
      {
        title: "Throw & Custom Exceptions",
        description: "Create and throw your own exceptions.",
        example: "throw new Exception(\"Error occurred\");"
      }
    ],
    practiceExercises: [
      {
        title: "Division Error",
        difficulty: "Easy",
        description: "Handle division by zero error."
      },
      {
        title: "Custom Exception",
        difficulty: "Medium",
        description: "Create and throw custom exception."
      },
      {
        title: "Finally Block",
        difficulty: "Medium",
        description: "Use finally block in exception handling."
      }
    ],
    resources: [
      {
        title: "Exception Handling in Java",
        url: "https://youtu.be/HJlimqTO37U",
        type: "video"
      },
      {
        title: "Exceptions Overview",
        url: "https://docs.oracle.com/javase/tutorial/essential/exceptions/",
        type: "article"
      }
    ]
  },
  309: {
    overview: "Methods make code reusable. Recursion solves problems by calling itself.",
    objectives: [
      "Define and call methods",
      "Pass parameters",
      "Use recursive logic",
      "Overload methods"
    ],
    keyPoints: [
      {
        title: "Method Declaration",
        description: "Create reusable blocks of code with methods.",
        example: "int add(int a, int b) {\n    return a + b;\n}"
      },
      {
        title: "Recursion",
        description: "Methods that call themselves to solve problems.",
        example: "int fact(int n) {\n    return n == 1 ? 1 : n * fact(n-1);\n}"
      },
      {
        title: "Method Overloading",
        description: "Multiple methods with same name but different parameters.",
        example: "void print(int x) { }\nvoid print(String s) { }"
      }
    ],
    practiceExercises: [
      {
        title: "Find Maximum",
        difficulty: "Easy",
        description: "Write method to find maximum of two numbers."
      },
      {
        title: "Recursive Factorial",
        difficulty: "Medium",
        description: "Calculate factorial using recursion."
      },
      {
        title: "Method Overloading",
        difficulty: "Medium",
        description: "Overload print method for different data types."
      }
    ],
    resources: [
      {
        title: "Java Methods",
        url: "https://youtu.be/73B5Vj0XgP0",
        type: "video"
      },
      {
        title: "Recursion",
        url: "https://youtu.be/nghUeSJZ3VY",
        type: "video"
      },
      {
        title: "Methods in Java",
        url: "https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html",
        type: "article"
      }
    ]
  },
  310: {
    overview: "OOP is the backbone of Java. Learn how to build reusable, scalable code.",
    objectives: [
      "Create classes & objects",
      "Use inheritance & polymorphism",
      "Implement encapsulation",
      "Use abstract classes & interfaces"
    ],
    keyPoints: [
      {
        title: "Class & Object",
        description: "Classes are blueprints, objects are instances.",
        example: "class Car {\n    String brand;\n}\nCar c = new Car();"
      },
      {
        title: "Inheritance",
        description: "Create new classes based on existing ones.",
        example: "class A { }\nclass B extends A { }"
      },
      {
        title: "Polymorphism",
        description: "Same interface, different implementations.",
        example: "A obj = new B();"
      }
    ],
    practiceExercises: [
      {
        title: "Class with Attributes",
        difficulty: "Easy",
        description: "Create a class with attributes and methods."
      },
      {
        title: "Class Hierarchy",
        difficulty: "Medium",
        description: "Make inheritance hierarchy with parent-child classes."
      },
      {
        title: "Override Methods",
        difficulty: "Medium",
        description: "Override methods in child classes."
      }
    ],
    resources: [
      {
        title: "OOP in Java",
        url: "https://youtu.be/8cm1x4bC610",
        type: "video"
      },
      {
        title: "Java OOP Concepts",
        url: "https://docs.oracle.com/javase/tutorial/java/concepts/",
        type: "article"
      }
    ]
  },
  311: {
    overview: "Java provides classes to read and write text and binary files.",
    objectives: [
      "Read files",
      "Write files",
      "Use buffered streams",
      "Handle file exceptions"
    ],
    keyPoints: [
      {
        title: "Writing Files",
        description: "Save data to files using FileWriter.",
        example: "FileWriter fw = new FileWriter(\"data.txt\");\nfw.write(\"Hello\");\nfw.close();"
      },
      {
        title: "Reading Files",
        description: "Load data from files using BufferedReader.",
        example: "BufferedReader br = new BufferedReader(new FileReader(\"data.txt\"));"
      },
      {
        title: "IOException",
        description: "File operations must handle IOException.",
        example: "File operations must use try-catch."
      }
    ],
    practiceExercises: [
      {
        title: "Write to File",
        difficulty: "Easy",
        description: "Write text to a file."
      },
      {
        title: "Read Line by Line",
        difficulty: "Medium",
        description: "Read file line by line."
      },
      {
        title: "Word Counter",
        difficulty: "Medium",
        description: "Count words in a file."
      }
    ],
    resources: [
      {
        title: "Java File Handling",
        url: "https://youtu.be/bj3cHZS7XyE",
        type: "video"
      },
      {
        title: "File I/O Documentation",
        url: "https://docs.oracle.com/javase/tutorial/essential/io/",
        type: "article"
      }
    ]
  },
  312: {
    overview: "Collections provide dynamic data structures like lists, sets, maps, and queues.",
    objectives: [
      "Use ArrayList, HashSet, HashMap",
      "Iterate collections",
      "Apply algorithms"
    ],
    keyPoints: [
      {
        title: "ArrayList",
        description: "Dynamic arrays that can grow and shrink.",
        example: "ArrayList<Integer> list = new ArrayList<>();"
      },
      {
        title: "HashMap",
        description: "Key-value pairs for fast lookup.",
        example: "HashMap<Integer, String> map = new HashMap<>();"
      },
      {
        title: "HashSet",
        description: "Collections that don't allow duplicates.",
        example: "HashSet<String> set = new HashSet<>();"
      }
    ],
    practiceExercises: [
      {
        title: "Student List",
        difficulty: "Easy",
        description: "Store students in ArrayList."
      },
      {
        title: "Key-Value Storage",
        difficulty: "Medium",
        description: "Use HashMap for key-value storage."
      },
      {
        title: "Set Operations",
        difficulty: "Medium",
        description: "Perform set operations like union, intersection."
      }
    ],
    resources: [
      {
        title: "Java Collections",
        url: "https://youtu.be/KjYMyi0b4fY",
        type: "video"
      },
      {
        title: "Collections Framework",
        url: "https://docs.oracle.com/javase/8/docs/technotes/guides/collections/",
        type: "article"
      }
    ]
  },
  313: {
    overview: "Hands-on projects help you understand how Java works in the real world.",
    objectives: [
      "Combine OOP + loops + functions",
      "Build console-based apps",
      "Practice problem-solving"
    ],
    keyPoints: [
      {
        title: "Simple Calculator",
        description: "Build a calculator using methods and switch statements.",
        example: "Calculator with +, -, *, / operations"
      },
      {
        title: "Contact Manager System",
        description: "Manage contacts using ArrayList and classes.",
        example: "Add, view, delete, search contacts"
      },
      {
        title: "Guess-the-Number Game",
        description: "Interactive game using loops and random numbers.",
        example: "Random number guessing with hints"
      }
    ],
    practiceExercises: [
      {
        title: "Build Calculator",
        difficulty: "Easy",
        description: "Create a menu-driven calculator."
      },
      {
        title: "Contact Manager",
        difficulty: "Medium",
        description: "Store contacts using ArrayList."
      },
      {
        title: "Number Game",
        difficulty: "Medium",
        description: "Build number guessing game with scoring."
      }
    ],
    resources: [
      {
        title: "Beginner Java Projects",
        url: "https://youtu.be/7eh4d6sabA0",
        type: "video"
      }
    ]
  },
  314: {
    overview: "Larger programs that use OOP, files, and collections.",
    objectives: [
      "Work with multiple classes",
      "Implement file storage",
      "Create menu-driven applications"
    ],
    keyPoints: [
      {
        title: "Student Records Manager",
        description: "Complete CRUD application with file persistence.",
        example: "Add, view, update, delete student records"
      },
      {
        title: "Simple Banking System",
        description: "Account management with transactions.",
        example: "Create accounts, deposit, withdraw, check balance"
      },
      {
        title: "Inventory System",
        description: "Product management with file storage.",
        example: "Manage products, stock levels, sales"
      }
    ],
    practiceExercises: [
      {
        title: "Student Database",
        difficulty: "Hard",
        description: "Build a student database with file storage."
      },
      {
        title: "Banking Operations",
        difficulty: "Hard",
        description: "Implement bank operations with multiple accounts."
      },
      {
        title: "Inventory Manager",
        difficulty: "Hard",
        description: "Create file-backed inventory system."
      }
    ],
    resources: [
      {
        title: "Intermediate Java Projects",
        url: "https://youtu.be/o3d8z4e_tRQ",
        type: "video"
      },
      {
        title: "Java Project Ideas",
        url: "https://www.geeksforgeeks.org/java-projects/",
        type: "article"
      }
    ]
  },
  // Add default content for other topics
  default: {
    overview: "This topic will teach you essential programming concepts that will help you become a better developer. Understanding these fundamentals is crucial for building more complex applications.",
    objectives: [
      "Understand the core concepts",
      "Apply the knowledge in practical scenarios",
      "Practice with real-world examples",
      "Build confidence in your coding skills"
    ],
    keyPoints: [
      {
        title: "Core Concept",
        description: "This topic covers fundamental programming principles that you'll use throughout your coding journey.",
        example: "// Example code will be provided in the lesson"
      },
      {
        title: "Practical Application",
        description: "Learn how to apply these concepts in real-world programming scenarios.",
        example: "// Practical examples included"
      },
      {
        title: "Best Practices",
        description: "Discover industry-standard practices and common patterns used by professional developers.",
        example: "// Best practice examples"
      }
    ],
    practiceExercises: [
      {
        title: "Getting Started",
        difficulty: "Easy",
        description: "Begin with basic exercises to understand the fundamentals."
      },
      {
        title: "Intermediate Challenge",
        difficulty: "Medium",
        description: "Apply your knowledge to solve more complex problems."
      },
      {
        title: "Advanced Project",
        difficulty: "Hard",
        description: "Combine multiple concepts to build a complete project."
      }
    ],
    resources: [
      {
        title: "Programming Basics - Full Tutorial",
        url: "https://www.youtube.com/watch?v=zOjov-2OZ0E",
        type: "video"
      },
      {
        title: "Learn Programming for Beginners",
        url: "https://www.youtube.com/watch?v=EerdGMqH0E4",
        type: "video"
      },
      {
        title: "FreeCodeCamp - Complete Course",
        url: "https://www.freecodecamp.org/",
        type: "tutorial"
      }
    ]
  }
};

export function TopicDetailModal({ isOpen, onClose, topic, onComplete, courseId, onNavigateToTryIt }: TopicDetailModalProps) {
  // Map course IDs to programming languages
  const getLanguageFromCourse = (courseId: number): string => {
    const languageMap: Record<number, string> = {
      1: 'cpp',        // C++
      2: 'python',     // Python
      3: 'java',       // Java
      4: 'cpp',        // C (use cpp as fallback)
      5: 'javascript', // JavaScript
      6: 'cpp',        // C# (use cpp as fallback)
      7: 'javascript', // HTML/CSS (use javascript)
      8: 'javascript'  // SQL (use javascript)
    };
    return languageMap[courseId] || 'javascript';
  };

  const handlePracticeExercises = () => {
    if (courseId && onNavigateToTryIt && topic) {
      const language = getLanguageFromCourse(courseId);
      // Store topic info for back navigation
      sessionStorage.setItem('fromTopic', JSON.stringify({
        topicId: topic.id,
        topicTitle: topic.title,
        courseId
      }));
      onNavigateToTryIt(language);
    }
  };
  if (!topic) return null;

  // Map topic IDs based on course
  const getContentId = (topicId: number, courseId?: number) => {
    if (courseId === 1) { // C++ course
      return 100 + topicId; // Map 1-17 to 101-117
    } else if (courseId === 3) { // Java course
      return 300 + topicId; // Map 1-14 to 301-314
    }
    return topicId; // Python and other courses use direct mapping
  };

  const contentId = getContentId(topic.id, courseId);
  const content = topicContent[contentId] || topicContent.default;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Hard':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 border-purple-500/20 text-white shadow-2xl">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <div>
                  <DialogTitle className="text-3xl text-white mb-1">{topic.title}</DialogTitle>
                  <DialogDescription className="text-white/70">
                    Comprehensive learning guide with examples and exercises
                  </DialogDescription>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <Badge variant="outline" className="border-purple-500/30 bg-purple-500/10 text-purple-300">
                  <Clock className="h-3 w-3 mr-1" />
                  {topic.duration}
                </Badge>
                {topic.completed && (
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Completed
                  </Badge>
                )}
                <Badge variant="outline" className="border-blue-500/30 bg-blue-500/10 text-blue-300">
                  <Target className="h-3 w-3 mr-1" />
                  {content.objectives.length} Learning Objectives
                </Badge>
                <Badge variant="outline" className="border-yellow-500/30 bg-yellow-500/10 text-yellow-300">
                  <Lightbulb className="h-3 w-3 mr-1" />
                  {content.keyPoints.length} Key Concepts
                </Badge>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white/70 hover:text-white hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-160px)] pr-4">
          <div className="space-y-6 pb-6">
            {/* Overview */}
            <Card className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-purple-500/20 hover:border-purple-500/40 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-purple-500/20">
                    <BookOpen className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-lg text-white font-semibold">📚 What You'll Learn</h3>
                    <p className="text-white/60 text-sm">Topic Overview</p>
                  </div>
                </div>
                <p className="text-white/80 leading-relaxed text-base">{content.overview}</p>
              </CardContent>
            </Card>

            {/* Learning Objectives */}
            <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/20 hover:border-blue-500/40 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-blue-500/20">
                    <Target className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg text-white font-semibold">🎯 Learning Objectives</h3>
                    <p className="text-white/60 text-sm">What you'll master in this topic</p>
                  </div>
                </div>
                <div className="grid gap-3">
                  {content.objectives.map((objective, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all border border-white/10">
                      <div className="flex-shrink-0 mt-0.5">
                        <div className="h-6 w-6 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30">
                          <CheckCircle className="h-4 w-4 text-green-400" />
                        </div>
                      </div>
                      <span className="text-white/80 leading-relaxed">{objective}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Key Points */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-yellow-500/20">
                  <Lightbulb className="h-5 w-5 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-lg text-white font-semibold">💡 Key Concepts</h3>
                  <p className="text-white/60 text-sm">Core ideas you need to understand</p>
                </div>
              </div>
              {content.keyPoints.map((point, index) => (
                <Card key={index} className="bg-gradient-to-br from-white/5 to-white/10 border-white/10 hover:border-yellow-500/30 transition-all overflow-hidden">
                  <CardContent className="p-0">
                    <div className="p-5">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="flex-shrink-0">
                          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-white font-bold">
                            {index + 1}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-white font-semibold text-base mb-2">{point.title}</h4>
                          <p className="text-white/70 leading-relaxed">{point.description}</p>
                        </div>
                      </div>
                      {point.example && (
                        <div className="mt-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Code className="h-4 w-4 text-purple-400" />
                            <span className="text-sm text-purple-300 font-medium">Code Example:</span>
                          </div>
                          <div className="bg-slate-950/70 rounded-lg p-4 border border-purple-500/30 relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-r from-purple-500/10 to-blue-500/10 flex items-center px-3 gap-2">
                              <div className="h-2 w-2 rounded-full bg-red-400/50"></div>
                              <div className="h-2 w-2 rounded-full bg-yellow-400/50"></div>
                              <div className="h-2 w-2 rounded-full bg-green-400/50"></div>
                            </div>
                            <pre className="text-purple-300 font-mono text-sm whitespace-pre-wrap mt-6 leading-relaxed">
{point.example}
                            </pre>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Practice Exercises */}
            <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20 hover:border-purple-500/40 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-purple-500/20">
                    <Code className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-lg text-white font-semibold">🚀 Practice Exercises</h3>
                    <p className="text-white/60 text-sm">Apply what you've learned with hands-on coding</p>
                  </div>
                </div>
                <div className="grid gap-3">
                  {content.practiceExercises.map((exercise, index) => (
                    <div key={index} className="bg-gradient-to-r from-white/5 to-white/10 rounded-lg p-4 border border-white/10 hover:border-purple-500/30 transition-all group">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="flex-shrink-0">
                            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                              {index + 1}
                            </div>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-white font-medium mb-1">{exercise.title}</h4>
                            <p className="text-white/70 text-sm leading-relaxed">{exercise.description}</p>
                          </div>
                        </div>
                        <Badge className={`${getDifficultyColor(exercise.difficulty)} flex-shrink-0`}>
                          {exercise.difficulty}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10">
                        <div className="text-purple-400/70 text-xs flex items-center gap-1">
                          <Code className="h-3 w-3" />
                          <span>Practice this in the Code Editor</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Resources */}
            <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/20 hover:border-cyan-500/40 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-cyan-500/20">
                    <BookOpen className="h-5 w-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-lg text-white font-semibold">📖 Additional Resources</h3>
                    <p className="text-white/60 text-sm">Further reading and practice materials</p>
                  </div>
                </div>
                <div className="grid gap-3">
                  {content.resources.map((resource, index) => {
                    const getIcon = () => {
                      if (resource.type === 'video') {
                        return <Video className="h-4 w-4 text-red-400" />;
                      } else if (resource.type === 'article') {
                        return <FileText className="h-4 w-4 text-blue-400" />;
                      } else {
                        return <BookOpen className="h-4 w-4 text-cyan-400" />;
                      }
                    };

                    const getBgColor = () => {
                      if (resource.type === 'video') {
                        return 'bg-red-500/20 group-hover:bg-red-500/30';
                      } else if (resource.type === 'article') {
                        return 'bg-blue-500/20 group-hover:bg-blue-500/30';
                      } else {
                        return 'bg-cyan-500/20 group-hover:bg-cyan-500/30';
                      }
                    };

                    const getBorderColor = () => {
                      if (resource.type === 'video') {
                        return 'hover:border-red-500/30';
                      } else if (resource.type === 'article') {
                        return 'hover:border-blue-500/30';
                      } else {
                        return 'hover:border-cyan-500/30';
                      }
                    };

                    return (
                      <a 
                        key={index}
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-all border border-white/10 ${getBorderColor()} cursor-pointer group`}
                      >
                        <div className={`h-10 w-10 rounded-lg ${getBgColor()} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                          {getIcon()}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-white/90 group-hover:text-white font-medium transition-colors">
                            {resource.title}
                          </div>
                          <div className="text-xs text-white/50 mt-0.5 flex items-center gap-1">
                            {resource.type === 'video' && <span className="text-red-400">🎥 Video Tutorial</span>}
                            {resource.type === 'article' && <span className="text-blue-400">📄 Article</span>}
                            {resource.type === 'tutorial' && <span className="text-cyan-400">📚 Interactive Tutorial</span>}
                          </div>
                        </div>
                        <div className="opacity-70 group-hover:opacity-100 transition-opacity">
                          <ExternalLink className="h-4 w-4 text-white/60" />
                        </div>
                      </a>
                    );
                  })}
                </div>
                <div className="mt-4 p-3 rounded-lg bg-cyan-500/5 border border-cyan-500/20">
                  <p className="text-cyan-300/70 text-xs flex items-center gap-2">
                    <Info className="h-3 w-3" />
                    <span>Click any resource to watch videos or read articles • Opens in new tab</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button 
                className="flex-1 py-6 text-base shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all"
                onClick={() => {
                  if (!topic.completed && onComplete) {
                    onComplete(topic.id, topic.title);
                    onClose();
                  }
                }}
                disabled={topic.completed}
              >
                {topic.completed ? '✓ Topic Completed' : '🚀 Complete Topic'}
              </Button>
              <Button 
                variant="outline" 
                className="flex-1 border-white/20 py-6 text-base hover:bg-white/10"
                onClick={handlePracticeExercises}
              >
                Practice Exercises
              </Button>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
