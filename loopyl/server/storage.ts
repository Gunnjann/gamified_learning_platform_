import session from "express-session";
import createMemoryStore from "memorystore";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import type {
  User, InsertUser,
  LearningPath, Lesson, UserProgress,
  CodingChallenge, Achievement, UserAchievement,
  MiniGame, DailyGoal, LeaderboardEntry,
} from "../shared/schema";

const MemoryStore = createMemoryStore(session);
const scryptAsync = promisify(scrypt);

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

export async function comparePasswords(supplied: string, stored: string) {
  const [hashed, salt] = stored.split(".");
  const hashedBuf = Buffer.from(hashed, "hex");
  const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
  return timingSafeEqual(hashedBuf, suppliedBuf);
}

// ─── Rich Seed Data ──────────────────────────────────────────────────────────

const LEARNING_PATHS: LearningPath[] = [
  {
    id: 1,
    title: "C Programming Fundamentals",
    description: "Master the foundation of system programming. Learn variables, control flow, functions, and memory management.",
    category: "C",
    difficulty: "Beginner",
    totalLessons: 12,
    iconColor: "#3B82F6",
    icon: "🔵",
    tags: ["Variables", "Loops", "Functions", "Pointers"],
  },
  {
    id: 2,
    title: "C++ Object-Oriented Programming",
    description: "Harness the power of OOP. Classes, inheritance, polymorphism, and STL in depth.",
    category: "C++",
    difficulty: "Intermediate",
    totalLessons: 10,
    iconColor: "#8B5CF6",
    icon: "🟣",
    tags: ["Classes", "OOP", "STL", "Templates"],
  },
  {
    id: 3,
    title: "Advanced C Memory Management",
    description: "Dive deep into pointers, dynamic allocation, memory leaks, and debugging techniques.",
    category: "C",
    difficulty: "Advanced",
    totalLessons: 8,
    iconColor: "#EF4444",
    icon: "🔴",
    tags: ["Pointers", "malloc", "Valgrind", "Debugging"],
  },
  {
    id: 4,
    title: "C++ Modern Features (C++17/20)",
    description: "Explore lambdas, smart pointers, ranges, coroutines, and concurrency in modern C++.",
    category: "C++",
    difficulty: "Advanced",
    totalLessons: 10,
    iconColor: "#10B981",
    icon: "🟢",
    tags: ["Lambdas", "Smart Pointers", "Ranges", "Coroutines"],
  },
];

