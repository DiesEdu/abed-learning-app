export interface Course {
  id: number;
  title: string;
  description: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  image: string;
  category: string;
}

export interface Lesson {
  id: number;
  courseId: number;
  title: string;
  content: string;
  duration: string;
  isCompleted: boolean;
  type: "video" | "reading" | "quiz";
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Quiz {
  id: number;
  courseId: number;
  title: string;
  description: string;
  questions: Question[];
  timeLimit: number;
  passingScore: number;
}

export interface QuizResult {
  quizId: number;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  completedAt: string;
  answers: number[];
}

export interface UserProgress {
  courseId: number;
  completedLessons: number[];
  quizResults: QuizResult[];
  overallProgress: number;
}
