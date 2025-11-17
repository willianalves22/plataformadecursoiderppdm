import { useState } from "react";
import { useApp } from "../../contexts/AppContext";
import { Button } from "../ui/button";
import { Plus, Pencil, Trash2, Search, ListVideo } from "lucide-react";
import { Input } from "../ui/input";
import { CourseFormDialog } from "./CourseFormDialog";
import { CourseLessonsDialog } from "./CourseLessonsDialog";
import { Course } from "../../types/course";
import { Badge } from "../ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";

export function CourseManagement() {
  const { courses, deleteCourse } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [managingLessonsCourse, setManagingLessonsCourse] = useState<Course | null>(null);
  const [deletingCourseId, setDeletingCourseId] = useState<number | null>(null);

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (course: Course) => {
    setEditingCourse(course);
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setEditingCourse(null);
    setIsDialogOpen(true);
  };

  const handleDelete = (courseId: number) => {
    deleteCourse(courseId);
    setDeletingCourseId(null);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingCourse(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-slate-800 mb-1">Gerenciamento de Cursos</h2>
          <p className="text-slate-600 text-sm">
            {courses.length} {courses.length === 1 ? 'curso cadastrado' : 'cursos cadastrados'}
          </p>
        </div>
        <Button onClick={handleAdd} className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Curso
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <Input
          placeholder="Pesquisar por nome, assunto ou instrutor..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-slate-700 text-sm">Curso</th>
                <th className="text-left px-6 py-4 text-slate-700 text-sm">Assunto</th>
                <th className="text-left px-6 py-4 text-slate-700 text-sm">Instrutor</th>
                <th className="text-left px-6 py-4 text-slate-700 text-sm">Categoria</th>
                <th className="text-left px-6 py-4 text-slate-700 text-sm">Nível</th>
                <th className="text-left px-6 py-4 text-slate-700 text-sm">Módulos/Aulas</th>
                <th className="text-right px-6 py-4 text-slate-700 text-sm">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredCourses.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    {searchQuery ? 'Nenhum curso encontrado' : 'Nenhum curso cadastrado'}
                  </td>
                </tr>
              ) : (
                filteredCourses.map((course) => {
                  const Icon = course.icon;
                  const moduleCount = course.modules?.length || 0;
                  const lessonCount = course.modules?.reduce((acc, m) => acc + m.lessons.length, 0) || 0;
                  
                  return (
                    <tr key={course.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 bg-gradient-to-br ${course.gradient} rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <span className="text-slate-800">{course.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                          {course.subject}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{course.instructor}</td>
                      <td className="px-6 py-4">
                        <Badge variant="outline">{course.category}</Badge>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{course.level}</td>
                      <td className="px-6 py-4 text-slate-600">
                        {moduleCount} módulos / {lessonCount} aulas
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setManagingLessonsCourse(course)}
                            className="text-slate-600 hover:text-purple-600"
                            title="Gerenciar Aulas"
                          >
                            <ListVideo className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(course)}
                            className="text-slate-600 hover:text-blue-600"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setDeletingCourseId(course.id)}
                            className="text-slate-600 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Course Form Dialog */}
      <CourseFormDialog
        open={isDialogOpen}
        onClose={handleCloseDialog}
        course={editingCourse}
      />

      {/* Course Lessons Dialog */}
      <CourseLessonsDialog
        course={managingLessonsCourse}
        open={managingLessonsCourse !== null}
        onClose={() => setManagingLessonsCourse(null)}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deletingCourseId !== null} onOpenChange={() => setDeletingCourseId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir este curso? Esta ação não pode ser desfeita e todos os usuários perderão acesso a ele.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingCourseId && handleDelete(deletingCourseId)}
              className="bg-red-600 hover:bg-red-700"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