const LESSONS: Lesson[] = [
  // Path 1 - C Fundamentals
  { id: 1, pathId: 1, title: "Hello, World!", description: "Your very first C program", content: `# Hello, World!\n\nEvery programmer's journey begins with this classic program. In C, we use \`printf\` to output text to the screen.\n\n\`\`\`c\n#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}\n\`\`\`\n\n## Key Concepts\n- \`#include <stdio.h>\` — imports the standard input/output library\n- \`int main()\` — the entry point of every C program\n- \`printf()\` — prints text to the console\n- \`return 0\` — signals the program completed successfully\n\n## Try it!\nModify the program to print your name.`, order: 1, xpReward: 15, type: "concept" },
  { id: 2, pathId: 1, title: "Variables & Data Types", description: "Store and manipulate data", content: `# Variables & Data Types\n\nVariables are containers that store data. C has several built-in data types.\n\n## Basic Types\n\n| Type | Size | Example |\n|------|------|--------|\n| \`int\` | 4 bytes | \`int age = 25;\` |\n| \`float\` | 4 bytes | \`float pi = 3.14;\` |\n| \`double\` | 8 bytes | \`double e = 2.718;\` |\n| \`char\` | 1 byte | \`char grade = 'A';\` |\n\n\`\`\`c\n#include <stdio.h>\n\nint main() {\n    int age = 20;\n    float height = 5.9;\n    char initial = 'J';\n    \n    printf("Age: %d\\n", age);\n    printf("Height: %.1f\\n", height);\n    printf("Initial: %c\\n", initial);\n    return 0;\n}\n\`\`\``, order: 2, xpReward: 15, type: "concept" },
  { id: 3, pathId: 1, title: "Operators", description: "Arithmetic, comparison, and logical operators", content: `# Operators in C\n\nOperators let you perform operations on variables and values.\n\n## Arithmetic Operators\n\`\`\`c\nint a = 10, b = 3;\nprintf("%d\\n", a + b); // 13\nprintf("%d\\n", a - b); // 7\nprintf("%d\\n", a * b); // 30\nprintf("%d\\n", a / b); // 3 (integer division!)\nprintf("%d\\n", a % b); // 1 (remainder)\n\`\`\`\n\n## Comparison Operators\nReturn 1 (true) or 0 (false):\n- \`==\` equal to\n- \`!=\` not equal to\n- \`>\`, \`<\`, \`>=\`, \`<=\``, order: 3, xpReward: 15, type: "concept" },
  { id: 4, pathId: 1, title: "Control Flow: if/else", description: "Make decisions in your code", content: `# Control Flow: if/else\n\nControl flow lets your program make decisions based on conditions.\n\n\`\`\`c\n#include <stdio.h>\n\nint main() {\n    int score = 85;\n    \n    if (score >= 90) {\n        printf("Grade: A\\n");\n    } else if (score >= 80) {\n        printf("Grade: B\\n");\n    } else if (score >= 70) {\n        printf("Grade: C\\n");\n    } else {\n        printf("Grade: F\\n");\n    }\n    \n    return 0;\n}\n\`\`\`\n\n**Output:** \`Grade: B\``, order: 4, xpReward: 20, type: "concept" },
  { id: 5, pathId: 1, title: "Loops: for & while", description: "Repeat actions efficiently", content: `# Loops in C\n\nLoops let you repeat code without writing it multiple times.\n\n## For Loop\n\`\`\`c\nfor (int i = 1; i <= 5; i++) {\n    printf("%d ", i);\n}\n// Output: 1 2 3 4 5\n\`\`\`\n\n## While Loop\n\`\`\`c\nint i = 1;\nwhile (i <= 5) {\n    printf("%d ", i);\n    i++;\n}\n\`\`\`\n\n## Do-While Loop\nAlways executes at least once:\n\`\`\`c\ndo {\n    printf("runs at least once!\\n");\n} while (false);\n\`\`\``, order: 5, xpReward: 20, type: "practice" },
  { id: 6, pathId: 1, title: "Functions", description: "Organize code into reusable blocks", content: `# Functions in C\n\nFunctions are reusable blocks of code that perform specific tasks.\n\n\`\`\`c\n// Function declaration (prototype)\nint add(int a, int b);\n\n// Function definition\nint add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    int result = add(5, 3);\n    printf("5 + 3 = %d\\n", result); // 8\n    return 0;\n}\n\`\`\`\n\n## Key Points\n- Functions must be declared before use\n- \`void\` means the function returns nothing\n- Parameters are passed by value (copied)`, order: 6, xpReward: 25, type: "concept" },
  { id: 7, pathId: 1, title: "Arrays", description: "Store collections of data", content: `# Arrays in C\n\nArrays store multiple values of the same type in contiguous memory.\n\n\`\`\`c\n// Declare and initialize\nint numbers[5] = {10, 20, 30, 40, 50};\n\n// Access elements (0-indexed)\nprintf("%d\\n", numbers[0]); // 10\nprintf("%d\\n", numbers[4]); // 50\n\n// Loop through array\nfor (int i = 0; i < 5; i++) {\n    printf("%d ", numbers[i]);\n}\n\`\`\`\n\n⚠️ **Warning:** C doesn't check array bounds! Accessing out-of-bounds causes undefined behavior.`, order: 7, xpReward: 25, type: "concept" },
  { id: 8, pathId: 1, title: "Strings in C", description: "Working with text", content: `# Strings in C\n\nStrings in C are arrays of characters ending with a null terminator \`'\\0'\`.\n\n\`\`\`c\n#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char name[] = "Alice";\n    char greeting[50];\n    \n    printf("Length: %zu\\n", strlen(name)); // 5\n    \n    // Concatenate strings\n    strcpy(greeting, "Hello, ");\n    strcat(greeting, name);\n    printf("%s\\n", greeting); // Hello, Alice\n    \n    return 0;\n}\n\`\`\``, order: 8, xpReward: 25, type: "concept" },
  { id: 9, pathId: 1, title: "Pointers — The Core of C", description: "Understand memory addresses", content: `# Pointers\n\nPointers store memory addresses. They're one of C's most powerful (and tricky) features.\n\n\`\`\`c\nint x = 42;\nint *ptr = &x; // ptr holds the address of x\n\nprintf("Value: %d\\n", x);        // 42\nprintf("Address: %p\\n", ptr);    // memory address\nprintf("Via pointer: %d\\n", *ptr); // 42 (dereference)\n\n// Modify via pointer\n*ptr = 100;\nprintf("New value: %d\\n", x); // 100\n\`\`\`\n\n## Pointer Arithmetic\n\`\`\`c\nint arr[] = {10, 20, 30};\nint *p = arr;\nprintf("%d\\n", *(p + 1)); // 20\n\`\`\``, order: 9, xpReward: 35, type: "concept" },
  { id: 10, pathId: 1, title: "Dynamic Memory", description: "malloc, calloc, free", content: `# Dynamic Memory Allocation\n\nAllocate memory at runtime using the heap.\n\n\`\`\`c\n#include <stdlib.h>\n\n// Allocate memory for 5 integers\nint *arr = (int*)malloc(5 * sizeof(int));\n\nif (arr == NULL) {\n    printf("Memory allocation failed!\\n");\n    return 1;\n}\n\n// Use the memory\nfor (int i = 0; i < 5; i++) {\n    arr[i] = i * 10;\n}\n\n// Always free when done!\nfree(arr);\n\`\`\`\n\n⚠️ **Never forget to \`free()\`!** Memory leaks cause programs to consume more and more RAM.`, order: 10, xpReward: 35, type: "practice" },
  { id: 11, pathId: 1, title: "Structs", description: "Create custom data types", content: `# Structures in C\n\nStructs let you group related data together.\n\n\`\`\`c\n// Define a struct\nstruct Student {\n    char name[50];\n    int age;\n    float gpa;\n};\n\nint main() {\n    struct Student s1;\n    strcpy(s1.name, "Alice");\n    s1.age = 20;\n    s1.gpa = 3.8;\n    \n    printf("Name: %s, GPA: %.1f\\n", s1.name, s1.gpa);\n    \n    // Typedef for convenience\n    typedef struct Student Student;\n    return 0;\n}\n\`\`\``, order: 11, xpReward: 30, type: "concept" },
  { id: 12, pathId: 1, title: "File I/O", description: "Read and write files", content: `# File I/O in C\n\nC can read and write files using FILE pointers.\n\n\`\`\`c\n#include <stdio.h>\n\nint main() {\n    // Write to a file\n    FILE *fp = fopen("output.txt", "w");\n    if (fp == NULL) {\n        printf("Error opening file!\\n");\n        return 1;\n    }\n    fprintf(fp, "Hello, File!\\n");\n    fclose(fp);\n    \n    // Read from a file\n    fp = fopen("output.txt", "r");\n    char line[100];\n    fgets(line, sizeof(line), fp);\n    printf("Read: %s", line);\n    fclose(fp);\n    \n    return 0;\n}\n\`\`\``, order: 12, xpReward: 30, type: "practice" },

  // Path 2 - C++ OOP
  { id: 13, pathId: 2, title: "From C to C++", description: "Key differences and improvements", content: `# From C to C++\n\nC++ is a superset of C with added features:\n- **Object-Oriented Programming** (classes, objects)\n- **References** (safer than pointers in many cases)\n- **cin/cout** for I/O\n- **Standard Template Library (STL)**\n\n\`\`\`cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    string name;\n    cout << "Enter your name: ";\n    cin >> name;\n    cout << "Hello, " << name << "!" << endl;\n    return 0;\n}\n\`\`\``, order: 1, xpReward: 15, type: "concept" },
  { id: 14, pathId: 2, title: "Classes & Objects", description: "The foundation of OOP", content: `# Classes & Objects\n\nA class is a blueprint; an object is an instance of that class.\n\n\`\`\`cpp\nclass Car {\nprivate:\n    string brand;\n    int year;\n    \npublic:\n    // Constructor\n    Car(string b, int y) : brand(b), year(y) {}\n    \n    // Method\n    void display() {\n        cout << year << " " << brand << endl;\n    }\n    \n    // Getter\n    string getBrand() { return brand; }\n};\n\nint main() {\n    Car myCar("Tesla", 2024);\n    myCar.display(); // 2024 Tesla\n}\n\`\`\``, order: 2, xpReward: 25, type: "concept" },
  { id: 15, pathId: 2, title: "Encapsulation", description: "Hide data, expose interface", content: `# Encapsulation\n\nEncapsulation bundles data and methods, restricting direct access with access specifiers.\n\n- \`private\`: accessible only within the class\n- \`protected\`: accessible in class and derived classes\n- \`public\`: accessible from anywhere\n\n\`\`\`cpp\nclass BankAccount {\nprivate:\n    double balance; // hidden!\n    \npublic:\n    BankAccount(double initial) : balance(initial) {}\n    \n    void deposit(double amount) {\n        if (amount > 0) balance += amount;\n    }\n    \n    bool withdraw(double amount) {\n        if (amount > balance) return false;\n        balance -= amount;\n        return true;\n    }\n    \n    double getBalance() { return balance; }\n};\n\`\`\``, order: 3, xpReward: 25, type: "concept" },
  { id: 16, pathId: 2, title: "Inheritance", description: "Extend and reuse code", content: `# Inheritance\n\nInheritance lets a class derive properties from another class.\n\n\`\`\`cpp\n// Base class\nclass Animal {\npublic:\n    string name;\n    Animal(string n) : name(n) {}\n    void breathe() { cout << name << " breathes\\n"; }\n};\n\n// Derived class\nclass Dog : public Animal {\npublic:\n    Dog(string n) : Animal(n) {}\n    void bark() { cout << name << " says: Woof!\\n"; }\n};\n\nint main() {\n    Dog d("Buddy");\n    d.breathe(); // inherited\n    d.bark();    // own method\n}\n\`\`\``, order: 4, xpReward: 30, type: "concept" },
  { id: 17, pathId: 2, title: "Polymorphism", description: "One interface, many implementations", content: `# Polymorphism\n\nPolymorphism allows objects of different types to be treated as a common base type.\n\n\`\`\`cpp\nclass Shape {\npublic:\n    virtual double area() = 0; // pure virtual\n    virtual string name() = 0;\n};\n\nclass Circle : public Shape {\n    double r;\npublic:\n    Circle(double r) : r(r) {}\n    double area() override { return 3.14159 * r * r; }\n    string name() override { return "Circle"; }\n};\n\nclass Rectangle : public Shape {\n    double w, h;\npublic:\n    Rectangle(double w, double h) : w(w), h(h) {}\n    double area() override { return w * h; }\n    string name() override { return "Rectangle"; }\n};\n\nvoid printArea(Shape* s) {\n    cout << s->name() << " area: " << s->area() << endl;\n}\n\`\`\``, order: 5, xpReward: 35, type: "concept" },
];

const CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 1,
    title: "FizzBuzz Classic",
    description: "Print numbers 1–20. For multiples of 3 print 'Fizz', multiples of 5 print 'Buzz', multiples of both print 'FizzBuzz'.",
    difficulty: "Easy",
    starterCode: `#include <stdio.h>

int main() {
    // TODO: implement FizzBuzz from 1 to 20
    for (int i = 1; i <= 20; i++) {
        // your code here
    }
    return 0;
}`,
    expectedOutput: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n16\n17\nFizz\n19\nBuzz",
    hint: "Use the modulo operator % to check divisibility. Check for 15 (both) first!",
    category: "C",
    xpReward: 25,
    tags: ["loops", "conditions", "modulo"],
  },
  {
    id: 2,
    title: "Reverse a String",
    description: "Write a function that reverses a C string in place.",
    difficulty: "Easy",
    starterCode: `#include <stdio.h>
#include <string.h>

void reverse(char *str) {
    // TODO: reverse the string in place
    // Hint: use two pointers — one at start, one at end
}

int main() {
    char word[] = "Hello";
    reverse(word);
    printf("%s\\n", word); // should print: olleH
    return 0;
}`,
    expectedOutput: "olleH",
    hint: "Use two pointers: one at index 0, one at strlen-1. Swap characters and move toward the center.",
    category: "C",
    xpReward: 25,
    tags: ["strings", "pointers", "two-pointer"],
  },
  {
    id: 3,
    title: "Fibonacci Sequence",
    description: "Print the first 10 Fibonacci numbers using a loop.",
    difficulty: "Easy",
    starterCode: `#include <stdio.h>

int main() {
    int a = 0, b = 1;
    // TODO: print 10 Fibonacci numbers
    // 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
    
    return 0;
}`,
    expectedOutput: "0 1 1 2 3 5 8 13 21 34",
    hint: "At each step: next = a + b, then shift: a = b, b = next.",
    category: "C",
    xpReward: 30,
    tags: ["loops", "math", "sequence"],
  },
  {
    id: 4,
    title: "Find Maximum in Array",
    description: "Write a function that finds and returns the maximum element in an integer array.",
    difficulty: "Easy",
    starterCode: `#include <stdio.h>

int findMax(int arr[], int size) {
    // TODO: find and return the maximum value
    return 0;
}

int main() {
    int numbers[] = {3, 17, 8, 42, 5, 29, 11};
    int size = 7;
    printf("Max: %d\\n", findMax(numbers, size)); // Max: 42
    return 0;
}`,
    expectedOutput: "Max: 42",
    hint: "Start with max = arr[0], then loop from i=1 and update max if arr[i] > max.",
    category: "C",
    xpReward: 25,
    tags: ["arrays", "functions", "loops"],
  },
  {
    id: 5,
    title: "Count Vowels",
    description: "Count the number of vowels (a,e,i,o,u) in a string. Case-insensitive.",
    difficulty: "Easy",
    starterCode: `#include <stdio.h>
#include <ctype.h>

int countVowels(const char *str) {
    // TODO: return count of vowels (a,e,i,o,u), case-insensitive
    return 0;
}

int main() {
    printf("%d\\n", countVowels("Hello World")); // 3
    printf("%d\\n", countVowels("C Programming")); // 3
    return 0;
}`,
    expectedOutput: "3\n3",
    hint: "Use tolower() to make it case-insensitive, then check if c == 'a' || c == 'e' || ...",
    category: "C",
    xpReward: 25,
    tags: ["strings", "loops", "characters"],
  },
  {
    id: 6,
    title: "Stack with a Class",
    description: "Implement a simple Stack class in C++ with push, pop, and peek methods.",
    difficulty: "Medium",
    starterCode: `#include <iostream>
using namespace std;

class Stack {
private:
    int data[100];
    int top;
    
public:
    Stack() : top(-1) {}
    
    void push(int val) {
        // TODO: add val to top of stack
    }
    
    int pop() {
        // TODO: remove and return top element
        return -1;
    }
    
    int peek() {
        // TODO: return top element without removing
        return -1;
    }
    
    bool isEmpty() {
        return top == -1;
    }
};

int main() {
    Stack s;
    s.push(10);
    s.push(20);
    s.push(30);
    cout << s.peek() << endl; // 30
    cout << s.pop() << endl;  // 30
    cout << s.peek() << endl; // 20
    return 0;
}`,
    expectedOutput: "30\n30\n20",
    hint: "Use the top index as a pointer. push: data[++top] = val. pop: return data[top--].",
    category: "C++",
    xpReward: 40,
    tags: ["OOP", "data-structures", "classes"],
  },
  {
    id: 7,
    title: "Palindrome Check",
    description: "Write a function that checks if a string is a palindrome (reads the same forwards and backwards). Ignore case.",
    difficulty: "Medium",
    starterCode: `#include <stdio.h>
#include <string.h>
#include <ctype.h>
#include <stdbool.h>

bool isPalindrome(const char *str) {
    // TODO: return true if str is a palindrome (case-insensitive)
    return false;
}

int main() {
    printf("%s\\n", isPalindrome("racecar") ? "true" : "false"); // true
    printf("%s\\n", isPalindrome("hello")   ? "true" : "false"); // false
    printf("%s\\n", isPalindrome("Madam")   ? "true" : "false"); // true
    return 0;
}`,
    expectedOutput: "true\nfalse\ntrue",
    hint: "Two pointers: one from start, one from end. Compare tolower(str[left]) with tolower(str[right]).",
    category: "C",
    xpReward: 35,
    tags: ["strings", "two-pointer", "logic"],
  },
  {
    id: 8,
    title: "Bubble Sort",
    description: "Implement bubble sort to sort an array of integers in ascending order.",
    difficulty: "Medium",
    starterCode: `#include <stdio.h>

void bubbleSort(int arr[], int n) {
    // TODO: sort array in ascending order using bubble sort
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = 7;
    bubbleSort(arr, n);
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\\n");
    return 0;
}`,
    expectedOutput: "11 12 22 25 34 64 90",
    hint: "Outer loop n-1 times. Inner loop compares adjacent elements and swaps if out of order.",
    category: "C",
    xpReward: 40,
    tags: ["sorting", "arrays", "algorithms"],
  },
];

