import { useState } from "react";
import { useApp } from "../../contexts/AppContext";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Plus, Trash2, Tag } from "lucide-react";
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

export function SubjectManagement() {
  const { subjects, addSubject, removeSubject, courses } = useApp();
  const [newSubject, setNewSubject] = useState("");
  const [deletingSubject, setDeletingSubject] = useState<string | null>(null);

  const handleAdd = () => {
    if (newSubject.trim() && !subjects.includes(newSubject.trim())) {
      addSubject(newSubject.trim());
      setNewSubject("");
    }
  };

  const handleDelete = (subject: string) => {
    const coursesWithSubject = courses.filter(c => c.subject === subject);
    if (coursesWithSubject.length === 0) {
      removeSubject(subject);
      setDeletingSubject(null);
    }
  };

  const getCourseCount = (subject: string) => {
    return courses.filter(c => c.subject === subject).length;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-slate-800 mb-1">Gerenciamento de Assuntos</h2>
        <p className="text-slate-600 text-sm">
          {subjects.length} {subjects.length === 1 ? 'assunto cadastrado' : 'assuntos cadastrados'}
        </p>
      </div>

      {/* Add Subject */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <h3 className="text-slate-800 mb-4">Adicionar Novo Assunto</h3>
        <div className="flex gap-3">
          <Input
            placeholder="Nome do assunto (ex: Teologia Sistemática)"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          />
          <Button 
            onClick={handleAdd}
            disabled={!newSubject.trim() || subjects.includes(newSubject.trim())}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Adicionar
          </Button>
        </div>
        {newSubject.trim() && subjects.includes(newSubject.trim()) && (
          <p className="text-red-600 text-sm mt-2">Este assunto já existe</p>
        )}
      </div>

      {/* Subjects List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
          {subjects.map((subject, index) => {
            const courseCount = getCourseCount(subject);
            const canDelete = courseCount === 0;

            return (
              <div
                key={index}
                className="border border-slate-200 rounded-xl p-4 hover:border-blue-300 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Tag className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-slate-800 truncate">{subject}</h4>
                      <p className="text-slate-500 text-sm">
                        {courseCount} {courseCount === 1 ? 'curso' : 'cursos'}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeletingSubject(subject)}
                    disabled={!canDelete}
                    className={`flex-shrink-0 ${canDelete ? 'text-slate-600 hover:text-red-600' : 'text-slate-300 cursor-not-allowed'}`}
                    title={canDelete ? 'Excluir assunto' : 'Não pode excluir: existem cursos usando este assunto'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-blue-800 text-sm">
          <strong>Dica:</strong> Você só pode excluir assuntos que não estão sendo usados por nenhum curso. Para excluir um assunto em uso, primeiro remova ou altere o assunto dos cursos relacionados.
        </p>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deletingSubject !== null} onOpenChange={() => setDeletingSubject(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir o assunto "{deletingSubject}"? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingSubject && handleDelete(deletingSubject)}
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
