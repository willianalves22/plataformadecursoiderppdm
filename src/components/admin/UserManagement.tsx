import { useState } from "react";
import { useApp } from "../../contexts/AppContext";
import { Button } from "../ui/button";
import { Search, UserPlus, Key, Trash2 } from "lucide-react";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { UserAccessDialog } from "./UserAccessDialog";
import { UserFormDialog } from "./UserFormDialog";
import { User } from "../../types/user";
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

export function UserManagement() {
  const { users, courses, currentUser, deleteUser } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deletingUserId, setDeletingUserId] = useState<number | null>(null);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCourseTitle = (courseId: number) => {
    return courses.find(c => c.id === courseId)?.title || "Curso não encontrado";
  };

  const handleDelete = (userId: number) => {
    deleteUser(userId);
    setDeletingUserId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-slate-800 mb-1">Gerenciamento de Usuários</h2>
          <p className="text-slate-600 text-sm">
            {users.length} {users.length === 1 ? 'usuário cadastrado' : 'usuários cadastrados'}
          </p>
        </div>
        <Button 
          onClick={() => setIsFormOpen(true)}
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
        >
          <UserPlus className="w-4 h-4 mr-2" />
          Adicionar Usuário
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <Input
          placeholder="Pesquisar por nome ou email..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-all"
          >
            {/* User Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white">{user.name.charAt(0).toUpperCase()}</span>
                </div>
                <div>
                  <h3 className="text-slate-800">{user.name}</h3>
                  <p className="text-slate-500 text-sm">{user.email}</p>
                </div>
              </div>
            </div>

            {/* User Info */}
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Tipo:</span>
                <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                  {user.role === 'admin' ? 'Administrador' : 'Usuário'}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Cursos liberados:</span>
                <span className="text-slate-800">{user.courseAccess.length}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Membro desde:</span>
                <span className="text-slate-600">{new Date(user.enrolledDate).toLocaleDateString('pt-BR')}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Último acesso:</span>
                <span className="text-slate-600">{new Date(user.lastAccess).toLocaleDateString('pt-BR')}</span>
              </div>
            </div>

            {/* Course Access List */}
            {user.courseAccess.length > 0 && (
              <div className="mb-4">
                <p className="text-xs text-slate-600 mb-2">Acesso aos cursos:</p>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {user.courseAccess.map((courseId) => (
                    <div key={courseId} className="text-xs text-slate-700 bg-slate-50 rounded px-2 py-1 truncate">
                      • {getCourseTitle(courseId)}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setSelectedUser(user)}
              >
                <Key className="w-4 h-4 mr-2" />
                Acessos
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setDeletingUserId(user.id)}
                disabled={user.id === currentUser?.id}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          Nenhum usuário encontrado
        </div>
      )}

      {/* Dialogs */}
      <UserAccessDialog
        user={selectedUser}
        open={selectedUser !== null}
        onClose={() => setSelectedUser(null)}
      />

      <UserFormDialog
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deletingUserId !== null} onOpenChange={() => setDeletingUserId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir este usuário? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deletingUserId && handleDelete(deletingUserId)}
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