const ACHIEVEMENTS: Achievement[] = [
  { id: 1, title: "First Steps", description: "Complete your first lesson", icon: "🎯", xpReward: 50, rarity: "common", condition: "lessons_completed >= 1" },
  { id: 2, title: "C Novice", description: "Complete 5 C lessons", icon: "🔵", xpReward: 100, rarity: "common", condition: "c_lessons >= 5" },
  { id: 3, title: "Code Warrior", description: "Solve 3 coding challenges", icon: "⚔️", xpReward: 150, rarity: "rare", condition: "challenges_solved >= 3" },
  { id: 4, title: "Streak Master", description: "Maintain a 7-day streak", icon: "🔥", xpReward: 200, rarity: "rare", condition: "streak >= 7" },
  { id: 5, title: "Pointer Wizard", description: "Complete the Pointers lesson", icon: "🧙", xpReward: 175, rarity: "rare", condition: "lesson_9_done" },
  { id: 6, title: "OOP Champion", description: "Complete all C++ OOP lessons", icon: "🏆", xpReward: 300, rarity: "epic", condition: "path_2_complete" },
  { id: 7, title: "Speed Demon", description: "Solve a challenge in under 2 minutes", icon: "⚡", xpReward: 250, rarity: "epic", condition: "fast_solve" },
  { id: 8, title: "The Completionist", description: "Complete all learning paths", icon: "💎", xpReward: 1000, rarity: "legendary", condition: "all_paths_complete" },
  { id: 9, title: "XP Collector", description: "Earn 500 XP total", icon: "⭐", xpReward: 100, rarity: "common", condition: "xp >= 500" },
  { id: 10, title: "Game Master", description: "Win all mini-games", icon: "🎮", xpReward: 200, rarity: "rare", condition: "all_games_won" },
];

