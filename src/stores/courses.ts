import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { Course, Lesson, Quiz, QuizResult } from "@/types";

export const useCoursesStore = defineStore("courses", () => {
  const courses = ref<Course[]>([
    {
      id: 1,
      title: "Introduction to Web Development",
      description:
        "Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites.",
      progress: 65,
      totalLessons: 12,
      completedLessons: 8,
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400",
      category: "Development",
    },
    {
      id: 2,
      title: "Python Programming Basics",
      description:
        "Master Python programming from scratch with hands-on exercises and projects.",
      progress: 30,
      totalLessons: 15,
      completedLessons: 5,
      image:
        "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400",
      category: "Programming",
    },
    {
      id: 3,
      title: "Data Science Fundamentals",
      description:
        "Explore data analysis, visualization, and machine learning concepts.",
      progress: 0,
      totalLessons: 20,
      completedLessons: 0,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
      category: "Data Science",
    },
    {
      id: 4,
      title: "UI/UX Design Principles",
      description: "Learn to create beautiful and user-friendly interfaces.",
      progress: 100,
      totalLessons: 10,
      completedLessons: 10,
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
      category: "Design",
    },
  ]);

  const lessons = ref<Lesson[]>([
    {
      id: 1,
      courseId: 1,
      title: "HTML Basics",
      content: "Learn the structure of web pages with HTML5.",
      duration: "30 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 2,
      courseId: 1,
      title: "CSS Styling",
      content: "Style your web pages with CSS3.",
      duration: "45 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 3,
      courseId: 1,
      title: "JavaScript Fundamentals",
      content: "Add interactivity to your websites.",
      duration: "60 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 4,
      courseId: 1,
      title: "Responsive Design",
      content: "Make your sites work on all devices.",
      duration: "40 min",
      isCompleted: true,
      type: "reading",
    },
    {
      id: 5,
      courseId: 1,
      title: "CSS Flexbox",
      content: "Master modern layout techniques.",
      duration: "35 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 6,
      courseId: 1,
      title: "CSS Grid",
      content: "Create complex layouts easily.",
      duration: "40 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 7,
      courseId: 1,
      title: "JavaScript DOM",
      content: "Manipulate the Document Object Model.",
      duration: "50 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 8,
      courseId: 1,
      title: "Event Handling",
      content: "Handle user interactions.",
      duration: "35 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 9,
      courseId: 1,
      title: "Async JavaScript",
      content: "Work with promises and async/await.",
      duration: "55 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 10,
      courseId: 1,
      title: "Fetch API",
      content: "Make HTTP requests from JavaScript.",
      duration: "45 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 11,
      courseId: 1,
      title: "Module Quiz",
      content: "Test your knowledge.",
      duration: "20 min",
      isCompleted: false,
      type: "quiz",
    },
    {
      id: 12,
      courseId: 1,
      title: "Final Project",
      content: "Build a complete website.",
      duration: "90 min",
      isCompleted: false,
      type: "reading",
    },

    {
      id: 13,
      courseId: 2,
      title: "Python Introduction",
      content: "Get started with Python.",
      duration: "25 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 14,
      courseId: 2,
      title: "Variables and Data Types",
      content: "Learn Python basics.",
      duration: "35 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 15,
      courseId: 2,
      title: "Control Flow",
      content: "If statements and loops.",
      duration: "40 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 16,
      courseId: 2,
      title: "Functions",
      content: "Create reusable code blocks.",
      duration: "45 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 17,
      courseId: 2,
      title: "Lists and Dictionaries",
      content: "Work with collections.",
      duration: "50 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 18,
      courseId: 2,
      title: "File Handling",
      content: "Read and write files.",
      duration: "40 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 19,
      courseId: 2,
      title: "Error Handling",
      content: "Handle exceptions gracefully.",
      duration: "35 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 20,
      courseId: 2,
      title: "Object-Oriented Programming",
      content: "Classes and objects.",
      duration: "60 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 21,
      courseId: 2,
      title: "Modules and Packages",
      content: "Organize your code.",
      duration: "30 min",
      isCompleted: false,
      type: "reading",
    },
    {
      id: 22,
      courseId: 2,
      title: "Quiz 1",
      content: "Test your knowledge.",
      duration: "20 min",
      isCompleted: false,
      type: "quiz",
    },
    {
      id: 23,
      courseId: 2,
      title: "Working with APIs",
      content: "Connect to external services.",
      duration: "50 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 24,
      courseId: 2,
      title: "Web Scraping",
      content: "Extract data from websites.",
      duration: "45 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 25,
      courseId: 2,
      title: "Data Analysis with Pandas",
      content: "Analyze data efficiently.",
      duration: "55 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 26,
      courseId: 2,
      title: "Quiz 2",
      content: "Test your knowledge.",
      duration: "20 min",
      isCompleted: false,
      type: "quiz",
    },
    {
      id: 27,
      courseId: 2,
      title: "Final Project",
      content: "Build a Python application.",
      duration: "120 min",
      isCompleted: false,
      type: "reading",
    },

    {
      id: 28,
      courseId: 3,
      title: "Introduction to Data Science",
      content: "What is data science?",
      duration: "30 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 29,
      courseId: 3,
      title: "Python for Data Science",
      content: "Essential Python libraries.",
      duration: "45 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 30,
      courseId: 3,
      title: "NumPy Basics",
      content: "Numerical computing.",
      duration: "50 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 31,
      courseId: 3,
      title: "Pandas DataFrames",
      content: "Data manipulation.",
      duration: "55 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 32,
      courseId: 3,
      title: "Data Visualization",
      content: "Create charts and graphs.",
      duration: "60 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 33,
      courseId: 3,
      title: "Matplotlib",
      content: "Plotting library.",
      duration: "45 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 34,
      courseId: 3,
      title: "Seaborn",
      content: "Statistical visualization.",
      duration: "40 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 35,
      courseId: 3,
      title: "Data Cleaning",
      content: "Prepare data for analysis.",
      duration: "50 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 36,
      courseId: 3,
      title: "Exploratory Data Analysis",
      content: "Understand your data.",
      duration: "55 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 37,
      courseId: 3,
      title: "Statistics Fundamentals",
      content: "Descriptive statistics.",
      duration: "60 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 38,
      courseId: 3,
      title: "Hypothesis Testing",
      content: "Statistical tests.",
      duration: "50 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 39,
      courseId: 3,
      title: "Introduction to Machine Learning",
      content: "ML basics.",
      duration: "45 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 40,
      courseId: 3,
      title: "Supervised Learning",
      content: "Classification and regression.",
      duration: "60 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 41,
      courseId: 3,
      title: "Unsupervised Learning",
      content: "Clustering and dimensionality reduction.",
      duration: "55 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 42,
      courseId: 3,
      title: "Model Evaluation",
      content: "Metrics and validation.",
      duration: "45 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 43,
      courseId: 3,
      title: "Quiz 1",
      content: "Test your knowledge.",
      duration: "25 min",
      isCompleted: false,
      type: "quiz",
    },
    {
      id: 44,
      courseId: 3,
      title: "Feature Engineering",
      content: "Create better features.",
      duration: "50 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 45,
      courseId: 3,
      title: "Model Deployment",
      content: "Deploy ML models.",
      duration: "40 min",
      isCompleted: false,
      type: "video",
    },
    {
      id: 46,
      courseId: 3,
      title: "Real-world Project",
      content: "End-to-end data science project.",
      duration: "90 min",
      isCompleted: false,
      type: "reading",
    },
    {
      id: 47,
      courseId: 3,
      title: "Final Quiz",
      content: "Comprehensive assessment.",
      duration: "30 min",
      isCompleted: false,
      type: "quiz",
    },

    {
      id: 48,
      courseId: 4,
      title: "Design Thinking",
      content: "User-centered design approach.",
      duration: "35 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 49,
      courseId: 4,
      title: "Color Theory",
      content: "Understanding colors.",
      duration: "40 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 50,
      courseId: 4,
      title: "Typography",
      content: "Working with text.",
      duration: "35 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 51,
      courseId: 4,
      title: "Layout Principles",
      content: "Grid systems and spacing.",
      duration: "45 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 52,
      courseId: 4,
      title: "Visual Hierarchy",
      content: "Guide user attention.",
      duration: "30 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 53,
      courseId: 4,
      title: "User Research",
      content: "Understand your users.",
      duration: "50 min",
      isCompleted: true,
      type: "reading",
    },
    {
      id: 54,
      courseId: 4,
      title: "Wireframing",
      content: "Low-fidelity designs.",
      duration: "40 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 55,
      courseId: 4,
      title: "Prototyping",
      content: "Interactive mockups.",
      duration: "45 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 56,
      courseId: 4,
      title: "Usability Testing",
      content: "Test your designs.",
      duration: "35 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 57,
      courseId: 4,
      title: "Design Systems",
      content: "Create consistent designs.",
      duration: "40 min",
      isCompleted: true,
      type: "video",
    },
    {
      id: 58,
      courseId: 4,
      title: "Final Assessment",
      content: "Design a complete interface.",
      duration: "60 min",
      isCompleted: true,
      type: "reading",
    },
  ]);

  const quizzes = ref<Quiz[]>([
    {
      id: 1,
      courseId: 1,
      title: "Web Development Module Quiz",
      description:
        "Test your knowledge of HTML, CSS, and JavaScript fundamentals.",
      timeLimit: 20,
      passingScore: 70,
      questions: [
        {
          id: 1,
          question: "What does HTML stand for?",
          options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language",
          ],
          correctAnswer: 0,
          explanation:
            "HTML stands for Hyper Text Markup Language, the standard markup language for creating web pages.",
        },
        {
          id: 2,
          question: "Which CSS property is used to change the text color?",
          options: ["text-color", "font-color", "color", "text-style"],
          correctAnswer: 2,
          explanation:
            'The "color" property is used to set the color of text in CSS.',
        },
        {
          id: 3,
          question: "What is the correct way to declare a JavaScript variable?",
          options: ["var name;", "variable name;", "v name;", "declare name;"],
          correctAnswer: 0,
          explanation:
            "Variables in JavaScript can be declared using var, let, or const keywords.",
        },
        {
          id: 4,
          question: "Which HTML tag is used to create a hyperlink?",
          options: ["<link>", "<a>", "<href>", "<url>"],
          correctAnswer: 1,
          explanation:
            "The <a> tag (anchor tag) is used to create hyperlinks in HTML.",
        },
        {
          id: 5,
          question: "What does CSS Flexbox primarily help with?",
          options: [
            "Database management",
            "One-dimensional layouts",
            "Server configuration",
            "Image editing",
          ],
          correctAnswer: 1,
          explanation:
            "CSS Flexbox is designed for one-dimensional layouts (rows or columns).",
        },
      ],
    },
    {
      id: 2,
      courseId: 2,
      title: "Python Basics Quiz",
      description: "Test your understanding of Python fundamentals.",
      timeLimit: 20,
      passingScore: 70,
      questions: [
        {
          id: 1,
          question: "How do you create a function in Python?",
          options: [
            "function myFunc():",
            "def myFunc():",
            "create myFunc():",
            "func myFunc():",
          ],
          correctAnswer: 1,
          explanation:
            'Functions in Python are defined using the "def" keyword.',
        },
        {
          id: 2,
          question: "Which of these is a valid Python list?",
          options: ["{1, 2, 3}", "[1, 2, 3]", "(1, 2, 3)", "<1, 2, 3>"],
          correctAnswer: 1,
          explanation: "Lists in Python are created using square brackets [].",
        },
        {
          id: 3,
          question: "What is the output of print(2 ** 3)?",
          options: ["6", "8", "9", "5"],
          correctAnswer: 1,
          explanation:
            "The ** operator is used for exponentiation. 2 ** 3 = 8.",
        },
        {
          id: 4,
          question: "How do you start a comment in Python?",
          options: ["//", "/*", "#", "--"],
          correctAnswer: 2,
          explanation: "Comments in Python start with the # symbol.",
        },
        {
          id: 5,
          question: "What does the len() function do?",
          options: [
            "Counts characters in a string",
            "Returns the length of an object",
            "Calculates mathematical length",
            "Creates a list",
          ],
          correctAnswer: 1,
          explanation:
            "len() returns the number of items in an object like a list, string, or dictionary.",
        },
      ],
    },
    {
      id: 3,
      courseId: 2,
      title: "Python Advanced Quiz",
      description: "Test your knowledge of advanced Python concepts.",
      timeLimit: 20,
      passingScore: 75,
      questions: [
        {
          id: 1,
          question: "What is a decorator in Python?",
          options: [
            "A design pattern",
            "A function that modifies another function",
            "A class attribute",
            "A type of variable",
          ],
          correctAnswer: 1,
          explanation:
            "A decorator is a function that takes another function and extends its behavior.",
        },
        {
          id: 2,
          question: 'What does the "self" keyword represent in a class?',
          options: [
            "A static method",
            "The instance of the class",
            "A global variable",
            "A built-in function",
          ],
          correctAnswer: 1,
          explanation:
            "self represents the instance of the class and is used to access class attributes and methods.",
        },
        {
          id: 3,
          question: "Which method is called when an object is created?",
          options: ["__start__", "__init__", "__create__", "__new__"],
          correctAnswer: 1,
          explanation:
            "The __init__ method is the constructor called when creating a new object instance.",
        },
        {
          id: 4,
          question: "What is list comprehension?",
          options: [
            "A way to sort lists",
            "A concise way to create lists",
            "A method to delete items",
            "A way to merge lists",
          ],
          correctAnswer: 1,
          explanation:
            "List comprehension provides a concise way to create lists based on existing lists.",
        },
        {
          id: 5,
          question: 'What does the "with" statement do?',
          options: [
            "Creates a loop",
            "Handles context management",
            "Defines a function",
            "Imports modules",
          ],
          correctAnswer: 1,
          explanation:
            "The with statement simplifies exception handling by encapsulating common preparation and cleanup tasks.",
        },
      ],
    },
    {
      id: 4,
      courseId: 3,
      title: "Data Science Fundamentals Quiz",
      description: "Test your understanding of data science concepts.",
      timeLimit: 25,
      passingScore: 70,
      questions: [
        {
          id: 1,
          question: "What is the primary purpose of Pandas?",
          options: [
            "Web development",
            "Data manipulation and analysis",
            "Machine learning",
            "Image processing",
          ],
          correctAnswer: 1,
          explanation:
            "Pandas is a library primarily used for data manipulation and analysis.",
        },
        {
          id: 2,
          question: "What does a DataFrame represent?",
          options: [
            "A single value",
            "A 2-dimensional labeled data structure",
            "A chart type",
            "A database connection",
          ],
          correctAnswer: 1,
          explanation:
            "A DataFrame is a 2-dimensional labeled data structure with columns of potentially different types.",
        },
        {
          id: 3,
          question:
            "Which library is commonly used for data visualization in Python?",
          options: ["NumPy", "Pandas", "Matplotlib", "Django"],
          correctAnswer: 2,
          explanation:
            "Matplotlib is the most popular plotting library for Python.",
        },
        {
          id: 4,
          question: "What is the mean of [2, 4, 6, 8, 10]?",
          options: ["5", "6", "7", "8"],
          correctAnswer: 1,
          explanation: "Mean = (2+4+6+8+10)/5 = 30/5 = 6",
        },
        {
          id: 5,
          question: "What is machine learning?",
          options: [
            "Manual data entry",
            "Teaching computers to learn from data",
            "A type of hardware",
            "A programming language",
          ],
          correctAnswer: 1,
          explanation:
            "Machine learning is a method of teaching computers to learn from data without explicit programming.",
        },
      ],
    },
    {
      id: 5,
      courseId: 3,
      title: "Final Data Science Assessment",
      description: "Comprehensive assessment of data science knowledge.",
      timeLimit: 30,
      passingScore: 80,
      questions: [
        {
          id: 1,
          question: "What is overfitting in machine learning?",
          options: [
            "When a model performs well on training data but poorly on new data",
            "When a model is too simple",
            "When training takes too long",
            "When there is too much data",
          ],
          correctAnswer: 0,
          explanation:
            "Overfitting occurs when a model learns the training data too well, including noise, and fails to generalize.",
        },
        {
          id: 2,
          question: "What is the purpose of train-test split?",
          options: [
            "To increase data size",
            "To evaluate model performance on unseen data",
            "To clean the data",
            "To visualize data",
          ],
          correctAnswer: 1,
          explanation:
            "Train-test split helps evaluate how well a model generalizes to new, unseen data.",
        },
        {
          id: 3,
          question: "Which is an unsupervised learning algorithm?",
          options: [
            "Linear Regression",
            "K-Means Clustering",
            "Decision Tree",
            "Logistic Regression",
          ],
          correctAnswer: 1,
          explanation:
            "K-Means is an unsupervised clustering algorithm that groups data without labeled outcomes.",
        },
        {
          id: 4,
          question: "What does correlation measure?",
          options: [
            "Causation between variables",
            "The strength of relationship between variables",
            "The mean of a dataset",
            "The size of a dataset",
          ],
          correctAnswer: 1,
          explanation:
            "Correlation measures the strength and direction of the linear relationship between two variables.",
        },
        {
          id: 5,
          question: "What is feature engineering?",
          options: [
            "Creating new features from existing data",
            "Deleting all features",
            "Copying features from other datasets",
            "Visualizing features",
          ],
          correctAnswer: 0,
          explanation:
            "Feature engineering is the process of creating new features or modifying existing ones to improve model performance.",
        },
      ],
    },
  ]);

  const quizResults = ref<QuizResult[]>([]);

  const getCourseById = computed(() => (id: number) => {
    return courses.value.find((c) => c.id === id);
  });

  const getLessonsByCourseId = computed(() => (courseId: number) => {
    return lessons.value.filter((l) => l.courseId === courseId);
  });

  const getQuizzesByCourseId = computed(() => (courseId: number) => {
    return quizzes.value.filter((q) => q.courseId === courseId);
  });

  const getQuizById = computed(() => (id: number) => {
    return quizzes.value.find((q) => q.id === id);
  });

  function toggleLessonComplete(lessonId: number) {
    const lesson = lessons.value.find((l) => l.id === lessonId);
    if (lesson) {
      lesson.isCompleted = !lesson.isCompleted;
      updateCourseProgress(lesson.courseId);
    }
  }

  function updateCourseProgress(courseId: number) {
    const courseLessons = lessons.value.filter((l) => l.courseId === courseId);
    const completedCount = courseLessons.filter((l) => l.isCompleted).length;
    const course = courses.value.find((c) => c.id === courseId);
    if (course) {
      course.completedLessons = completedCount;
      course.progress = Math.round(
        (completedCount / course.totalLessons) * 100,
      );
    }
  }

  function saveQuizResult(result: QuizResult) {
    quizResults.value.push(result);
  }

  function getQuizResultsForCourse(courseId: number): QuizResult[] {
    const courseQuizIds = quizzes.value
      .filter((q) => q.courseId === courseId)
      .map((q) => q.id);
    return quizResults.value.filter((r) => courseQuizIds.includes(r.quizId));
  }

  return {
    courses,
    lessons,
    quizzes,
    quizResults,
    getCourseById,
    getLessonsByCourseId,
    getQuizzesByCourseId,
    getQuizById,
    toggleLessonComplete,
    saveQuizResult,
    getQuizResultsForCourse,
  };
});
