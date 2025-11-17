import { useApp } from "../../contexts/AppContext";
import { Course } from "../../types/course";
import { CourseCard } from "../CourseCard";
import { TrendingUp, BookOpen, Clock, Award } from "lucide-react";

interface MyDashboardProps {
  onCourseClick: (course: Course) => void;
}

export function MyDashboard({ onCourseClick }: MyDashboardProps) {
  const { currentUser, courses: allCourses } = useApp();

  if (!currentUser) return null;

  // Get user's accessible courses
  const userCourses = currentUser.role === 'admin' 
    ? allCourses 
    : allCourses.filter(c => currentUser.courseAccess.includes(c.id));

  // Calculate stats
  const inProgressCourses = userCourses.filter(c => c.progress > 0 && c.progress < 100);
  const completedCourses = userCourses.filter(c => c.progress === 100);
  const totalLessons = userCourses.reduce((acc, c) => acc + c.totalLessons, 0);
  const completedLessons = userCourses.reduce((acc, c) => {
    return acc + Math.round((c.progress / 100) * c.totalLessons);
  }, 0);

  const recentCourses = [...userCourses]
    .sort((a, b) => b.progress - a.progress)
    .slice(0, 3);

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-slate-800 mb-2">Olá, {currentUser.name}!</h1>
        <p className="text-slate-600">Bem-vindo ao seu painel de aprendizado</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-slate-600 text-sm mb-1">Cursos Disponíveis</p>
          <p className="text-3xl text-slate-800">{userCourses.length}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-slate-600 text-sm mb-1">Em Progresso</p>
          <p className="text-3xl text-slate-800">{inProgressCourses.length}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-slate-600 text-sm mb-1">Concluídos</p>
          <p className="text-3xl text-slate-800">{completedCourses.length}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-amber-600" />
            </div>
          </div>
          <p className="text-slate-600 text-sm mb-1">Aulas Completas</p>
          <p className="text-3xl text-slate-800">{completedLessons}/{totalLessons}</p>
        </div>
      </div>

      {/* Continue Learning */}
      {inProgressCourses.length > 0 && (
        <div className="mb-8">
          <h2 className="text-slate-800 mb-4">Continue Aprendendo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentCourses.map(course => (
              <CourseCard 
                key={course.id} 
                {...course}
                onClick={() => onCourseClick(course)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
        <h2 className="mb-2">Explore Novos Cursos</h2>
        <p className="text-blue-100 mb-4">
          Descubra novos conteúdos e continue sua jornada de crescimento espiritual
        </p>
        <button 
          onClick={() => {}}
          className="bg-white text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-50 transition-colors"
        >
          Ver Todos os Cursos
        </button>
      </div>
    </div>
  );
}