const MINI_GAMES: MiniGame[] = [
  {
    id: 1,
    title: "Memory Match",
    description: "Match C/C++ keywords with their definitions. Test your vocabulary!",
    type: "memory",
    icon: "🧠",
    iconBgColor: "from-violet-600 to-purple-600",
    xpReward: 20,
  },
  {
    id: 2,
    title: "Code Quiz",
    description: "Answer multiple-choice questions about C and C++ concepts.",
    type: "quiz",
    icon: "❓",
    iconBgColor: "from-cyan-500 to-blue-600",
    xpReward: 20,
  },
  {
    id: 3,
    title: "Fill the Blanks",
    description: "Complete code snippets by filling in the missing keywords.",
    type: "fill-blanks",
    icon: "✍️",
    iconBgColor: "from-emerald-500 to-teal-600",
    xpReward: 25,
  },
  {
    id: 4,
    title: "Code Reorder",
    description: "Drag and drop code lines into the correct order to fix the program.",
    type: "code-order",
    icon: "🔀",
    iconBgColor: "from-orange-500 to-red-500",
    xpReward: 30,
  },
];

const DAILY_GOALS_TEMPLATE: Omit<DailyGoal, "progress" | "completed">[] = [
  { id: 1, title: "Complete 2 Lessons", description: "Learn something new today", target: 2, xpReward: 30, icon: "📚" },
  { id: 2, title: "Solve 1 Challenge", description: "Practice makes perfect", target: 1, xpReward: 25, icon: "💻" },
  { id: 3, title: "Play a Mini Game", description: "Make learning fun", target: 1, xpReward: 20, icon: "🎮" },
];

