import { CourseCard } from "./CourseCard";
import { Button } from "./ui/button";
import { Book } from "lucide-react";
import { Course } from "../types/course";
import { useMemo } from "react";
import { useApp } from "../contexts/AppContext";

interface CourseGridProps {
  selectedSubjects: string[];
  searchQuery: string;
  onCourseClick: (course: Course) => void;
}

export function CourseGrid({ selectedSubjects, searchQuery, onCourseClick }: CourseGridProps) {
  const { courses: allCourses, currentUser } = useApp();

  // Filter courses based on user access
  const userCourses = useMemo(() => {
    if (currentUser.role === 'admin') {
      return allCourses; // Admins see all courses
    }
    return allCourses.filter(course => currentUser.courseAccess.includes(course.id));
  }, [allCourses, currentUser]);

  // Filter courses based on selected subjects and search query
  const filteredCourses = useMemo(() => {
    return userCourses.filter(course => {
      // Filter by selected subjects
      const matchesSubject = selectedSubjects.length === 0 || 
        selectedSubjects.includes(course.subject);
      
      // Filter by search query
      const matchesSearch = searchQuery === "" || 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesSubject && matchesSearch;
    });
  }, [userCourses, selectedSubjects, searchQuery]);

  return (
    <div className="flex-1">
      <div className="mb-6">
        <h2 className="text-slate-800 mb-2">Meus Cursos</h2>
        <p className="text-slate-600">
          {filteredCourses.length === userCourses.length 
            ? "Continue sua jornada de aprendizado"
            : `${filteredCourses.length} ${filteredCourses.length === 1 ? 'curso encontrado' : 'cursos encontrados'}`
          }
        </p>
      </div>

      {filteredCourses.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard 
                key={course.id} 
                {...course} 
                onClick={() => onCourseClick(course)}
              />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button 
              variant="outline" 
              className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8"
            >
              Ver mais
            </Button>
          </div>
        </>
      ) : (
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Book className="w-10 h-10 text-slate-400" />
          </div>
          <h3 className="text-slate-700 mb-2">Nenhum curso encontrado</h3>
          <p className="text-slate-500">Tente ajustar seus filtros ou busca</p>
        </div>
      )}
    </div>
  );
}