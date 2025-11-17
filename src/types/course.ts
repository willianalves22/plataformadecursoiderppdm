import { LucideIcon } from "lucide-react";

export interface Lesson {
  id: number;
  title: string;
  duration: string;
  completed: boolean;
  type: 'video' | 'reading' | 'quiz' | 'exercise';
}

export interface Module {
  id: number;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: number;
  title: string;
  category: string;
  progress: number;
  totalLessons: number;
  gradient: string;
  icon: LucideIcon;
  subject: string;
  description: string;
  instructor: string;
  duration: string;
  level: string;
  modules: Module[];
}
