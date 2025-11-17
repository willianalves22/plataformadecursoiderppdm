import { useApp } from "../../contexts/AppContext";
import { Users, MessageCircle, Heart, Share2 } from "lucide-react";
import { Button } from "../ui/button";

export function Community() {
  const { currentUser, users } = useApp();

  if (!currentUser) return null;

  const posts = [
    {
      id: 1,
      author: "João Pedro",
      date: "Há 2 horas",
      content: "Acabei de concluir o curso de Estudo Bíblico! Muito edificante e transformador. Recomendo para todos!",
      likes: 15,
      comments: 3
    },
    {
      id: 2,
      author: "Ana Carolina",
      date: "Há 5 horas",
      content: "Alguém mais fazendo o curso de Liderança? Gostaria de trocar experiências sobre o módulo 2.",
      likes: 8,
      comments: 7
    },
    {
      id: 3,
      author: "Maria",
      date: "Ontem",
      content: "O curso de Ministério de Louvor está me ajudando muito! As aulas sobre adoração são incríveis.",
      likes: 22,
      comments: 5
    }
  ];

  const activeMembers = users.filter(u => u.role === 'user').slice(0, 6);

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-slate-800 mb-2">Comunidade</h1>
        <p className="text-slate-600">Conecte-se com outros membros e compartilhe sua jornada</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
          {/* Create Post */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white">{currentUser.name.charAt(0)}</span>
              </div>
              <button className="flex-1 text-left px-4 py-3 bg-slate-50 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors">
                Compartilhe suas experiências...
              </button>
            </div>
          </div>

          {/* Posts */}
          {posts.map(post => (
            <div key={post.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white">{post.author.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-slate-800">{post.author}</h3>
                  <p className="text-slate-500 text-sm">{post.date}</p>
                </div>
              </div>
              
              <p className="text-slate-700 mb-4">{post.content}</p>

              <div className="flex items-center gap-6 pt-4 border-t border-slate-200">
                <Button variant="ghost" size="sm" className="text-slate-600 hover:text-red-600">
                  <Heart className="w-4 h-4 mr-2" />
                  {post.likes}
                </Button>
                <Button variant="ghost" size="sm" className="text-slate-600 hover:text-blue-600">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {post.comments}
                </Button>
                <Button variant="ghost" size="sm" className="text-slate-600 hover:text-green-600">
                  <Share2 className="w-4 h-4 mr-2" />
                  Compartilhar
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Community Stats */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-slate-800">Comunidade</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-600 text-sm">Membros ativos</span>
                <span className="text-slate-800">{users.filter(u => u.role === 'user').length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 text-sm">Posts esta semana</span>
                <span className="text-slate-800">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 text-sm">Cursos disponíveis</span>
                <span className="text-slate-800">5</span>
              </div>
            </div>
          </div>

          {/* Active Members */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-slate-800 mb-4">Membros Ativos</h3>
            <div className="space-y-3">
              {activeMembers.map(member => (
                <div key={member.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">{member.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-800 text-sm">{member.name}</p>
                    <p className="text-slate-500 text-xs">{member.courseAccess.length} cursos</p>
                  </div>
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
            <h3 className="mb-2">Precisa de ajuda?</h3>
            <p className="text-blue-100 text-sm mb-4">
              Entre em contato com nossa equipe de suporte
            </p>
            <Button variant="secondary" size="sm" className="w-full">
              Falar com Suporte
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
