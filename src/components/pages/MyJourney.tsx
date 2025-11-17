import { useApp } from "../../contexts/AppContext";
import { CheckCircle2, Circle, TrendingUp, Award, Target } from "lucide-react";
import { Progress } from "../ui/progress";

export function MyJourney() {
  const { currentUser, courses: allCourses } = useApp();

  if (!currentUser) return null;

  const userCourses = currentUser.role === 'admin' 
    ? allCourses 
    : allCourses.filter(c => currentUser.courseAccess.includes(c.id));

  const totalProgress = userCourses.reduce((acc, c) => acc + c.progress, 0) / (userCourses.length || 1);
  
  const milestones = [
    { 
      title: "Primeiro Login", 
      date: currentUser.enrolledDate, 
      completed: true,
      description: "Bem-vindo à plataforma!"
    },
    { 
      title: "Primeiro Curso Iniciado", 
      date: "2024-01-20", 
      completed: userCourses.some(c => c.progress > 0),
      description: "Começou sua jornada de aprendizado"
    },
    { 
      title: "50% de um Curso", 
      date: "2024-02-15", 
      completed: userCourses.some(c => c.progress >= 50),
      description: "Metade do caminho concluída"
    },
    { 
      title: "Primeiro Curso Completo", 
      date: "", 
      completed: userCourses.some(c => c.progress === 100),
      description: "Parabéns pela conquista!"
    },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-slate-800 mb-2">Minha Jornada</h1>
        <p className="text-slate-600">Acompanhe seu progresso e conquistas</p>
      </div>

      {/* Overall Progress */}
      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-slate-800 mb-1">Progresso Geral</h2>
            <p className="text-slate-600">Seu desenvolvimento na plataforma</p>
          </div>
        </div>
        <Progress value={totalProgress} className="h-3 mb-2" />
        <p className="text-slate-700 text-sm">{Math.round(totalProgress)}% concluído</p>
      </div>

      {/* Course Progress */}
      <div className="mb-8">
        <h2 className="text-slate-800 mb-4">Progresso por Curso</h2>
        <div className="space-y-4">
          {userCourses.map(course => {
            const Icon = course.icon;
            return (
              <div key={course.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${course.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-slate-800 mb-1">{course.title}</h3>
                    <p className="text-slate-500 text-sm">{course.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-800">{course.progress}%</p>
                    <p className="text-slate-500 text-sm">
                      {Math.round((course.progress / 100) * course.totalLessons)}/{course.totalLessons} aulas
                    </p>
                  </div>
                </div>
                <Progress value={course.progress} className="h-2" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Milestones */}
      <div>
        <h2 className="text-slate-800 mb-4">Conquistas e Marcos</h2>
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    milestone.completed 
                      ? 'bg-green-100' 
                      : 'bg-slate-100'
                  }`}>
                    {milestone.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-400" />
                    )}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className={`w-0.5 h-12 ${
                      milestone.completed ? 'bg-green-200' : 'bg-slate-200'
                    }`} />
                  )}
                </div>
                <div className="flex-1 pb-6">
                  <h3 className={`mb-1 ${
                    milestone.completed ? 'text-slate-800' : 'text-slate-500'
                  }`}>
                    {milestone.title}
                  </h3>
                  <p className="text-slate-500 text-sm mb-1">{milestone.description}</p>
                  {milestone.date && (
                    <p className="text-slate-400 text-xs">
                      {new Date(milestone.date).toLocaleDateString('pt-BR')}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Motivational Card */}
      <div className="mt-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl p-8 text-white">
        <div className="flex items-start gap-4">
          <Award className="w-12 h-12 flex-shrink-0" />
          <div>
            <h2 className="mb-2">Continue assim!</h2>
            <p className="text-blue-100">
              Você está fazendo um ótimo trabalho. Cada aula concluída é um passo a mais em sua jornada de crescimento espiritual.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