// ─── Storage Class ───────────────────────────────────────────────────────────

class Storage {
  private users = new Map<number, User>();
  private userProgress = new Map<number, UserProgress>();
  private userAchievements = new Map<number, UserAchievement>();
  private nextId = { users: 1, progress: 1, achievements: 1 };

  sessionStore: ReturnType<typeof createMemoryStore> extends new (...args: any[]) => infer S ? S : never;

  constructor() {
    this.sessionStore = new MemoryStore({ checkPeriod: 86400000 });
    this.seedDemoUsers();
  }

  private async seedDemoUsers() {
    const hash = await hashPassword("demo123");
    const demoUsers = [
      { id: 1, username: "alice_codes", firstName: "Alice", email: "alice@example.com", xp: 1240, level: 5, streak: 12 },
      { id: 2, username: "bob_dev", firstName: "Bob", email: "bob@example.com", xp: 980, level: 4, streak: 7 },
      { id: 3, username: "chloe_cpp", firstName: "Chloe", email: "chloe@example.com", xp: 2100, level: 8, streak: 21 },
      { id: 4, username: "dan_c", firstName: "Dan", email: "dan@example.com", xp: 760, level: 3, streak: 3 },
      { id: 5, username: "eve_pointer", firstName: "Eve", email: "eve@example.com", xp: 450, level: 2, streak: 1 },
    ];
    for (const u of demoUsers) {
      this.users.set(u.id, { ...u, password: hash, lastLogin: new Date(), avatar: u.firstName[0], joinedAt: new Date(Date.now() - Math.random() * 30 * 24 * 3600 * 1000) });
      if (u.id > this.nextId.users) this.nextId.users = u.id + 1;
    }
  }

