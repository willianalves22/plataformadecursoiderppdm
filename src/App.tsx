import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { CoursePage } from "./components/CoursePage";
import { AdminPanel } from "./components/admin/AdminPanel";
import { Login } from "./components/Login";
import { MyDashboard } from "./components/pages/MyDashboard";
import { MyCourses } from "./components/pages/MyCourses";
import { MyJourney } from "./components/pages/MyJourney";
import { Community } from "./components/pages/Community";
import { useState } from "react";
import { Course } from "./types/course";
import { AppProvider, useApp } from "./contexts/AppContext";

type PageType = 'dashboard' | 'courses' | 'journey' | 'community';

function AppContent() {
  const { currentUser, isAuthenticated } = useApp();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');

  // Login Screen
  if (!isAuthenticated || !currentUser) {
    return <Login />;
  }

  const handleCourseClick = (course: Course) => {
    setSelectedCourse(course);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCourses = () => {
    setSelectedCourse(null);
  };

  const handlePageChange = (page: PageType) => {
    setCurrentPage(page);
    setShowAdminPanel(false);
    setSelectedCourse(null);
  };

  // Admin Panel View
  if (showAdminPanel && currentUser.role === 'admin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
        <Header 
          onAdminToggle={() => setShowAdminPanel(false)} 
          onPageChange={handlePageChange}
          currentPage={currentPage}
        />
        <AdminPanel onBack={() => setShowAdminPanel(false)} />
        <Footer />
      </div>
    );
  }

  // Course Detail View
  if (selectedCourse) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
        <Header 
          onAdminToggle={() => setShowAdminPanel(true)} 
          onPageChange={handlePageChange}
          currentPage={currentPage}
        />
        <CoursePage course={selectedCourse} onBack={handleBackToCourses} />
        <Footer />
      </div>
    );
  }

  // Page Views
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <MyDashboard onCourseClick={handleCourseClick} />;
      case 'courses':
        return <MyCourses onCourseClick={handleCourseClick} />;
      case 'journey':
        return <MyJourney />;
      case 'community':
        return <Community />;
      default:
        return <MyDashboard onCourseClick={handleCourseClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Header 
        onAdminToggle={() => setShowAdminPanel(true)} 
        onPageChange={handlePageChange}
        currentPage={currentPage}
      />
      {renderPage()}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
