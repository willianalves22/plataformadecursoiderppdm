import { Bell, User, Settings, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { useApp } from "../contexts/AppContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface HeaderProps {
  onAdminToggle: () => void;
  onPageChange: (page: 'dashboard' | 'courses' | 'journey' | 'community') => void;
  currentPage?: string;
}

export function Header({ onAdminToggle, onPageChange, currentPage = 'dashboard' }: HeaderProps) {
  const { currentUser, logout } = useApp();

  if (!currentUser) return null;

  const menuItems = [
    { label: "Meu Painel", page: 'dashboard' as const },
    { label: "Meus Cursos", page: 'courses' as const },
    { label: "Minha Jornada", page: 'journey' as const },
    { label: "Comunidade", page: 'community' as const }
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1600px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onPageChange('dashboard')}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white">✝</span>
            </div>
            <div>
              <h2 className="text-slate-800">Plataforma de Ensino</h2>
              <p className="text-slate-500 text-sm">Igreja Comunidade</p>
            </div>
          </div>

          {/* Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => onPageChange(item.page)}
                className={`text-slate-700 hover:text-blue-600 transition-colors ${
                  currentPage === item.page ? "text-blue-600" : ""
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {currentUser.role === 'admin' && (
              <Button 
                variant="ghost" 
                size="icon"
                onClick={onAdminToggle}
                title="Painel Administrativo"
              >
                <Settings className="w-5 h-5 text-slate-600" />
              </Button>
            )}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger>
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
                  <User className="w-5 h-5 text-white" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-2">
                  <p className="text-sm">{currentUser.name}</p>
                  <p className="text-xs text-slate-500">{currentUser.email}</p>
                  {currentUser.role === 'admin' && (
                    <span className="inline-block mt-1 px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded">
                      Administrador
                    </span>
                  )}
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
