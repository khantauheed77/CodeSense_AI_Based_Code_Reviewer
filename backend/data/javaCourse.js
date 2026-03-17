const javaCourse = {
  title: "Java Full Course",
  description: "Complete Java programming course from beginner to advanced level",
  level: "Beginner to Advanced",
  thumbnail: "https://via.placeholder.com/300x200?text=Java+Course",
  lessons: [
    {
      title: "Getting Started with Java",
      content: `Set up Java, configure environment, write your first program.

**Duration:** 2 hours | **Difficulty:** Beginner

**What You'll Learn:**
Java is a platform-independent, object-oriented language widely used in enterprise applications. This topic helps you install JDK, set PATH, and write your first Java program.

**Learning Objectives:**
- Install the Java Development Kit (JDK)
- Configure PATH and environment variables
- Write and run your first Java program
- Understand the compilation & execution process

**Key Concepts:**

1. Basic Java Program:
\`\`\`java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World!");
    }
}
\`\`\`

2. Compilation & Execution:
\`\`\`bash
javac Main.java
java Main
\`\`\`

**Practice Exercises:**
- Print your name
- Modify program to print 3 lines
- Compile using javac and run`,
      videoUrl: "https://youtu.be/t8pPdKYpowI"
    },
    {
      title: "Variables and Data Types",
      content: `int, float, double, char, boolean, String.

**Duration:** 3 hours | **Difficulty:** Beginner

**Topic Overview:**
Variables store data. Java is strongly-typed, so every variable has a specific type defined when declared.

**Learning Objectives:**
- Declare and initialize variables
- Understand primitive and non-primitive data types
- Learn memory sizes
- Use type casting

**Key Concepts:**

1. Variable Declaration:
\`\`\`java
int age = 20;
double salary = 50000.50;
char grade = 'A';
boolean isActive = true;
String name = "Alice";
\`\`\`

2. Type Casting:
\`\`\`java
double x = 9.7;
int y = (int)x;  // narrowing
\`\`\`

**Practice Exercises:**
- Declare all primitive types
- Convert double → int
- Print values with descriptions`,
      videoUrl: "https://youtu.be/xk4_1vDrzzo"
    },
    {
      title: "Operators and Expressions",
      content: `Arithmetic, relational, logical, and bitwise operators.

**Duration:** 2.5 hours | **Difficulty:** Beginner

**Topic Overview:**
Operators perform operations on variables. Expressions combine operators and values to produce results.

**Learning Objectives:**
- Use all types of operators
- Understand operator precedence
- Build boolean expressions

**Key Concepts:**

1. Arithmetic Operators:
\`\`\`java
int a = 10, b = 3;
System.out.println(a + b);
\`\`\`

2. Relational & Logical:
\`\`\`java
if (a > b && b != 0) { }
\`\`\`

3. Bitwise:
\`\`\`java
System.out.println(5 & 3);  // AND
\`\`\`

**Practice Exercises:**
- Write arithmetic operations
- Use AND, OR expressions
- Try bitwise operations`,
      videoUrl: "https://youtu.be/GOvEW5pj1H8"
    },
    {
      title: "Strings and Text Processing",
      content: `String class, string methods, manipulation.

**Duration:** 4 hours | **Difficulty:** Beginner

**Topic Overview:**
Strings in Java are immutable objects used for text processing.

**Learning Objectives:**
- Create and use strings
- Apply string methods
- Extract substrings
- Compare strings

**Key Concepts:**

1. String Methods:
\`\`\`java
String s = "Hello";
s.length();
s.toUpperCase();
\`\`\`

2. Substrings:
\`\`\`java
s.substring(0, 3);
\`\`\`

3. String Comparison:
\`\`\`java
s.equals("Hello");
\`\`\`

**Practice Exercises:**
- Print string length
- Convert string to uppercase
- Extract part of string`,
      videoUrl: "https://youtu.be/Qgl81fPcLc8"
    },
    {
      title: "User Input and Output",
      content: `Scanner, System.out, formatted output.

**Duration:** 2 hours | **Difficulty:** Beginner

**Topic Overview:**
User input is handled using the Scanner class. Output is printed using System.out.println.

**Learning Objectives:**
- Read integers, strings, doubles
- Use formatted output
- Handle input properly

**Key Concepts:**

1. Scanner Input:
\`\`\`java
Scanner sc = new Scanner(System.in);
int age = sc.nextInt();
\`\`\`

2. Reading Strings:
\`\`\`java
String name = sc.nextLine();
\`\`\`

3. Output:
\`\`\`java
System.out.printf("Age: %d", age);
\`\`\`

**Practice Exercises:**
- Input name, age
- Read full sentence
- Output in table format`,
      videoUrl: "https://youtu.be/EVj2MDI5zsU"
    },
    {
      title: "Control Flow and Loops",
      content: `if-else, switch, for, while, do-while.

**Duration:** 5 hours | **Difficulty:** Beginner

**Topic Overview:**
Control flow decides how your program executes. Loops repeat actions.

**Learning Objectives:**
- Use decision-making statements
- Write different loops
- Combine loops and conditions

**Key Concepts:**

1. If-Else:
\`\`\`java
if (x > 10) { }
\`\`\`

2. Switch:
\`\`\`java
switch(option) {
    case 1: break;
}
\`\`\`

3. Loops:
\`\`\`java
for (int i=0; i<5; i++) { }
\`\`\`

**Practice Exercises:**
- Create a calculator using switch
- Print numbers 1–100
- Write nested loops`,
      videoUrl: "https://youtu.be/6iF8Xb7Z3wQ"
    },
    {
      title: "Arrays and Lists (Advanced)",
      content: `Arrays, ArrayList, iteration, operations.

**Duration:** 6 hours | **Difficulty:** Intermediate

**Topic Overview:**
Java supports static arrays and dynamic lists using ArrayList.

**Learning Objectives:**
- Use arrays
- Work with ArrayLists
- Add, remove, update items

**Key Concepts:**

1. Arrays:
\`\`\`java
int[] arr = {1, 2, 3};
\`\`\`

2. ArrayList:
\`\`\`java
ArrayList<String> list = new ArrayList<>();
list.add("A");
\`\`\`

3. Iteration:
\`\`\`java
for (int x : arr) { }
\`\`\`

**Practice Exercises:**
- Sum of array elements
- Add/remove items from list
- Search in array`,
      videoUrl: "https://youtu.be/t2CEgPsws3U"
    },
    {
      title: "Debugging & Error Handling",
      content: `Try-catch, exceptions, error types.

**Duration:** 3 hours | **Difficulty:** Intermediate

**Topic Overview:**
Java provides strong exception handling to catch and manage runtime errors.

**Learning Objectives:**
- Recognize error types
- Use try-catch
- Handle multiple exceptions

**Key Concepts:**

1. Try-Catch:
\`\`\`java
try { int a = 5/0; }
catch(Exception e) { }
\`\`\`

2. Finally Block:
\`\`\`java
finally { System.out.println("Done"); }
\`\`\`

3. Throw & Custom Exceptions:
\`\`\`java
throw new Exception("Error occurred");
\`\`\`

**Practice Exercises:**
- Handle division error
- Create custom exception
- Use finally block`,
      videoUrl: "https://youtu.be/HJlimqTO37U"
    },
    {
      title: "Functions and Recursion",
      content: `Methods, parameters, return types, recursion, overloading.

**Duration:** 4 hours | **Difficulty:** Beginner

**Topic Overview:**
Methods make code reusable. Recursion solves problems by calling itself.

**Learning Objectives:**
- Define and call methods
- Pass parameters
- Use recursive logic
- Overload methods

**Key Concepts:**

1. Method Declaration:
\`\`\`java
int add(int a, int b) { return a+b; }
\`\`\`

2. Recursion:
\`\`\`java
int fact(int n) {
    return n == 1 ? 1 : n * fact(n-1);
}
\`\`\`

3. Overloading:
\`\`\`java
void print(int x) { }
void print(String s) { }
\`\`\`

**Practice Exercises:**
- Write method to find max
- Recursive factorial
- Overload print method`,
      videoUrl: "https://youtu.be/73B5Vj0XgP0"
    },
    {
      title: "OOP in Java (Core)",
      content: `Classes, objects, inheritance, polymorphism.

**Duration:** 8 hours | **Difficulty:** Intermediate

**Topic Overview:**
OOP is the backbone of Java. Learn how to build reusable, scalable code.

**Learning Objectives:**
- Create classes & objects
- Use inheritance & polymorphism
- Implement encapsulation
- Use abstract classes & interfaces

**Key Concepts:**

1. Class & Object:
\`\`\`java
class Car { }
Car c = new Car();
\`\`\`

2. Inheritance:
\`\`\`java
class A { }
class B extends A { }
\`\`\`

3. Polymorphism:
\`\`\`java
A obj = new B();
\`\`\`

**Practice Exercises:**
- Create a class with attributes
- Make class hierarchy
- Override methods`,
      videoUrl: "https://youtu.be/8cm1x4bC610"
    },
    {
      title: "File I/O and Streams",
      content: `FileReader, FileWriter, BufferedReader, input streams.

**Duration:** 3 hours | **Difficulty:** Intermediate

**Topic Overview:**
Java provides classes to read and write text and binary files.

**Learning Objectives:**
- Read files
- Write files
- Use buffered streams
- Handle file exceptions

**Key Concepts:**

1. Writing Files:
\`\`\`java
FileWriter fw = new FileWriter("data.txt");
fw.write("Hello");
fw.close();
\`\`\`

2. Reading Files:
\`\`\`java
BufferedReader br = new BufferedReader(new FileReader("data.txt"));
\`\`\`

**Practice Exercises:**
- Write text to file
- Read file line-by-line
- Count words in file`,
      videoUrl: "https://youtu.be/bj3cHZS7XyE"
    },
    {
      title: "Java Collections Framework",
      content: `Lists, Sets, Maps, HashMap, LinkedList.

**Duration:** 6 hours | **Difficulty:** Advanced

**Topic Overview:**
Collections provide dynamic data structures like lists, sets, maps, and queues.

**Learning Objectives:**
- Use ArrayList, HashSet, HashMap
- Iterate collections
- Apply algorithms

**Key Concepts:**

1. ArrayList:
\`\`\`java
ArrayList<Integer> list = new ArrayList<>();
\`\`\`

2. HashMap:
\`\`\`java
HashMap<Integer, String> map = new HashMap<>();
\`\`\`

3. HashSet:
\`\`\`java
HashSet<String> set = new HashSet<>();
\`\`\`

**Practice Exercises:**
- Store students in list
- Use HashMap for key-value storage
- Set operations`,
      videoUrl: "https://youtu.be/KjYMyi0b4fY"
    },
    {
      title: "Beginner Projects",
      content: `Build calculator, contact manager, simple games.

**Duration:** 8 hours | **Difficulty:** Beginner

**Topic Overview:**
Hands-on projects help you understand how Java works in the real world.

**Learning Objectives:**
- Combine OOP + loops + functions
- Build console-based apps
- Practice problem-solving

**Project Ideas:**
- Simple calculator
- Contact manager system
- Guess-the-number game

**Practice Tasks:**
- Build a calculator
- Store contacts using ArrayList
- Build number guessing game`,
      videoUrl: "https://youtu.be/7eh4d6sabA0"
    },
    {
      title: "Intermediate Projects",
      content: `Student DB, banking system, file-based apps.

**Duration:** 12 hours | **Difficulty:** Intermediate

**Topic Overview:**
Larger programs that use OOP, files, and collections.

**Learning Objectives:**
- Work with multiple classes
- Implement file storage
- Create menu-driven applications

**Project Ideas:**
- Student records manager
- Simple banking system
- Inventory system

**Practice Tasks:**
- Build a student DB
- Implement bank operations
- Create file-backed inventory`,
      videoUrl: "https://youtu.be/o3d8z4e_tRQ"
    }
  ]
};

module.exports = javaCourse;