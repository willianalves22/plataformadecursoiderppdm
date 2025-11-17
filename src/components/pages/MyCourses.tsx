import { useState } from "react";
import { useApp } from "../../contexts/AppContext";
import { Course } from "../../types/course";
import { CourseCard } from "../CourseCard";
import { FilterSidebar } from "../FilterSidebar";

interface MyCoursesProps {
  onCourseClick: (course: Course) => void;
}

export function MyCourses({ onCourseClick }: MyCoursesProps) {
  const { currentUser, courses: allCourses } = useApp();
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  if (!currentUser) return null;

  const userCourses = currentUser.role === 'admin' 
    ? allCourses 
    : allCourses.filter(c => currentUser.courseAccess.includes(c.id));

  const filteredCourses = userCourses.filter(course => {
    const matchesSubject = selectedSubjects.length === 0 || selectedSubjects.includes(course.subject);
    const matchesSearch = searchQuery === "" || 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const handleSubjectToggle = (subject: string) => {
    setSelectedSubjects(prev => 
      prev.includes(subject) ? prev.filter(s => s !== subject) : [...prev, subject]
    );
  };

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-slate-800 mb-2">Meus Cursos</h1>
        <p className="text-slate-600">Todos os cursos disponíveis para você</p>
      </div>

      <div className="flex gap-8">
        <FilterSidebar 
          selectedSubjects={selectedSubjects}
          onSubjectToggle={handleSubjectToggle}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        
        <div className="flex-1">
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCourses.map(course => (
                <CourseCard 
                  key={course.id} 
                  {...course}
                  onClick={() => onCourseClick(course)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-slate-500">Nenhum curso encontrado</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
