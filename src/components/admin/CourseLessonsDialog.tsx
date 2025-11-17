import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useApp } from "../../contexts/AppContext";
import { Course, Module, Lesson } from "../../types/course";
import { Plus, Trash2, GripVertical, PlayCircle, BookOpen, FileText, ChevronDown, ChevronRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

interface CourseLessonsDialogProps {
  course: Course | null;
  open: boolean;
  onClose: () => void;
}

export function CourseLessonsDialog({ course, open, onClose }: CourseLessonsDialogProps) {
  const { updateCourse } = useApp();
  const [modules, setModules] = useState<Module[]>([]);
  const [newModuleName, setNewModuleName] = useState("");
  const [editingLesson, setEditingLesson] = useState<{ moduleId: number; lesson?: Lesson } | null>(null);

  useEffect(() => {
    if (course) {
      setModules(course.modules || []);
    }
  }, [course, open]);

  const handleAddModule = () => {
    if (newModuleName.trim()) {
      const newModule: Module = {
        id: modules.length > 0 ? Math.max(...modules.map(m => m.id)) + 1 : 1,
        title: newModuleName,
        lessons: []
      };
      setModules([...modules, newModule]);
      setNewModuleName("");
    }
  };

  const handleDeleteModule = (moduleId: number) => {
    setModules(modules.filter(m => m.id !== moduleId));
  };

  const handleAddLesson = (moduleId: number, lesson: Lesson) => {
    setModules(modules.map(module => {
      if (module.id === moduleId) {
        const newLesson = {
          ...lesson,
          id: module.lessons.length > 0 ? Math.max(...module.lessons.map(l => l.id)) + 1 : 1
        };
        return {
          ...module,
          lessons: [...module.lessons, newLesson]
        };
      }
      return module;
    }));
    setEditingLesson(null);
  };

  const handleDeleteLesson = (moduleId: number, lessonId: number) => {
    setModules(modules.map(module => {
      if (module.id === moduleId) {
        return {
          ...module,
          lessons: module.lessons.filter(l => l.id !== lessonId)
        };
      }
      return module;
    }));
  };

  const handleSave = () => {
    if (course) {
      const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
      updateCourse(course.id, { 
        modules,
        totalLessons
      });
      onClose();
    }
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return PlayCircle;
      case 'reading': return BookOpen;
      case 'quiz': return FileText;
      default: return FileText;
    }
  };

  if (!course) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Gerenciar Aulas - {course.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Add Module */}
          <div className="bg-slate-50 rounded-xl p-4">
            <Label className="mb-2 block">Adicionar Novo Módulo</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Nome do módulo (ex: Introdução)"
                value={newModuleName}
                onChange={(e) => setNewModuleName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddModule()}
              />
              <Button onClick={handleAddModule} disabled={!newModuleName.trim()}>
                <Plus className="w-4 h-4 mr-2" />
                Adicionar
              </Button>
            </div>
          </div>

          {/* Modules List */}
          <div className="space-y-4">
            {modules.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                Nenhum módulo adicionado. Comece criando um módulo acima.
              </div>
            ) : (
              <Accordion type="multiple" className="space-y-3">
                {modules.map((module, moduleIndex) => {
                  const Icon = getLessonIcon('video');
                  
                  return (
                    <AccordionItem 
                      key={module.id} 
                      value={`module-${module.id}`}
                      className="border border-slate-200 rounded-xl overflow-hidden"
                    >
                      <div className="bg-white">
                        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-slate-50">
                          <div className="flex items-center justify-between w-full pr-4">
                            <div className="flex items-center gap-3">
                              <GripVertical className="w-4 h-4 text-slate-400" />
                              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                <span className="text-blue-700 text-sm">{moduleIndex + 1}</span>
                              </div>
                              <div className="text-left">
                                <p className="text-slate-800">{module.title}</p>
                                <p className="text-xs text-slate-500">{module.lessons.length} aulas</p>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteModule(module.id);
                              }}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                          <div className="space-y-2">
                            {/* Lessons */}
                            {module.lessons.map((lesson) => {
                              const LessonIcon = getLessonIcon(lesson.type);
                              return (
                                <div
                                  key={lesson.id}
                                  className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
                                >
                                  <LessonIcon className="w-4 h-4 text-slate-600" />
                                  <div className="flex-1">
                                    <p className="text-sm text-slate-800">{lesson.title}</p>
                                    <p className="text-xs text-slate-500">{lesson.duration} • {lesson.type}</p>
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleDeleteLesson(module.id, lesson.id)}
                                    className="text-red-600 hover:text-red-700"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </Button>
                                </div>
                              );
                            })}

                            {/* Add Lesson Form */}
                            {editingLesson?.moduleId === module.id ? (
                              <LessonForm
                                onSave={(lesson) => handleAddLesson(module.id, lesson)}
                                onCancel={() => setEditingLesson(null)}
                              />
                            ) : (
                              <Button
                                variant="outline"
                                size="sm"
                                className="w-full mt-2"
                                onClick={() => setEditingLesson({ moduleId: module.id })}
                              >
                                <Plus className="w-4 h-4 mr-2" />
                                Adicionar Aula
                              </Button>
                            )}
                          </div>
                        </AccordionContent>
                      </div>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-between items-center pt-4 border-t">
            <p className="text-sm text-slate-600">
              Total: {modules.length} módulos • {modules.reduce((acc, m) => acc + m.lessons.length, 0)} aulas
            </p>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose}>
                Cancelar
              </Button>
              <Button
                onClick={handleSave}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                Salvar Alterações
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function LessonForm({ onSave, onCancel }: { onSave: (lesson: Lesson) => void; onCancel: () => void }) {
  const [lesson, setLesson] = useState<Omit<Lesson, 'id'>>({
    title: "",
    duration: "",
    completed: false,
    type: "video"
  });

  const handleSubmit = () => {
    if (lesson.title && lesson.duration) {
      onSave(lesson as Lesson);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <Label htmlFor="lesson-title">Título da Aula</Label>
          <Input
            id="lesson-title"
            placeholder="Ex: Introdução ao tema"
            value={lesson.title}
            onChange={(e) => setLesson({ ...lesson, title: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="lesson-duration">Duração</Label>
          <Input
            id="lesson-duration"
            placeholder="Ex: 15 min"
            value={lesson.duration}
            onChange={(e) => setLesson({ ...lesson, duration: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="lesson-type">Tipo</Label>
          <Select 
            value={lesson.type} 
            onValueChange={(value: 'video' | 'reading' | 'quiz' | 'exercise') => setLesson({ ...lesson, type: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="video">Vídeo</SelectItem>
              <SelectItem value="reading">Leitura</SelectItem>
              <SelectItem value="quiz">Quiz</SelectItem>
              <SelectItem value="exercise">Exercício</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex gap-2 justify-end">
        <Button variant="outline" size="sm" onClick={onCancel}>
          Cancelar
        </Button>
        <Button size="sm" onClick={handleSubmit} disabled={!lesson.title || !lesson.duration}>
          Adicionar
        </Button>
      </div>
    </div>
  );
}
