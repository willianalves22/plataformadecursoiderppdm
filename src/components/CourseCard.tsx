import { LucideIcon } from "lucide-react";
import { Progress } from "./ui/progress";

interface CourseCardProps {
  title: string;
  category: string;
  progress: number;
  totalLessons: number;
  gradient: string;
  icon: LucideIcon;
  onClick?: () => void;
}

export function CourseCard({ 
  title, 
  category, 
  progress, 
  totalLessons, 
  gradient,
  icon: Icon,
  onClick
}: CourseCardProps) {
  const completedLessons = Math.round((progress / 100) * totalLessons);

  return (
    <div 
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300 cursor-pointer group"
      onClick={onClick}
    >
      {/* Gradient Header */}
      <div className={`h-32 bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}>
        <Icon className="w-16 h-16 text-white/90 group-hover:scale-110 transition-transform duration-300" />
        <div className="absolute top-3 right-3">
          <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>

        {/* Progress */}
        <div className="mb-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-600 text-sm">Progresso</span>
            <span className="text-slate-700">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Lessons Count */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">
            {completedLessons}/{totalLessons} aulas concluídas
          </span>
        </div>
      </div>
    </div>
  );
}