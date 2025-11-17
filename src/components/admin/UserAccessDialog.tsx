import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { useApp } from "../../contexts/AppContext";
import { User } from "../../types/user";
import { ScrollArea } from "../ui/scroll-area";

interface UserAccessDialogProps {
  user: User | null;
  open: boolean;
  onClose: () => void;
}

export function UserAccessDialog({ user, open, onClose }: UserAccessDialogProps) {
  const { courses, updateUserAccess } = useApp();
  const [selectedCourses, setSelectedCourses] = useState<number[]>([]);

  useEffect(() => {
    if (user) {
      setSelectedCourses(user.courseAccess);
    }
  }, [user]);

  const handleToggle = (courseId: number) => {
    setSelectedCourses(prev =>
      prev.includes(courseId)
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    );
  };

  const handleSelectAll = () => {
    if (selectedCourses.length === courses.length) {
      setSelectedCourses([]);
    } else {
      setSelectedCourses(courses.map(c => c.id));
    }
  };

  const handleSave = () => {
    if (user) {
      updateUserAccess(user.id, selectedCourses);
      onClose();
    }
  };

  if (!user) return null;

  const Icon = courses[0]?.icon;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Gerenciar Acessos - {user.name}</DialogTitle>
          <p className="text-sm text-slate-600">
            Selecione os cursos que este usuário pode acessar
          </p>
        </DialogHeader>

        <div className="space-y-4">
          {/* Stats */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="text-sm text-slate-600">Cursos selecionados</p>
              <p className="text-2xl text-slate-800">{selectedCourses.length}</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleSelectAll}>
              {selectedCourses.length === courses.length ? 'Desmarcar Todos' : 'Selecionar Todos'}
            </Button>
          </div>

          {/* Course List */}
          <ScrollArea className="h-[400px] rounded-lg border border-slate-200 p-4">
            <div className="space-y-3">
              {courses.map((course) => {
                const CourseIcon = course.icon;
                return (
                  <div
                    key={course.id}
                    className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                      selectedCourses.includes(course.id)
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                    onClick={() => handleToggle(course.id)}
                  >
                    <Checkbox
                      id={`course-${course.id}`}
                      checked={selectedCourses.includes(course.id)}
                      onCheckedChange={() => handleToggle(course.id)}
                    />
                    <div className={`w-12 h-12 bg-gradient-to-br ${course.gradient} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <CourseIcon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Label
                        htmlFor={`course-${course.id}`}
                        className="text-slate-800 cursor-pointer block truncate"
                      >
                        {course.title}
                      </Label>
                      <p className="text-xs text-slate-500 truncate">{course.subject} • {course.category}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t">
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
      </DialogContent>
    </Dialog>
  );
}
