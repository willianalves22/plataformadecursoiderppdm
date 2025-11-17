import { Course } from "../types/course";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { ArrowLeft, Clock, Award, User, PlayCircle, BookOpen, FileText, CheckCircle2 } from "lucide-react";
import { Badge } from "./ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { useState } from "react";

interface CoursePageProps {
  course: Course;
  onBack: () => void;
}

export function CoursePage({ course, onBack }: CoursePageProps) {
  const Icon = course.icon;
  const [expandedModules, setExpandedModules] = useState<string[]>(['module-0']);

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video':
        return PlayCircle;
      case 'reading':
        return BookOpen;
      case 'quiz':
        return FileText;
      default:
        return FileText;
    }
  };

  const totalCompletedLessons = course.modules.reduce((acc, module) => {
    return acc + module.lessons.filter(l => l.completed).length;
  }, 0);

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      {/* Back Button */}
      <Button 
        variant="ghost" 
        className="mb-6 text-slate-700 hover:text-slate-900"
        onClick={onBack}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar aos cursos
      </Button>

      {/* Course Header */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 mb-8">
        <div className={`h-64 bg-gradient-to-br ${course.gradient} flex items-center justify-center relative`}>
          <Icon className="w-32 h-32 text-white/90" />
          <div className="absolute top-6 right-6">
            <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30">
              {course.category}
            </Badge>
          </div>
        </div>

        <div className="p-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-6">
            <div className="flex-1">
              <h1 className="text-slate-800 mb-3">{course.title}</h1>
              <p className="text-slate-600 mb-4">{course.description}</p>
              
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-2 text-slate-600">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{course.instructor}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{course.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Award className="w-4 h-4" />
                  <span className="text-sm">{course.level}</span>
                </div>
              </div>

              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                {course.subject}
              </Badge>
            </div>

            <div className="lg:w-80">
              <div className="bg-slate-50 rounded-xl p-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-slate-700">Progresso do Curso</span>
                  <span className="text-slate-800">{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-3 mb-4" />
                <p className="text-slate-600 text-sm mb-4">
                  {totalCompletedLessons}/{course.totalLessons} aulas concluídas
                </p>
                <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                  {course.progress === 0 ? 'Começar Curso' : 'Continuar Aprendendo'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-slate-800 mb-6">Conteúdo do Curso</h2>
        
        <Accordion type="multiple" value={expandedModules} onValueChange={setExpandedModules}>
          {course.modules.map((module, moduleIndex) => {
            const completedCount = module.lessons.filter(l => l.completed).length;
            const totalCount = module.lessons.length;
            
            return (
              <AccordionItem key={module.id} value={`module-${moduleIndex}`}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                        <span className="text-blue-700">{moduleIndex + 1}</span>
                      </div>
                      <span className="text-slate-800">{module.title}</span>
                    </div>
                    <span className="text-slate-500 text-sm">
                      {completedCount}/{totalCount} aulas
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="ml-[52px] space-y-2 mt-2">
                    {module.lessons.map((lesson) => {
                      const LessonIcon = getLessonIcon(lesson.type);
                      
                      return (
                        <div
                          key={lesson.id}
                          className="flex items-center justify-between p-4 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center gap-3 flex-1">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              lesson.completed 
                                ? 'bg-green-100' 
                                : 'bg-slate-100 group-hover:bg-blue-100'
                            }`}>
                              {lesson.completed ? (
                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                              ) : (
                                <LessonIcon className="w-4 h-4 text-slate-600 group-hover:text-blue-600" />
                              )}
                            </div>
                            <span className={`${
                              lesson.completed ? 'text-slate-500' : 'text-slate-700'
                            }`}>
                              {lesson.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-slate-500 text-sm">{lesson.duration}</span>
                            {!lesson.completed && (
                              <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100">
                                Assistir
                              </Button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>

      {/* About Instructor */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mt-8">
        <h2 className="text-slate-800 mb-4">Sobre o Instrutor</h2>
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="text-slate-800 mb-2">{course.instructor}</h3>
            <p className="text-slate-600">
              Ministro com anos de experiência no ensino e formação de discípulos. 
              Dedicado a ajudar outros a crescerem em sua fé e conhecimento bíblico.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