  // ── Users ────────────────────────────────────────────────────────────────
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  async createUser(data: InsertUser): Promise<User> {
    const id = this.nextId.users++;
    const user: User = {
      id,
      username: data.username,
      password: data.password,
      firstName: data.firstName,
      email: data.email,
      xp: 0,
      level: 1,
      streak: 0,
      lastLogin: new Date(),
      avatar: data.firstName[0].toUpperCase(),
      joinedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserXP(id: number, xpToAdd: number): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const newXp = user.xp + xpToAdd;
    const newLevel = Math.floor(newXp / 200) + 1;
    const updated = { ...user, xp: newXp, level: newLevel };
    this.users.set(id, updated);
    return updated;
  }

  async updateUserStreak(id: number): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, streak: user.streak + 1, lastLogin: new Date() };
    this.users.set(id, updated);
    return updated;
  }

  // ── Learning Paths ───────────────────────────────────────────────────────
  async getLearningPaths(): Promise<LearningPath[]> {
    return LEARNING_PATHS;
  }

  async getLearningPath(id: number): Promise<LearningPath | undefined> {
    return LEARNING_PATHS.find(p => p.id === id);
  }

  // ── Lessons ──────────────────────────────────────────────────────────────
  async getLessons(pathId: number): Promise<Lesson[]> {
    return LESSONS.filter(l => l.pathId === pathId).sort((a, b) => a.order - b.order);
  }

  async getLesson(id: number): Promise<Lesson | undefined> {
    return LESSONS.find(l => l.id === id);
  }

  // ── User Progress ────────────────────────────────────────────────────────
  async getUserProgress(userId: number, pathId: number): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(
      p => p.userId === userId && p.pathId === pathId
    );
  }

  async getUserAllProgress(userId: number): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(p => p.userId === userId);
  }

  async createOrUpdateProgress(userId: number, pathId: number, lessonId: number, completed: boolean): Promise<UserProgress> {
    const existing = Array.from(this.userProgress.values()).find(
      p => p.userId === userId && p.pathId === pathId && p.lessonId === lessonId
    );
    if (existing) {
      const updated = { ...existing, completed, completedAt: completed ? new Date() : null };
      this.userProgress.set(existing.id, updated);
      return updated;
    }
    const id = this.nextId.progress++;
    const record: UserProgress = { id, userId, pathId, lessonId, completed, completedAt: completed ? new Date() : null };
    this.userProgress.set(id, record);
    return record;
  }

  // ── Coding Challenges ────────────────────────────────────────────────────
  async getCodingChallenges(): Promise<CodingChallenge[]> {
    return CODING_CHALLENGES;
  }

  async getCodingChallenge(id: number): Promise<CodingChallenge | undefined> {
    return CODING_CHALLENGES.find(c => c.id === id);
  }

  // ── Achievements ─────────────────────────────────────────────────────────
  async getAchievements(): Promise<Achievement[]> {
    return ACHIEVEMENTS;
  }

  async getUserAchievements(userId: number): Promise<UserAchievement[]> {
    return Array.from(this.userAchievements.values())
      .filter(ua => ua.userId === userId);
  }

  async unlockAchievement(userId: number, achievementId: number): Promise<UserAchievement | null> {
    const exists = Array.from(this.userAchievements.values()).find(
      ua => ua.userId === userId && ua.achievementId === achievementId
    );
    if (exists) return null;
    const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
    if (!achievement) return null;
    const id = this.nextId.achievements++;
    const ua: UserAchievement = { id, userId, achievementId, unlockedAt: new Date(), achievement };
    this.userAchievements.set(id, ua);
    await this.updateUserXP(userId, achievement.xpReward);
    return ua;
  }

  // ── Mini Games ────────────────────────────────────────────────────────────
  async getMiniGames(): Promise<MiniGame[]> {
    return MINI_GAMES;
  }

  // ── Daily Goals ───────────────────────────────────────────────────────────
  async getDailyGoals(userId: number): Promise<DailyGoal[]> {
    const progress = await this.getUserAllProgress(userId);
    const today = new Date().toDateString();
    const todayProgress = progress.filter(p => p.completedAt?.toDateString() === today);
    
    return DAILY_GOALS_TEMPLATE.map(g => {
      let currentProgress = 0;
      if (g.id === 1) currentProgress = todayProgress.length;
      if (g.id === 2) currentProgress = 0; // challenges would track here
      if (g.id === 3) currentProgress = 0;
      return { ...g, progress: currentProgress, completed: currentProgress >= g.target };
    });
  }

  // ── Leaderboard ───────────────────────────────────────────────────────────
  async getLeaderboard(): Promise<LeaderboardEntry[]> {
    return Array.from(this.users.values())
      .sort((a, b) => b.xp - a.xp)
      .map((user, index) => ({
        id: user.id,
        username: user.username,
        firstName: user.firstName,
        xp: user.xp,
        level: user.level,
        streak: user.streak,
        rank: index + 1,
      }));
  }
}

export const storage = new Storage();
