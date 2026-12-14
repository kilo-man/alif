import type { LucideIcon } from "lucide-react";

export interface Course {
  id: number;
  title: string;
  instructor: string;
  category: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  icon: LucideIcon;
  tone: string; // Tailwind background class for the thumbnail
  progress?: number; // only for enrolled courses (0-100)
}
export interface Feature { id: number; title: string; description: string; icon: LucideIcon }
export interface Testimonial { id: number; name: string; role: string; quote: string }
export interface Student { name: string; email: string; program: string }
export interface Activity { id: number; type: "lesson" | "assignment" | "course" | "milestone"; text: string; time: string }
export interface Lesson { id: number; title: string; course: string; day: string; month: string; time: string; done: boolean }
export interface Statistics { totalCourses: number; completedCourses: number; learningHours: number }
export interface NavItem { label: string; href: string; icon: LucideIcon; active?: boolean }
export interface Module { id: number; title: string; done: boolean }
export interface Notification { id: number; text: string; time: string }
export interface AuthField { name: string; label: string; type: string; placeholder: string }
