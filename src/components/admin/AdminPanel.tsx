import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { CourseManagement } from "./CourseManagement";
import { UserManagement } from "./UserManagement";
import { SubjectManagement } from "./SubjectManagement";
import { SubjectManagement } from "./SubjectManagement";
import { ArrowLeft, BookOpen, Users, Tag, Tag } from "lucide-react";
import { Button } from "../ui/button";

interface AdminPanelProps {
  onBack: () => void;
}

export function AdminPanel({ onBack }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState("courses");

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8">
      <Button 
        variant="ghost" 
        className="mb-6 text-slate-700 hover:text-slate-900"
        onClick={onBack}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar ao Painel
      </Button>

      <div className="mb-8">
        <h1 className="text-slate-800 mb-2">Painel Administrativo</h1>
        <p className="text-slate-600">Gerencie cursos, usuários, assuntos, assuntos e permissões da plataforma</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-white border border-slate-200 p-1">
          <TabsTrigger value="courses" className="gap-2">
            <BookOpen className="w-4 h-4" />
            Gerenciar Cursos
          </TabsTrigger>
          <TabsTrigger value="users" className="gap-2">
            <Users className="w-4 h-4" />
            Gerenciar Usuários
          </TabsTrigger>
          <TabsTrigger value="subjects" className="gap-2">
            <Tag className="w-4 h-4" />
            Gerenciar Assuntos
          </TabsTrigger>
          <TabsTrigger value="subjects" className="gap-2">
            <Tag className="w-4 h-4" />
            Gerenciar Assuntos
          </TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="mt-6">
          <CourseManagement />
        </TabsContent>

        <TabsContent value="users" className="mt-6">
          <UserManagement />
        </TabsContent>

        <TabsContent value="subjects" className="mt-6">
          <SubjectManagement />
        </TabsContent>

        <TabsContent value="subjects" className="mt-6">
          <SubjectManagement />
        </TabsContent>
      </Tabs>
    </div>
  );
}