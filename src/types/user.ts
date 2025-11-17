export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  avatar?: string;
  courseAccess: number[]; // IDs dos cursos que o usuário tem acesso
  enrolledDate: string;
  lastAccess: string;
}

export interface CourseAccess {
  userId: number;
  courseId: number;
  grantedDate: string;
  grantedBy: string;
}
