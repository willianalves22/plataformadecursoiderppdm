import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { useApp } from "../contexts/AppContext";

interface FilterSidebarProps {
  selectedSubjects: string[];
  onSubjectToggle: (subject: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function FilterSidebar({ 
  selectedSubjects, 
  onSubjectToggle, 
  searchQuery, 
  onSearchChange 
}: FilterSidebarProps) {
  const { subjects } = useApp();

  return (
    <aside className="w-80 flex-shrink-0 hidden lg:block">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 sticky top-24">
        <h3 className="text-slate-800 mb-4">Filtros</h3>
        
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input 
            placeholder="Pesquisar cursos..." 
            className="pl-10 border-slate-300"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Subjects */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-slate-700">Assuntos</h4>
            {selectedSubjects.length > 0 && (
              <button
                onClick={() => selectedSubjects.forEach(s => onSubjectToggle(s))}
                className="text-blue-600 text-sm hover:text-blue-700"
              >
                Limpar
              </button>
            )}
          </div>
          <div className="space-y-3 max-h-[500px] overflow-y-auto">
            {subjects.map((subject, index) => (
              <div key={index} className="flex items-center gap-3">
                <Checkbox 
                  id={`subject-${index}`} 
                  checked={selectedSubjects.includes(subject)}
                  onCheckedChange={() => onSubjectToggle(subject)}
                />
                <Label 
                  htmlFor={`subject-${index}`}
                  className="text-slate-600 cursor-pointer hover:text-slate-800 transition-colors"
                >
                  {subject}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
