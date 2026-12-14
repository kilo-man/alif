import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import FeatureCard from "@/components/landing/FeatureCard";
import TestimonialCard from "@/components/landing/TestimonialCard";
import Footer from "@/components/landing/Footer";
import CourseCard from "@/components/CourseCard";
import AuthDialog from "@/components/AuthDialog";
import { features, heroModules, loginFields, popularCourses, signupFields, testimonials } from "@/data/mockData";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <Navbar />
      <HeroSection modules={heroModules} />
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6">
        <h2 className="max-w-md font-display text-3xl font-semibold tracking-[-0.02em]">Built around how people actually learn</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {features.map((feature) => <FeatureCard key={feature.id} {...feature} />)}
        </div>
      </section>
      <section id="courses" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.02em]">Popular courses</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularCourses.map((course) => <CourseCard key={course.id} {...course} />)}
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.02em]">What students say</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => <TestimonialCard key={item.id} {...item} />)}
        </div>
      </section>
      <Footer />
      <AuthDialog id="login-dialog" title="Welcome back" subtitle="Log in to continue your courses." fields={loginFields} submitLabel="Log in" switchText="New to Alif?" switchLabel="Create an account" switchToId="signup-dialog" />
      <AuthDialog id="signup-dialog" title="Create your account" subtitle="Start learning in under a minute." fields={signupFields} submitLabel="Get Started" switchText="Already have an account?" switchLabel="Log in" switchToId="login-dialog" />
    </div>
  );
}
