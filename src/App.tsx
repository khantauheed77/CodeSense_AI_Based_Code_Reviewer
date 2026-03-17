import React, { ReactNode, useState } from "react";
import { AuthProvider } from "./components/auth-context";
import { Header } from "./components/header";
import { HomePage } from "./components/pages/home-page";
import { TryItPage } from "./components/pages/try-it-page";
import { TutorialsPage } from "./components/pages/tutorials-page";
import { HelpPage } from "./components/pages/help-page";
import { CourseDetailPage } from "./components/pages/course-detail-page";
import { LoginPage } from "./components/pages/login-page";
import { DashboardPage } from "./components/pages/dashboard-page";

import { Toaster } from "./components/ui/sonner";
import { AnimatedBackground } from "./components/animated-background";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedCourse, setSelectedCourse] = useState<{ id: number; name: string } | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSelectedCourse(null);
  };

  const handleCourseClick = (courseId: number, courseName: string) => {
    setSelectedCourse({ id: courseId, name: courseName });
    setCurrentPage("course-detail");
  };

  const handleBackFromCourse = () => {
    setCurrentPage("tutorials");
    setSelectedCourse(null);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;
      case "login":
        return <LoginPage onNavigate={handleNavigate} />;
      case "dashboard":
        return <DashboardPage onNavigate={handleNavigate} onCourseClick={handleCourseClick} />;

      case "tryit":
        return <TryItPage onNavigate={handleNavigate} onCourseClick={handleCourseClick} />;
      case "tutorials":
        return <TutorialsPage onCourseClick={handleCourseClick} />;
      case "help":
        return <HelpPage />;
      case "course-detail":
        return selectedCourse ? (
          <CourseDetailPage
            courseId={selectedCourse.id}
            courseName={selectedCourse.name}
            onBack={handleBackFromCourse}
            onNavigate={handleNavigate}
          />
        ) : (
          <TutorialsPage onCourseClick={handleCourseClick} />
        );
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  const appContent: ReactNode = (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <AnimatedBackground />
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      {renderCurrentPage()}
      <Toaster />
    </div>
  );

  return <AuthProvider>{appContent}</AuthProvider>;
}
