import { createContext, useContext, useState, ReactNode } from "react";
import { Course } from "../types/course";
import { User } from "../types/user";
import { Book, Music, Users, GraduationCap, UserCheck, Megaphone, TrendingUp, Heart, Home, Globe } from "lucide-react";

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  courses: Course[];
  setCourses: (courses: Course[]) => void;
  users: User[];
  setUsers: (users: User[]) => void;
  subjects: string[];
  setSubjects: (subjects: string[]) => void;
  addSubject: (subject: string) => void;
  removeSubject: (subject: string) => void;
  addCourse: (course: Course) => void;
  updateCourse: (courseId: number, updates: Partial<Course>) => void;
  deleteCourse: (courseId: number) => void;
  updateUserAccess: (userId: number, courseIds: number[]) => void;
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (userId: number, updates: Partial<User>) => void;
  deleteUser: (userId: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialSubjects = [
  "Estudo Bíblico",
  "Ministério de Louvor",
  "Discipulado",
  "Escola Dominical",
  "Liderança Cristã",
  "Comunicação e Mídia",
  "Desenvolvimento Pessoal",
  "Jovens e Adolescentes",
  "Família e Casamento",
  "Missões e Evangelismo"
];

const initialCourses: Course[] = [
  {
    id: 1,
    title: "Estudo Bíblico para Iniciantes",
    category: "Formação",
    progress: 0,
    totalLessons: 8,
    gradient: "from-blue-400 to-blue-600",
    icon: Book,
    subject: "Estudo Bíblico",
    description: "Aprenda os fundamentos da Bíblia e desenvolva uma base sólida para sua fé cristã.",
    instructor: "Pastor João Silva",
    duration: "6 semanas",
    level: "Iniciante",
    modules: [
      {
        id: 1,
        title: "Introdução à Bíblia",
        lessons: [
          { id: 1, title: "O que é a Bíblia?", duration: "15 min", completed: false, type: "video" },
          { id: 2, title: "Como a Bíblia foi formada", duration: "20 min", completed: false, type: "video" },
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Introdução ao Ministério de Louvor",
    category: "Workshop",
    progress: 25,
    totalLessons: 6,
    gradient: "from-purple-400 to-purple-600",
    icon: Music,
    subject: "Ministério de Louvor",
    description: "Descubra como servir a Deus através da música e liderar outros em adoração genuína.",
    instructor: "Ana Paula Santos",
    duration: "4 semanas",
    level: "Iniciante",
    modules: [
      {
        id: 1,
        title: "Fundamentos da Adoração",
        lessons: [
          { id: 1, title: "O coração do adorador", duration: "18 min", completed: true, type: "video" },
          { id: 2, title: "Música na Bíblia", duration: "22 min", completed: true, type: "video" },
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Formação de Líderes",
    category: "Formação",
    progress: 60,
    totalLessons: 12,
    gradient: "from-indigo-400 to-indigo-600",
    icon: Users,
    subject: "Liderança Cristã",
    description: "Desenvolva habilidades de liderança baseadas em princípios bíblicos para servir melhor.",
    instructor: "Rev. Carlos Mendes",
    duration: "10 semanas",
    level: "Intermediário",
    modules: []
  },
  {
    id: 4,
    title: "Comunicação Cristã",
    category: "Curso Rápido",
    progress: 10,
    totalLessons: 5,
    gradient: "from-cyan-400 to-cyan-600",
    icon: Megaphone,
    subject: "Comunicação e Mídia",
    description: "Aprenda a comunicar sua fé de forma eficaz usando ferramentas modernas e digitais.",
    instructor: "Marcos Lima",
    duration: "3 semanas",
    level: "Iniciante",
    modules: []
  },
  {
    id: 5,
    title: "Workshop de Evangelismo",
    category: "Workshop",
    progress: 0,
    totalLessons: 4,
    gradient: "from-violet-400 to-violet-600",
    icon: Globe,
    subject: "Missões e Evangelismo",
    description: "Técnicas práticas e bíblicas para compartilhar o evangelho com confiança e amor.",
    instructor: "Missionária Paula Costa",
    duration: "2 semanas",
    level: "Todos os níveis",
    modules: []
  }
];

const initialUsers: User[] = [
  {
    id: 1,
    name: "Maria",
    email: "maria@igreja.com",
    role: "user",
    courseAccess: [1, 2, 3],
    enrolledDate: "2024-01-15",
    lastAccess: "2025-11-17"
  },
  {
    id: 2,
    name: "João Pedro",
    email: "joao@igreja.com",
    role: "user",
    courseAccess: [1, 4, 5],
    enrolledDate: "2024-02-20",
    lastAccess: "2025-11-16"
  },
  {
    id: 3,
    name: "Ana Carolina",
    email: "ana@igreja.com",
    role: "user",
    courseAccess: [2, 3],
    enrolledDate: "2024-03-10",
    lastAccess: "2025-11-15"
  },
  {
    id: 4,
    name: "Admin",
    email: "admin@igreja.com",
    role: "admin",
    courseAccess: [],
    enrolledDate: "2023-01-01",
    lastAccess: "2025-11-17"
  }
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [subjects, setSubjects] = useState<string[]>(initialSubjects);

  const login = (email: string, password: string) => {
    const user = users.find(u => u.email === email);
    if (user) {
      setCurrentUser(user);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  const addCourse = (course: Course) => {
    setCourses([...courses, { ...course, id: Math.max(...courses.map(c => c.id)) + 1 }]);
  };

  const updateCourse = (courseId: number, updates: Partial<Course>) => {
    setCourses(courses.map(c => c.id === courseId ? { ...c, ...updates } : c));
  };

  const deleteCourse = (courseId: number) => {
    setCourses(courses.filter(c => c.id !== courseId));
    setUsers(users.map(u => ({
      ...u,
      courseAccess: u.courseAccess.filter(id => id !== courseId)
    })));
  };

  const updateUserAccess = (userId: number, courseIds: number[]) => {
    setUsers(users.map(u => u.id === userId ? { ...u, courseAccess: courseIds } : u));
  };

  const addUser = (user: Omit<User, 'id'>) => {
    setUsers([...users, { ...user, id: Math.max(...users.map(u => u.id)) + 1 }]);
  };

  const updateUser = (userId: number, updates: Partial<User>) => {
    setUsers(users.map(u => u.id === userId ? { ...u, ...updates } : u));
  };

  const deleteUser = (userId: number) => {
    setUsers(users.filter(u => u.id !== userId));
  };

  const addSubject = (subject: string) => {
    setSubjects([...subjects, subject]);
  };

  const removeSubject = (subject: string) => {
    setSubjects(subjects.filter(s => s !== subject));
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        isAuthenticated,
        login,
        logout,
        courses,
        setCourses,
        users,
        setUsers,
        subjects,
        setSubjects,
        addSubject,
        removeSubject,
        addCourse,
        updateCourse,
        deleteCourse,
        updateUserAccess,
        addUser,
        updateUser,
        deleteUser
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}
