import { BarChart3, BookOpen, Code2, Database, FileText, LayoutDashboard, Palette, PenTool, Settings, Target, Users } from "lucide-react";
import type { Activity, AuthField, Course, Feature, Lesson, Module, NavItem, Notification, Statistics, Student, Testimonial } from "@/types";

export const student: Student = { name: "Temkin Ali", email: "temkin.ali@student.edu.et", program: "Computer Science, Jimma University" };
export const stats: Statistics = { totalCourses: 6, completedCourses: 2, learningHours: 84 };

export const features: Feature[] = [
  { id: 1, title: "Structured learning paths", description: "Every course follows a clear sequence of lessons, so you always know what to study next instead of guessing.", icon: Target },
  { id: 2, title: "Instructors who ship", description: "Learn from engineers and designers who work in the industry and teach with real projects, not slides.", icon: Users },
  { id: 3, title: "Progress you can read", description: "Track completed lessons, hours studied, and upcoming deadlines from one calm, uncluttered dashboard.", icon: BarChart3 },
];

export const popularCourses: Course[] = [
  { id: 1, title: "Complete React Development", instructor: "Aymen Bekri", category: "Development", duration: "8 weeks", level: "Intermediate", icon: Code2, tone: "bg-brand" },
  { id: 2, title: "Interface Design Fundamentals", instructor: "Abd Al-Aziz Muhammed", category: "Design", duration: "6 weeks", level: "Beginner", icon: Palette, tone: "bg-[#3b3f8f]" },
  { id: 3, title: "Relational Databases with SQL", instructor: "Sufyan Ahmed", category: "Data", duration: "5 weeks", level: "Beginner", icon: Database, tone: "bg-[#2d3a36]" },
];

export const enrolledCourses: Course[] = [
  { ...popularCourses[0], progress: 68 },
  { ...popularCourses[1], progress: 42 },
  { id: 4, title: "Technical Writing for Developers", instructor: "Meron Haile", category: "Communication", duration: "4 weeks", level: "Beginner", icon: PenTool, tone: "bg-[#3a3a39]", progress: 91 },
  { ...popularCourses[2], progress: 15 },
];

export const testimonials: Testimonial[] = [
  { id: 1, name: "Abel Mulugeta", role: "Self-taught developer, Adama", quote: "I had tried three video playlists before. Alif's lesson order finally made React click, and I shipped my first portfolio in a month." },
  { id: 2, name: "Zakir Shemsu", role: "Graphic designer moving into product", quote: "The design course gave me feedback on real screens. The progress view kept me consistent through a busy semester." },
];

export const heroModules: Module[] = [
  { id: 1, title: "Components and JSX", done: true },
  { id: 2, title: "Props and TypeScript", done: true },
  { id: 3, title: "Rendering lists with keys", done: false },
];

export const activities: Activity[] = [
  { id: 1, type: "lesson", text: "Completed “Passing props between components”", time: "2 hours ago" },
  { id: 2, type: "assignment", text: "Submitted Assignment 3: Wireframe a booking flow", time: "Yesterday" },
  { id: 3, type: "course", text: "Started Relational Databases with SQL", time: "2 days ago" },
  { id: 4, type: "milestone", text: "Reached 80 learning hours", time: "Last week" },
];

export const upcomingLessons: Lesson[] = [
  { id: 1, title: "Rendering lists with .map()", course: "Complete React Development", day: "08", month: "Dec", time: "9:00 AM", done: false },
  { id: 2, title: "Colour systems and contrast", course: "Interface Design Fundamentals", day: "09", month: "Dec", time: "2:30 PM", done: false },
  { id: 3, title: "Writing joins that make sense", course: "Relational Databases with SQL", day: "11", month: "Dec", time: "10:00 AM", done: true },
];

export const notifications: Notification[] = [
  { id: 1, text: "Assignment 3 was graded: 92/100", time: "1 hour ago" },
  { id: 2, text: "New lesson added to Complete React Development", time: "Yesterday" },
  { id: 3, text: "Hana Girma replied to your question", time: "2 days ago" },
];

export const navItems: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard, active: true },
  { label: "My Courses", href: "#courses", icon: BookOpen },
  { label: "Resources", href: "#resources", icon: FileText },
  { label: "Settings", href: "#settings", icon: Settings },
];

export const loginFields: AuthField[] = [
  { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
  { name: "password", label: "Password", type: "password", placeholder: "Your password" },
];
export const signupFields: AuthField[] = [
  { name: "name", label: "Full name", type: "text", placeholder: "Temkin Ali" },
  ...loginFields,
];
