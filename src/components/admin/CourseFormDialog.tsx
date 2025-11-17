import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useApp } from "../../contexts/AppContext";
import { Course } from "../../types/course";
import { Book, Music, Users, GraduationCap, UserCheck, Megaphone, TrendingUp, Heart, Home, Globe } from "lucide-react";

interface CourseFormDialogProps {
  open: boolean;
  onClose: () => void;
  course: Course | null;
}

const iconOptions = [
  { name: "Book", icon: Book, value: "Book" },
  { name: "Music", icon: Music, value: "Music" },
  { name: "Users", icon: Users, value: "Users" },
  { name: "GraduationCap", icon: GraduationCap, value: "GraduationCap" },
  { name: "UserCheck", icon: UserCheck, value: "UserCheck" },
  { name: "Megaphone", icon: Megaphone, value: "Megaphone" },
  { name: "TrendingUp", icon: TrendingUp, value: "TrendingUp" },
  { name: "Heart", icon: Heart, value: "Heart" },
  { name: "Home", icon: Home, value: "Home" },
  { name: "Globe", icon: Globe, value: "Globe" },
];

const gradientOptions = [
  { name: "Azul", value: "from-blue-400 to-blue-600" },
  { name: "Roxo", value: "from-purple-400 to-purple-600" },
  { name: "Índigo", value: "from-indigo-400 to-indigo-600" },
  { name: "Ciano", value: "from-cyan-400 to-cyan-600" },
  { name: "Violeta", value: "from-violet-400 to-violet-600" },
  { name: "Azul-Roxo", value: "from-blue-500 to-purple-600" },
  { name: "Roxo-Rosa", value: "from-purple-500 to-pink-600" },
  { name: "Amarelo-Laranja", value: "from-amber-400 to-orange-600" },
  { name: "Rosa", value: "from-rose-400 to-pink-600" },
  { name: "Verde-Ciano", value: "from-teal-400 to-cyan-600" },
];

export function CourseFormDialog({ open, onClose, course }: CourseFormDialogProps) {
  const { addCourse, updateCourse, subjects } = useApp();
  
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    description: "",
    instructor: "",
    category: "Formação",
    level: "Iniciante",
    duration: "",
    totalLessons: 0,
    gradient: "from-blue-400 to-blue-600",
    iconName: "Book",
  });

  useEffect(() => {
    if (course) {
      const iconName = iconOptions.find(opt => opt.icon === course.icon)?.value || "Book";
      setFormData({
        title: course.title,
        subject: course.subject,
        description: course.description,
        instructor: course.instructor,
        category: course.category,
        level: course.level,
        duration: course.duration,
        totalLessons: course.totalLessons,
        gradient: course.gradient,
        iconName: iconName,
      });
    } else {
      setFormData({
        title: "",
        subject: "",
        description: "",
        instructor: "",
        category: "Formação",
        level: "Iniciante",
        duration: "",
        totalLessons: 0,
        gradient: "from-blue-400 to-blue-600",
        iconName: "Book",
      });
    }
  }, [course, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedIcon = iconOptions.find(opt => opt.value === formData.iconName)?.icon || Book;
    
    const courseData: Omit<Course, "id"> = {
      ...formData,
      icon: selectedIcon,
      progress: course?.progress || 0,
      modules: course?.modules || [],
    };

    if (course) {
      updateCourse(course.id, courseData);
    } else {
      addCourse(courseData as Course);
    }

    onClose();
  };

  const SelectedIcon = iconOptions.find(opt => opt.value === formData.iconName)?.icon || Book;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {course ? "Editar Curso" : "Adicionar Novo Curso"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Preview */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <p className="text-xs text-slate-600 mb-2">Prévia do Card</p>
            <div className={`h-24 bg-gradient-to-br ${formData.gradient} rounded-lg flex items-center justify-center`}>
              <SelectedIcon className="w-12 h-12 text-white/90" />
            </div>
            <p className="mt-2 text-sm text-slate-800 truncate">{formData.title || "Título do curso"}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label htmlFor="title">Título do Curso *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Ex: Estudo Bíblico para Iniciantes"
                required
              />
            </div>

            <div>
              <Label htmlFor="subject">Assunto *</Label>
              <Select value={formData.subject} onValueChange={(value) => setFormData({ ...formData, subject: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o assunto" />
                </SelectTrigger>
                <SelectContent>
                  {subjects.map(subject => (
                    <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="category">Categoria *</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Formação">Formação</SelectItem>
                  <SelectItem value="Workshop">Workshop</SelectItem>
                  <SelectItem value="Curso Rápido">Curso Rápido</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2">
              <Label htmlFor="description">Descrição *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Descreva o conteúdo e objetivos do curso..."
                rows={3}
                required
              />
            </div>

            <div>
              <Label htmlFor="instructor">Instrutor *</Label>
              <Input
                id="instructor"
                value={formData.instructor}
                onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                placeholder="Nome do instrutor"
                required
              />
            </div>

            <div>
              <Label htmlFor="level">Nível *</Label>
              <Select value={formData.level} onValueChange={(value) => setFormData({ ...formData, level: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Iniciante">Iniciante</SelectItem>
                  <SelectItem value="Intermediário">Intermediário</SelectItem>
                  <SelectItem value="Avançado">Avançado</SelectItem>
                  <SelectItem value="Todos os níveis">Todos os níveis</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="duration">Duração *</Label>
              <Input
                id="duration"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="Ex: 6 semanas"
                required
              />
            </div>

            <div>
              <Label htmlFor="totalLessons">Total de Aulas *</Label>
              <Input
                id="totalLessons"
                type="number"
                min="1"
                value={formData.totalLessons}
                onChange={(e) => setFormData({ ...formData, totalLessons: parseInt(e.target.value) || 0 })}
                required
              />
            </div>

            <div>
              <Label htmlFor="gradient">Cor do Card *</Label>
              <Select value={formData.gradient} onValueChange={(value) => setFormData({ ...formData, gradient: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {gradientOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="icon">Ícone *</Label>
              <Select value={formData.iconName} onValueChange={(value) => setFormData({ ...formData, iconName: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {iconOptions.map(option => {
                    const Icon = option.icon;
                    return (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4" />
                          {option.name}
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
              {course ? "Salvar Alterações" : "Criar Curso"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}