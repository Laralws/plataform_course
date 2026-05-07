/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Library, 
  PlayCircle, 
  Settings, 
  LogOut, 
  ChevronRight, 
  CheckCircle2, 
  Trophy, 
  Brain, 
  CreditCard,
  X,
  Menu,
  LucideIcon,
  Users,
  TrendingUp,
  ShieldCheck,
  Zap,
  EyeOff,
  Eye,
  Search,
  BarChart3,
  Upload,
  Lock
} from 'lucide-react';
import { MOCK_COURSES, MOCK_PLANS, MOCK_USERS, MOCK_FINANCIAL, MOTIVATIONAL_QUOTES, Course, Plan, Lesson, User } from './data/mock';

const LOGO_URL = "/lg.png";

type View = 'login' | 'dashboard' | 'plans' | 'player' | 'admin' | 'profile';
type AdminTab = 'overview' | 'users' | 'financial' | 'upload';

// --- Shared Components ---

const GoldButton = ({ 
  children, 
  onClick, 
  className = "", 
  variant = "filled" 
}: { 
  children: React.ReactNode; 
  onClick?: () => void; 
  className?: string;
  variant?: "filled" | "outline";
}) => (
  <motion.button
    whileHover={{ scale: 1.02, brightness: 1.1 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`
      relative px-6 py-3 rounded-md font-bold tracking-widest text-sm uppercase transition-all duration-300
      ${variant === "filled" 
        ? "gold-gradient text-dark-blue shadow-[0_0_20px_rgba(212,175,55,0.3)]" 
        : "border border-gold text-gold hover:bg-gold/10"}
      ${className}
    `}
  >
    {children}
  </motion.button>
);

const Navbar = ({ 
  setView, 
  currentView,
  user,
  setActiveAdminTab,
  activeAdminTab,
  theme
}: { 
  setView: (v: View) => void; 
  currentView: View;
  user: User | null;
  setActiveAdminTab: (t: AdminTab) => void;
  activeAdminTab: AdminTab;
  theme: 'light' | 'dark';
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const NavItem = ({ icon: Icon, label, view, adminTab }: { icon: LucideIcon; label: string; view: View; adminTab?: AdminTab }) => {
    const isActive = view === 'admin' 
      ? (currentView === 'admin' && activeAdminTab === adminTab)
      : (currentView === view);

    return (
      <button
        onClick={() => { 
          setView(view); 
          if (adminTab) setActiveAdminTab(adminTab);
          setIsOpen(false); 
        }}
        className={`
          sidebar-item group
          ${isActive ? "text-gold bg-gold/10" : theme === 'dark' ? "text-gray-500 hover:text-white hover:bg-white/5" : "text-gray-500 hover:text-dark-blue hover:bg-slate-100"}
        `}
      >
        {isActive && (
          <motion.div 
            layoutId="nav-active"
            className="absolute left-0 w-1 h-2/3 top-1/6 bg-gold rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)]"
          />
        )}
        <Icon size={18} className={`mr-4 transition-colors ${isActive ? "text-gold" : "group-hover:text-gold"}`} />
        <span className="text-[11px] font-medium tracking-wide">{label}</span>
      </button>
    );
  };

  return (
    <>
      {/* Mobile Trigger */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-[100] p-3 glass rounded-full text-gold"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className={`
        fixed left-0 top-0 h-full w-64 border-r border-white/10 flex flex-col z-[90] 
        transition-transform duration-500 ease-in-out lg:translate-x-0 overflow-hidden
        ${theme === 'dark' ? 'bg-[#111e4d]' : 'bg-white border-slate-200'}
        ${isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"}
      `}>
        {/* Subtle Geometric Background Elements */}
        {theme === 'dark' && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-12 -left-12 w-48 h-48 border border-gold/10 rotate-12 rounded-[2rem] bg-gold/[0.02]" />
            <div className="absolute top-1/3 -right-24 w-64 h-64 border border-gold/5 -rotate-12 rounded-[3.5rem] bg-gold/[0.01]" />
            <div className="absolute -bottom-16 left-8 w-44 h-44 border border-gold/10 rotate-45 rounded-[2rem] bg-gold/[0.02]" />
            <div className="absolute top-[15%] left-[60%] w-4 h-4 rounded-full bg-gold/10 blur-[1px]" />
            <div className="absolute top-[65%] left-[20%] w-2 h-2 rounded-full bg-gold/5" />
          </div>
        )}

        <div className="p-8 flex flex-col items-center border-b border-white/5 relative z-10">
          <div className="w-32 h-32 relative flex items-center justify-center">
            <img src={LOGO_URL} className="w-full h-full object-contain relative z-10" alt="Logo" />
          </div>
        </div>

        <nav className="flex-1 py-8 overflow-y-auto no-scrollbar">
          {user?.role === 'admin' ? (
            <>
              <NavItem icon={LayoutDashboard} label="Resumo" view="admin" adminTab="overview" />
              <NavItem icon={Users} label="Gestão Usuários" view="admin" adminTab="users" />
              <NavItem icon={TrendingUp} label="Financeiro" view="admin" adminTab="financial" />
              <NavItem icon={Upload} label="Conteúdo" view="admin" adminTab="upload" />
            </>
          ) : (
            <>
              <NavItem icon={LayoutDashboard} label="Dashboard" view="dashboard" />
              <NavItem icon={Library} label="Conteúdos" view="dashboard" />
              <NavItem icon={ShieldCheck} label="Assinaturas" view="plans" />
            </>
          )}
          <NavItem icon={Settings} label="Meu Perfil" view="profile" />
        </nav>

        <div className="p-8 mt-auto border-t border-white/5 bg-white/[0.01]">
          <div className="mb-6 flex gap-3 items-center">
             <div className="w-8 h-8 rounded-lg gold-gradient p-[1px] shrink-0">
                <div className="w-full h-full bg-[#0c1b48] rounded-lg overflow-hidden flex items-center justify-center">
                   {user?.avatar ? (
                     <img src={user.avatar} className="w-full h-full object-cover" alt="" />
                   ) : (
                     <span className="text-[10px] font-bold text-gold">{user?.name.charAt(0)}</span>
                   )}
                </div>
             </div>
             <div className="min-w-0">
                <p className={`text-[12px] font-medium truncate ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{user?.name}</p>
                <p className="text-[8px] text-gray-500 tracking-wide">{user?.role === 'admin' ? 'Supervisão' : 'Membro Elite'}</p>
             </div>
          </div>
          <button 
            onClick={() => setView('login')}
            className="flex items-center gap-3 text-gray-500 hover:text-red-400 transition-colors text-[11px] font-medium tracking-wide"
          >
            <LogOut size={14} />
            <span>Encerrar Sessão</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-[80]"
        />
      )}
    </>
  );
};

// --- Views ---

const LoginView = ({ onLogin, onShowPlans }: { onLogin: (email: string) => void; onShowPlans: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  return (
    <div className="flex min-h-screen relative overflow-hidden bg-[#0c1b48]">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/10 blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none opacity-40" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full -translate-x-1/4 translate-y-1/4 pointer-events-none opacity-30" />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row z-10 max-w-7xl mx-auto w-full">
        {/* Branding (Hidden on small) */}
        <div className="hidden lg:flex flex-1 flex-col items-start justify-center pl-12 xl:pl-20 h-screen overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl"
          >
            <div className="mb-4">
               <img src={LOGO_URL} className="w-64 h-64 xl:w-72 xl:h-72 object-contain" alt="Logo" />
            </div>
            <h2 className="text-4xl xl:text-6xl font-display font-medium tracking-tighter leading-[1.1] mb-4 text-white">
              A mente domina <br />
              <span className="gold-text-gradient">o resultado.</span>
            </h2>
            <p className="text-gray-400 text-sm xl:text-base leading-relaxed max-w-sm">
              Acesse a plataforma de treinamento mental mais completa do Brasil. Forje sua resiliência e alcance sua melhor performance.
            </p>
          </motion.div>
        </div>

        {/* Form Side */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-10 xl:p-16 h-screen">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-sm glass rounded-3xl p-7 xl:p-8 border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]"
          >
            <div className="mb-8 text-center lg:text-left">
              <h1 className="text-2xl xl:text-3xl font-display font-medium mb-1 tracking-tight text-white">Bem-vindo</h1>
              <p className="text-gray-500 text-xs xl:text-sm">Entre com suas credenciais de elite</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(email); }}>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Email</label>
                <div className="relative">
                   <input 
                    type="email" 
                    placeholder="atleta@exemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 outline-none focus:border-gold/50 transition-all text-sm text-white placeholder:text-gray-600"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Senha</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 outline-none focus:border-gold/50 transition-all text-sm text-white placeholder:text-gray-600"
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              
              <button className="w-full py-4 gold-gradient rounded-xl text-dark-blue font-bold text-xs uppercase tracking-[0.2em] shadow-lg shadow-gold/10 hover:shadow-gold/20 transition-all active:scale-[0.98]">
                Acessar Plataforma
              </button>
            </form>

            <div className="mt-8 flex flex-col items-center">
              <div className="w-full flex items-center gap-4 mb-6">
                <div className="flex-1 h-[1px] bg-white/5" />
                <span className="text-[9px] text-gray-600 uppercase tracking-widest font-bold">ou use demo</span>
                <div className="flex-1 h-[1px] bg-white/5" />
              </div>

              <button 
                onClick={() => setShowDemo(!showDemo)}
                className="w-full py-3 border border-white/10 rounded-xl text-gray-400 font-medium text-xs hover:bg-white/5 transition-all mb-4"
              >
                {showDemo ? "Ocultar Contas" : "Explorar Contas de Teste"}
              </button>

              <AnimatePresence>
                {showDemo && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden w-full space-y-2"
                  >
                    {MOCK_USERS.map(u => (
                      <button 
                        key={u.id}
                        onClick={() => onLogin(u.email)}
                        className="w-full p-4 bg-white/[0.02] rounded-xl text-left border border-white/5 hover:border-gold/30 transition-all group"
                      >
                         <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-dark-blue font-bold text-[10px]">
                               {u.name.charAt(0)}
                            </div>
                            <div>
                               <p className="text-[11px] font-bold text-white group-hover:text-gold transition-colors">{u.name}</p>
                               <p className="text-[9px] text-gray-500 uppercase tracking-tighter">{u.email}</p>
                            </div>
                         </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-12 text-center">
              <p className="text-gray-500 text-xs">
                Ainda não é membro? {' '}
                <button onClick={onShowPlans} className="text-gold hover:underline font-bold transition-all uppercase tracking-widest text-[10px] ml-1">Consultar Planos</button>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const AdminDashboardView = ({ activeTab, setActiveTab, theme }: { activeTab: AdminTab; setActiveTab: (t: AdminTab) => void; theme: 'light' | 'dark' }) => {
  const [courses, setCourses] = useState(MOCK_COURSES);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [managedCourse, setManagedCourse] = useState<Course | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  
  const users = MOCK_USERS.filter(u => u.role !== 'admin');
  const quote = MOTIVATIONAL_QUOTES[0];

  const handleDeleteCourse = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (confirm("Tem certeza que deseja excluir esta trilha e todos os seus vídeos?")) {
      setCourses(courses.filter(c => c.id !== id));
      if (managedCourse?.id === id) setManagedCourse(null);
    }
  };

  const handleEditCourse = (course: Course, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setEditingCourse(course);
    setActiveTab('upload');
  };

  const handleDeleteLesson = (courseId: string, lessonId: number) => {
    if (confirm("Deseja remover este vídeo desta trilha?")) {
      const updatedCourses = courses.map(c => {
        if (c.id === courseId) {
          return {
            ...c,
            lessons: c.lessons.filter(l => l.id !== lessonId)
          };
        }
        return c;
      });
      setCourses(updatedCourses);
      const updatedManaged = updatedCourses.find(c => c.id === courseId);
      if (updatedManaged) setManagedCourse(updatedManaged);
    }
  };

  const handleRenameLesson = (courseId: string, lessonId: number, currentTitle: string) => {
    const newTitle = prompt("Novo título para o vídeo:", currentTitle);
    if (newTitle && newTitle !== currentTitle) {
      const updatedCourses = courses.map(c => {
        if (c.id === courseId) {
          return {
            ...c,
            lessons: c.lessons.map(l => l.id === lessonId ? { ...l, title: newTitle } : l)
          };
        }
        return c;
      });
      setCourses(updatedCourses);
      const updatedManaged = updatedCourses.find(c => c.id === courseId);
      if (updatedManaged) setManagedCourse(updatedManaged);
    }
  };

  const SummaryView = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Admin Welcome & Quote */}
      <div className="flex flex-col xl:flex-row gap-8 items-stretch mb-4">
        <div className={`flex-1 glass p-10 rounded-[32px] border flex flex-col justify-center ${theme === 'dark' ? 'border-white/10 bg-white/[0.01]' : 'bg-white border-slate-200 shadow-sm'}`}>
           <h2 className={`text-3xl font-display font-medium mb-2 tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Olá, <span className="gold-text-gradient">Administrador</span></h2>
           <p className="text-[10px] text-gray-500 uppercase tracking-[0.4em] font-bold">Gestão Estratégica & Governança</p>
        </div>
        <div className={`xl:w-1/2 glass p-8 rounded-[32px] border bg-gold/5 flex flex-col justify-center shadow-[inset_0_0_40px_rgba(212,175,55,0.02)] ${theme === 'dark' ? 'border-white/10 border-gold/20' : 'border-gold/30'}`}>
           <div className="flex items-center justify-between mb-4">
             <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Frase do Dia</p>
             <Brain size={16} className="text-gold opacity-50" />
           </div>
           <p className={`text-lg font-display italic leading-relaxed font-medium ${theme === 'dark' ? 'text-white/90' : 'text-slate-800'}`}>"{quote.text}"</p>
           <p className="text-[10px] text-gray-500 uppercase mt-4 tracking-[0.3em] font-bold text-right">— {quote.author}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className={`glass p-8 rounded-3xl border-white/10 relative overflow-hidden group ${theme === 'dark' ? '' : 'bg-slate-50 border-slate-200'}`}>
          <div className="absolute top-0 right-0 p-6 opacity-[0.05] group-hover:rotate-12 transition-transform">
             <Users size={80} />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Total Atletas</p>
          <p className={`text-4xl font-display font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{users.length}</p>
        </div>
        <div className={`glass p-8 rounded-3xl border-white/10 relative overflow-hidden group ${theme === 'dark' ? '' : 'bg-slate-50 border-slate-200'}`}>
          <div className="absolute top-0 right-0 p-6 opacity-[0.05] group-hover:rotate-12 transition-transform">
             <TrendingUp size={80} />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Faturamento</p>
          <p className={`text-4xl font-display font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>R$ 14.2k</p>
        </div>
        <div className={`glass p-8 rounded-3xl border-white/10 relative overflow-hidden group ${theme === 'dark' ? '' : 'bg-slate-50 border-slate-200'}`}>
           <Zap size={80} className="absolute top-0 right-0 p-6 opacity-[0.05]" />
           <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Engajamento</p>
           <p className={`text-4xl font-display font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>84%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="glass p-8 rounded-3xl border-white/10">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Recentes</h3>
               <button onClick={() => setActiveTab('users')} className="text-[10px] font-bold text-gold uppercase tracking-widest hover:underline">Ver Gestão</button>
            </div>
            <div className="space-y-4">
              {users.slice(0, 3).map(u => (
                <div key={u.id} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-dark-blue font-bold text-xs">{u.name.charAt(0)}</div>
                      <span className={`text-xs font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{u.name}</span>
                   </div>
                   <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 bg-green-500/10 text-green-400 rounded-full">{u.status}</span>
                </div>
              ))}
            </div>
         </div>
         <div className="glass p-8 rounded-3xl border-white/10">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Financeiro</h3>
               <button onClick={() => setActiveTab('financial')} className="text-[10px] font-bold text-gold uppercase tracking-widest hover:underline">Ver Detalhes</button>
            </div>
            <div className="h-40 flex items-end gap-2 px-2 pb-2">
               {[40, 70, 45, 90, 65, 80].map((h, i) => (
                 <motion.div 
                   key={i}
                   initial={{ height: 0 }}
                   animate={{ height: `${h}%` }}
                   className="flex-1 gold-gradient rounded-t-lg opacity-50 hover:opacity-100 transition-opacity"
                 />
               ))}
            </div>
         </div>
      </div>
    </div>
  );

  return (
    <div className="flex-1 p-6 sm:p-12 overflow-y-auto no-scrollbar pt-20 lg:pt-12">
      <div className="animate-in fade-in duration-500">
        {activeTab === 'overview' && <SummaryView />}

        {activeTab === 'users' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <h2 className={`text-3xl font-display font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Gestão de <span className="gold-text-gradient">Usuários</span></h2>
            </div>
            <div className={`glass rounded-[32px] overflow-x-auto border ${theme === 'dark' ? 'border-white/10' : 'border-slate-200 bg-white'}`}>
              <table className="w-full text-left min-w-[600px]">
                <thead>
                  <tr className={`${theme === 'dark' ? 'bg-white/[0.02] border-b border-white/5' : 'bg-slate-50 border-b border-slate-100'}`}>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-500">Usuário</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-500">Acesso</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-500">Status</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-500">Membro Desde</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-500">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map(u => (
                    <tr key={u.id} className={`transition-colors group ${theme === 'dark' ? 'hover:bg-white/[0.01] text-white' : 'hover:bg-slate-50 text-slate-800 border-slate-100'}`}>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center text-dark-blue font-bold text-sm shadow-lg shadow-gold/5 group-hover:scale-105 transition-transform">{u.name.charAt(0)}</div>
                          <div>
                            <p className="text-xs font-bold mb-0.5">{u.name}</p>
                            <p className="text-[10px] text-gray-500 truncate">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex gap-1 flex-wrap">
                          {u.access.includes('all') ? (
                            <span className="text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 bg-gold/10 text-gold border border-gold/20 rounded">Acesso Total</span>
                          ) : (
                            u.access.map(id => (
                              <span key={id} className="text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 bg-white/5 text-gray-400 rounded">Trilha {id}</span>
                            ))
                          )}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-[9px] font-bold uppercase tracking-widest px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full">{u.status === 'active' ? 'Ativo' : 'Inativo'}</span>
                      </td>
                      <td className="px-8 py-6 text-[10px] text-gray-500 uppercase tracking-widest">
                        {u.joinedAt || 'Jan 2024'}
                      </td>
                      <td className="px-8 py-6">
                         <div className="flex gap-2">
                           <button 
                             className={`p-2.5 bg-white/5 border border-white/10 rounded-lg transition-all ${u.status === 'active' ? 'text-white hover:border-gold/50' : 'text-gray-600'}`} 
                             title="Editar Acesso"
                             onClick={() => alert(`Gerenciando acesso de ${u.name}...`)}
                           >
                              <Settings size={14} />
                           </button>
                           <button 
                             className="p-2.5 bg-white/5 border border-white/10 rounded-lg text-red-400/50 hover:text-red-400 hover:border-red-400/50 transition-all" 
                             title="Bloquear Usuário"
                             onClick={() => alert(`Usuário ${u.name} bloqueado.`)}
                           >
                              <Lock size={14} />
                           </button>
                         </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'financial' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-12">
             <h2 className={`text-3xl font-display font-medium mb-8 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Visão <span className="gold-text-gradient">Financeira</span></h2>
             
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div id="admin-financial-summary" className={`lg:col-span-2 glass rounded-[32px] p-10 border flex flex-col backdrop-blur-xl ${theme === 'dark' ? 'border-white/10' : 'bg-white border-slate-200'}`}>
                  <h3 className={`text-xl font-display font-medium mb-8 flex items-center gap-3 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                    <BarChart3 size={20} className="text-gold" />
                    Fluxo de Caixa Mensal
                  </h3>
                  <div className="flex-1 space-y-8">
                    {MOCK_FINANCIAL.history.map((h, i) => (
                      <div key={i} className="space-y-3 group">
                        <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold">
                          <span className="text-gray-500 group-hover:text-white transition-colors">{h.month}</span>
                          <span className="text-gold">R$ {h.value.toLocaleString()}</span>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(h.value / 15000) * 100}%` }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                            className="h-full gold-gradient rounded-full" 
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-8">
                   <div className="glass p-10 rounded-[32px] border-white/10 bg-gold/5 shadow-[inset_0_0_20px_rgba(212,175,55,0.05)]">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Total Bruto Acumulado</p>
                      <p className="text-5xl font-display font-bold text-white tracking-tighter mb-4">R$ {MOCK_FINANCIAL.totalRevenue.toLocaleString()}</p>
                      <div className="flex items-center gap-2 text-green-400">
                         <TrendingUp size={16} />
                         <span className="text-xs font-bold uppercase tracking-widest">+15.4% este mês</span>
                      </div>
                   </div>
                   <div className="glass p-8 rounded-[32px] border-white/10">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-6">Últimas Transações</p>
                      <div className="space-y-4">
                         {[147, 97, 87, 147].map((p, i) => (
                           <div key={i} className="flex justify-between items-center py-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] px-2 rounded-xl transition-all">
                              <span className="text-xs text-gray-500">22 Mai, 2024</span>
                              <span className="text-sm font-bold text-white">R$ {p},00</span>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
             </div>
          </motion.div>
        )}

        {activeTab === 'upload' && (
          <div className="space-y-12 animate-in fade-in duration-500 pb-20">
             <div className="flex justify-between items-end">
                <header>
                  <h1 className="text-4xl font-display font-medium mb-2 tracking-tight text-white">Gestão de <span className="gold-text-gradient">Conteúdo</span></h1>
                  <p className="text-gray-500 uppercase text-[10px] tracking-[0.4em] font-bold">Controle total da biblioteca de elite</p>
                </header>
                <div className="flex gap-4">
                   <button onClick={() => alert('Função para criar nova trilha em breve')} className="px-8 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-bold text-[10px] uppercase tracking-widest hover:border-gold/30 transition-all">
                      Nova Trilha
                   </button>
                   <button onClick={() => { setEditingCourse(null); }} className="px-8 py-3 gold-gradient rounded-xl text-dark-blue font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-gold/20">
                      Nova Aula
                   </button>
                </div>
             </div>

             <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
               <motion.div id="admin-upload-view" className="glass p-10 rounded-[32px] border-white/10 h-fit text-white">
                  <h3 className="text-lg font-display font-medium text-white mb-8 border-b border-white/5 pb-4">
                    {editingCourse ? `Editando: ${editingCourse.title}` : 'Adicionar Vídeo'}
                  </h3>
                  <div className="space-y-6">
                    <div className="space-y-2">
                       <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Título da Sessão</label>
                       <input 
                         defaultValue={editingCourse ? editingCourse.lessons[0].title : ''}
                         className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-gold/50 text-sm transition-all text-white" 
                         placeholder="Ex: Hiper-foco em momentos críticos" 
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Trilha de Acesso</label>
                       <select 
                         defaultValue={editingCourse ? editingCourse.category : 'Esportiva'}
                         className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-gold/50 text-sm text-white appearance-none cursor-pointer"
                       >
                       <option value="Esportiva" className="bg-[#111e4d]">Trilha Esportiva</option>
                          <option value="Clínica" className="bg-[#111e4d]">Trilha Clínica</option>
                          <option value="Platinum" className="bg-[#111e4d]">Cursos Platinum</option>
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Descrição</label>
                       <textarea 
                         defaultValue={editingCourse ? editingCourse.description : ''}
                         className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-gold/50 text-sm h-32 no-scrollbar resize-none text-white" 
                         placeholder="Quais gatilhos mentais este vídeo ativa?" 
                       />
                    </div>
                    
                    <button onClick={() => { alert('Salvo com sucesso!'); setEditingCourse(null); }} className="w-full py-5 gold-gradient rounded-2xl text-dark-blue font-bold text-[11px] uppercase tracking-[0.3em] shadow-xl shadow-gold/10 mt-4 active:scale-95 transition-all">
                       {editingCourse ? 'Salvar Alterações' : 'Publicar na Plataforma'}
                    </button>
                    {editingCourse && (
                      <button onClick={() => setEditingCourse(null)} className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-gray-500 font-bold text-[10px] uppercase tracking-widest">
                        Cancelar Edição
                      </button>
                    )}
                  </div>
               </motion.div>

               <div className="space-y-8">
                  <h3 className="text-lg font-display font-medium text-white mb-2">Trilhas Atuais</h3>
                  <div className="grid gap-4">
                     {courses.map(course => (
                       <div 
                         key={course.id} 
                         onClick={() => setManagedCourse(course)}
                         className={`glass p-6 rounded-2xl border flex items-center justify-between group cursor-pointer transition-all ${managedCourse?.id === course.id ? 'border-gold/50 bg-gold/5 shadow-lg shadow-gold/5' : 'border-white/10 hover:bg-white/[0.02]'}`}
                       >
                          <div className="flex items-center gap-4">
                             <div className="w-12 h-12 rounded-xl overflow-hidden relative">
                                <img src={course.image} className="w-full h-full object-cover" alt="" />
                                {managedCourse?.id === course.id && (
                                  <div className="absolute inset-0 bg-gold/20 flex items-center justify-center">
                                    <CheckCircle2 size={16} className="text-gold" />
                                  </div>
                                )}
                             </div>
                             <div>
                                <p className="text-sm font-bold text-white mb-0.5">{course.title}</p>
                                <p className="text-[9px] text-gray-500 uppercase tracking-widest">{course.lessons.length} Aulas cadastradas</p>
                             </div>
                          </div>
                          <div className="flex gap-2">
                             <button onClick={(e) => handleEditCourse(course, e)} className="p-2.5 bg-white/5 rounded-lg text-gray-500 hover:text-white transition-colors">
                                <Settings size={16} />
                             </button>
                             <button onClick={(e) => handleDeleteCourse(course.id, e)} className="p-2.5 bg-white/5 rounded-lg text-red-500/50 hover:text-red-500 transition-colors">
                                <X size={16} />
                             </button>
                          </div>
                       </div>
                     ))}
                  </div>

                  {/* Managed Course Video List */}
                  {managedCourse && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-12 glass p-8 rounded-[32px] border-gold/20 bg-gold/5"
                    >
                       <div className="flex justify-between items-center mb-8 border-b border-gold/10 pb-4">
                          <div>
                            <h4 className="text-lg font-display font-medium text-white mb-1">Vídeos: <span className="gold-text-gradient">{managedCourse.title}</span></h4>
                            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Gestão individual de sessões</p>
                          </div>
                          <button onClick={() => setManagedCourse(null)} className="text-gray-500 hover:text-white transition-colors">
                             <X size={20} />
                          </button>
                       </div>

                       <div className="space-y-3">
                          {managedCourse.lessons.length === 0 ? (
                            <p className="text-center py-8 text-xs text-gray-600 font-medium italic">Nenhum vídeo nesta trilha ainda.</p>
                          ) : (
                            managedCourse.lessons.map((lesson) => (
                              <div key={lesson.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 group hover:border-gold/30 transition-all">
                                 <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-dark-blue flex items-center justify-center text-gold">
                                       <PlayCircle size={14} />
                                    </div>
                                    <span className="text-xs font-medium text-white">{lesson.title}</span>
                                 </div>
                                 <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                      onClick={() => handleRenameLesson(managedCourse.id, lesson.id, lesson.title)}
                                      className="p-2 text-gray-500 hover:text-gold transition-colors"
                                    >
                                       <Settings size={14} />
                                    </button>
                                    <button 
                                      onClick={() => handleDeleteLesson(managedCourse.id, lesson.id)}
                                      className="p-2 text-red-400/50 hover:text-red-400 transition-colors"
                                    >
                                       <X size={14} />
                                    </button>
                                 </div>
                              </div>
                            ))
                          )}
                       </div>
                    </motion.div>
                  )}
               </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

const ProfileView = ({ user, setUser, theme, setTheme }: { 
  user: User | null, 
  setUser: (u: User) => void,
  theme: 'light' | 'dark',
  setTheme: (t: 'light' | 'dark') => void
}) => {
  const [name, setName] = useState(user?.name || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const quote = MOTIVATIONAL_QUOTES[0]; // Persistent for this view session

  const handleSave = () => {
    if (user) {
      setUser({ ...user, name, avatar });
    }
  };

  return (
    <div className="flex-1 p-6 sm:p-12 overflow-y-auto no-scrollbar pt-20 lg:pt-12">
      <header className="mb-12">
        <h1 className="text-4xl font-display font-medium mb-2 text-white">Suas <span className="gold-text-gradient">Configurações</span></h1>
        <p className="text-gray-500 uppercase text-[10px] tracking-[0.4em] font-bold">Personalize sua experiência de elite</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Card */}
          <div className="glass p-8 rounded-3xl border-white/10 relative overflow-hidden">
             <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start relative z-10">
                <div className="w-32 h-32 rounded-3xl gold-gradient p-[1px] relative group overflow-hidden">
                  <div className="w-full h-full bg-[#111e4d] rounded-[23px] overflow-hidden flex items-center justify-center">
                    {avatar ? (
                      <img src={avatar} className="w-full h-full object-cover" alt="" />
                    ) : (
                      <span className="text-4xl font-display font-light italic text-gold">{name.charAt(0)}</span>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                    <Upload size={20} className="text-white" />
                  </div>
                </div>
                <div className="flex-1 text-center sm:text-left space-y-4">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-1.5 ml-1">Seu Nome</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 outline-none focus:border-gold/50 text-sm w-full sm:max-w-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-1.5 ml-1">URL da Foto</label>
                    <input 
                      type="text" 
                      value={avatar}
                      onChange={(e) => setAvatar(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 outline-none focus:border-gold/50 text-xs w-full sm:max-w-md"
                      placeholder="https://exemplo.com/foto.jpg"
                    />
                  </div>
                </div>
             </div>
             <div className="mt-8 flex justify-end">
                <button 
                  onClick={handleSave}
                  className="px-8 py-3 gold-gradient rounded-xl text-dark-blue font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-gold/20 active:scale-[0.98] transition-all"
                >
                  Salvar Alterações
                </button>
             </div>
          </div>

          {/* Patterns Setting */}
          <div className="glass p-8 rounded-3xl border-white/10">
             <h3 className="text-lg font-medium mb-6 font-display flex items-center gap-3 text-white">
               Preferências e Suporte
               <span className="h-[1px] flex-1 bg-white/5" />
             </h3>
             <div className="space-y-4 text-white">
                <div className="flex items-center justify-between p-4 hover:bg-white/[0.02] rounded-2xl transition-all h-20">
                    <div>
                      <p className="text-sm font-medium">Modo Escuro / Claro</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">Alternar tema do sistema</p>
                    </div>
                    <button 
                      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                      className="w-12 h-6 bg-gold/10 rounded-full p-1 relative flex items-center border border-gold/20"
                    >
                      <motion.div 
                        animate={{ x: theme === 'dark' ? 24 : 0 }}
                        className="w-4 h-4 rounded-full gold-gradient shadow-md"
                      />
                    </button>
                </div>

                <button className="w-full flex items-center justify-between p-6 bg-white/[0.02] rounded-2xl border border-white/5 hover:border-gold/30 transition-all group">
                   <div className="text-left">
                      <p className="text-sm font-medium group-hover:text-gold transition-colors">Redefinir Minha Senha</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">Enviaremos um link para seu email</p>
                   </div>
                   <Lock size={18} className="text-gray-600 group-hover:text-gold" />
                </button>

                <button className="w-full flex items-center justify-between p-6 bg-white/[0.02] rounded-2xl border border-white/5 hover:border-gold/30 transition-all group">
                   <div className="text-left">
                      <p className="text-sm font-medium group-hover:text-gold transition-colors">Contato com o Suporte</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">Atendimento premium prioritário</p>
                   </div>
                   <TrendingUp size={18} className="text-gray-600 group-hover:text-gold" />
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};


const DashboardView = ({ user, onSelectCourse, onUpgrade, theme }: { user: User | null; onSelectCourse: (c: Course) => void; onUpgrade: () => void; theme: 'light' | 'dark' }) => {
  const isAllAccess = user?.access.includes('all') || user?.role === 'admin';
  const filteredCourses = MOCK_COURSES;

  const quote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];

  // Find a lesson to "Continue"
  const continueLesson = MOCK_COURSES[0].lessons.find(l => !l.completed) || MOCK_COURSES[0].lessons[0];

  return (
    <div className="flex-1 p-6 sm:p-12 overflow-y-auto pt-20 lg:pt-12 relative no-scrollbar">
      <header className={`mb-10 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
          <div className="space-y-1">
            <h2 className="font-display text-4xl font-medium tracking-tight">Opa, <span className="gold-text-gradient">{user?.name.split(' ')[0]}</span></h2>
            <p className={`text-[10px] tracking-[0.3em] uppercase opacity-40 font-bold ${theme === 'dark' ? '' : 'text-slate-500'}`}>Pronto para a próxima sessão?</p>
          </div>
          <div className="max-w-xs text-right hidden sm:block">
             <div className={`p-4 glass rounded-2xl border ${theme === 'dark' ? 'bg-gold/5 border-gold/10' : 'bg-gold/5 border-gold/20 shadow-sm'}`}>
                <p className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Frase do Dia</p>
                <p className={`text-sm italic font-display font-medium leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-slate-600'}`}>"{quote.text}"</p>
                <p className="text-[9px] text-gray-600 uppercase mt-2 tracking-widest font-bold">— {quote.author}</p>
             </div>
          </div>
        </div>
        {/* Quote for mobile */}
        <div className={`sm:hidden mt-6 p-4 glass rounded-2xl border ${theme === 'dark' ? 'bg-gold/5 border-gold/10' : 'bg-gold/5 border-gold/20 shadow-sm'}`}>
            <p className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2 text-center">Frase do Dia</p>
            <p className={`text-xs italic font-display font-medium leading-relaxed text-center ${theme === 'dark' ? 'text-gray-400' : 'text-slate-600'}`}>"{quote.text}"</p>
            <p className="text-[8px] text-gray-600 uppercase mt-2 tracking-widest font-bold text-center">— {quote.author}</p>
        </div>
      </header>

      {/* Continue Section */}
      <section className="mb-12">
        <div className="glass gold-border rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row justify-between relative overflow-hidden group min-h-[220px]">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 group-hover:opacity-[0.06] transition-all text-white">
            <PlayCircle size={200} />
          </div>
          
          <div className="relative z-10 flex flex-col justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-4">
                 <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                 <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Continuar de onde parou</span>
              </div>
              <h3 className={`text-3xl font-display font-medium mb-3 max-w-lg ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{continueLesson.title}</h3>
              <p className="text-gray-500 text-xs mb-8 uppercase tracking-widest font-bold">Módulo: {MOCK_COURSES[0].title}</p>
            </div>
            <button 
              onClick={() => onSelectCourse(MOCK_COURSES[0])}
              className="px-10 py-4 gold-gradient rounded-xl text-dark-blue font-bold text-xs uppercase tracking-[0.2em] shadow-2xl shadow-gold/20 active:scale-[0.98] transition-all flex items-center gap-3"
            >
              <PlayCircle size={18} />
              Retomar Aula
            </button>
          </div>
        </div>
      </section>

      {/* Tracks Grid */}
      <section>
        <div className="flex justify-between items-center mb-8">
           <h3 className={`text-xl font-medium font-display flex items-center gap-3 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
            Suas <span className="gold-text-gradient">Trilhas</span>
            <span className={`h-[1px] w-24 hidden sm:block ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`}></span>
           </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCourses.map((course) => {
            const hasAccess = isAllAccess || user?.access.includes(course.id);
            
            return (
              <motion.div
                key={course.id}
                whileHover={hasAccess ? { y: -5 } : {}}
                className={`group glass rounded-3xl overflow-hidden border relative cursor-pointer ${theme === 'dark' ? 'border-white/10' : 'border-slate-200 bg-white shadow-sm'} ${!hasAccess ? 'opacity-60 saturate-50' : ''}`}
                onClick={() => hasAccess && onSelectCourse(course)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={course.image} 
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" 
                    alt={course.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  {!hasAccess && (
                    <div 
                      className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] z-20 group"
                      onClick={(e) => { e.stopPropagation(); onUpgrade(); }}
                    >
                      <div className="text-center p-6 glass rounded-2xl border-white/10 group-hover:scale-105 transition-transform">
                        <Lock size={24} className="text-gold mx-auto mb-3" />
                        <p className="text-[10px] font-bold uppercase tracking-widest text-white">Liberar Acesso</p>
                      </div>
                    </div>
                  )}

                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-[10px] uppercase tracking-widest text-gold font-bold mb-2">{course.category}</p>
                    <h4 className="font-display font-medium text-2xl tracking-tight text-white mb-2">{course.title}</h4>
                    <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                       <div className="h-full gold-gradient" style={{ width: `${course.progress}%` }} />
                    </div>
                  </div>
                </div>

                <div className="p-8 flex items-center justify-between group-hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                       <PlayCircle size={16} className="text-gray-500" />
                       <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{course.lessons.length} Aulas</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <CheckCircle2 size={16} className="text-gray-500" />
                       <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{course.progress}%</span>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-gray-500 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

const PlansView = ({ onSelectPlan, setView, user, theme }: { onSelectPlan: (p: Plan) => void; setView: (v: View) => void; user: User | null; theme: 'light' | 'dark' }) => {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'pix'>('card');

  // Identify the current plan based on user access
  const currentPlanId = user ? (
    user.access.includes('all') ? 'plan-elite' : 
    (user.access.includes('1') ? 'plan-atleta' : 
    (user.access.includes('2') ? 'plan-clinica' : null))
  ) : null;

  const currentPlan = MOCK_PLANS.find(p => p.id === currentPlanId);
  
  // Show all plans for guests, or current/upgrades for logged-in users
  const availableUpgrades = user ? MOCK_PLANS.filter(p => p.id !== currentPlanId) : MOCK_PLANS;

  const isElite = user?.access.includes('all') || user?.role === 'admin';

  return (
    <div id="plans-view" className="flex-1 p-6 sm:p-12 overflow-y-auto no-scrollbar pt-20 lg:pt-12 relative">
      <AnimatePresence mode="wait">
        {!selectedPlan ? (
          <motion.div 
            key="plans-selection"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="max-w-5xl mx-auto"
          >
            <header className="text-center mb-16">
              <h1 className={`text-5xl font-display font-medium mb-6 tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                {user ? "Sua Assinatura" : "Assinaturas"} <span className="gold-text-gradient">Disponíveis</span>
              </h1>
              <p className={`max-w-xl mx-auto text-lg leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-slate-600'}`}>
                {user ? "Gerencie seu plano atual ou suba de nível para o Elite Total." : "Transforme sua performance com o acompanhamento psicológico de elite em qualquer área."}
              </p>
            </header>
            
            {/* Logged in view - Show Current Plan first */}
            {user && currentPlan && (
              <div className="mb-20">
                <div className="flex items-center gap-4 mb-8">
                  <h2 className={`text-xl font-display font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Seu Plano <span className="gold-text-gradient">Atual</span></h2>
                  <div className={`h-[1px] flex-1 ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`} />
                </div>
                <div className="max-w-md mx-auto">
                  <div className={`glass p-10 rounded-[32px] border-gold ring-2 ring-gold/20 shadow-[0_0_40px_rgba(212,175,55,0.1)] relative ${theme === 'dark' ? '' : 'bg-white'}`}>
                    <div className="absolute -top-3 right-8 px-4 py-1 bg-gold text-dark-blue rounded-full shadow-lg">
                      <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Membro Ativo</span>
                    </div>
                    <h3 className={`text-2xl font-display font-medium mb-2 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{currentPlan.name}</h3>
                    <p className={`text-4xl font-display font-bold mb-8 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                       {currentPlan.price.split('/')[0]}
                       <span className="text-xs font-normal text-gray-500 uppercase tracking-widest ml-1 lowercase">/mês</span>
                    </p>
                    <div className="space-y-4 mb-2 text-left">
                      {currentPlan.features.map((feature, fidx) => (
                        <div key={fidx} className="flex items-start gap-3">
                          <CheckCircle2 size={18} className="text-gold shrink-0 mt-0.5" />
                          <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-slate-600'}`}>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Upgrades or All Plans section */}
            <div className="space-y-8">
              {user && availableUpgrades.length > 0 && (
                <div className="flex items-center gap-4 mb-8">
                  <h2 className={`text-xl font-display font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Opções de <span className="gold-text-gradient">Upgrade</span></h2>
                  <div className={`h-[1px] flex-1 ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`} />
                </div>
              )}
              
              <div className={`grid grid-cols-1 ${availableUpgrades.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-8 max-w-5xl mx-auto`}>
                {availableUpgrades.map((plan) => (
                  <motion.div
                    key={plan.id}
                    id={`plan-card-${plan.id}`}
                    whileHover={{ y: -8 }}
                    className={`relative glass p-10 rounded-[32px] border transition-all flex flex-col justify-between ${theme === 'dark' ? 'border-white/10' : 'bg-white border-slate-200 shadow-sm'} ${plan.recommended || (user && plan.id === 'plan-elite') ? "border-gold/50 shadow-[0_0_50px_rgba(212,175,55,0.1)] scale-105 z-10" : ""}`}
                  >
                    {(plan.recommended || (user && plan.id === 'plan-elite')) && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 gold-gradient rounded-full shadow-lg">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-dark-blue">
                          {user ? "Melhor Custo Benefício" : "Recomendado"}
                        </span>
                      </div>
                    )}

                    <div>
                      <h3 className={`text-2xl font-display font-medium mb-2 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{plan.name}</h3>
                      <p className={`text-4xl font-display font-bold mb-8 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                         {plan.price.split('/')[0]}
                         <span className="text-xs font-normal text-gray-500 uppercase tracking-widest ml-1 lowercase">/mês</span>
                      </p>

                      <div className="space-y-4 mb-10 text-left">
                        {plan.features.map((feature, fidx) => (
                          <div key={fidx} className="flex items-start gap-3">
                            <CheckCircle2 size={18} className="text-gold shrink-0 mt-0.5" />
                            <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-slate-600'}`}>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      id={`btn-select-plan-${plan.id}`}
                      onClick={() => setSelectedPlan(plan)}
                      className={`w-full py-4 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] transition-all shadow-lg active:scale-[0.98] ${(plan.recommended || (user && plan.id === 'plan-elite')) ? "gold-gradient text-dark-blue shadow-gold/20" : theme === 'dark' ? "bg-white/5 text-white hover:bg-white/10" : "bg-slate-100 text-slate-800 hover:bg-slate-200"}`}
                    >
                      {user ? "Fazer Upgrade" : "Selecionar Plano"}
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            {user && isElite && availableUpgrades.length === 0 && (
              <div className="glass p-12 rounded-[40px] border-gold/20 bg-gold/5 text-center mt-12">
                <CheckCircle2 className="mx-auto text-gold mb-6" size={48} />
                <h3 className="text-2xl font-display font-medium text-white mb-2">Você já é Elite Total</h3>
                <p className="text-gray-400">Você já possui acesso a todos os conteúdos ativos da plataforma. Aproveite seu treinamento de performance.</p>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            key="checkout-flow"
            id="checkout-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <button id="btn-back-plans" onClick={() => setSelectedPlan(null)} className="flex items-center gap-2 text-gray-500 hover:text-white transition-all text-[10px] font-bold uppercase tracking-widest mb-12">
               <ChevronRight className="rotate-180" size={16} /> Voltar para Planos
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                 <h2 className={`text-3xl font-display font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Checkout <span className="gold-text-gradient">Seguro</span></h2>
                 
                 <div className={`flex p-1 rounded-2xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-100 border-slate-200'}`}>
                    <button 
                      id="btn-method-card"
                      onClick={() => setPaymentMethod('card')}
                      className={`flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${paymentMethod === 'card' ? 'gold-gradient text-dark-blue' : theme === 'dark' ? 'text-gray-500 hover:text-white' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                       Cartão de Crédito
                    </button>
                    <button 
                      id="btn-method-pix"
                      onClick={() => setPaymentMethod('pix')}
                      className={`flex-1 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${paymentMethod === 'pix' ? 'gold-gradient text-dark-blue' : theme === 'dark' ? 'text-gray-500 hover:text-white' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                       PIX Instantâneo
                    </button>
                 </div>

                 {paymentMethod === 'card' ? (
                   <form id="card-form" className="space-y-6">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Nome no Cartão</label>
                        <input id="card-name" className={`w-full border rounded-xl px-4 py-3.5 outline-none focus:border-gold/50 text-sm transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'}`} placeholder="NOME DO TITULAR" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Número do Cartão</label>
                        <div className="relative">
                          <input id="card-number" className={`w-full border rounded-xl px-4 py-3.5 outline-none focus:border-gold/50 text-sm transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'}`} placeholder="0000 0000 0000 0000" />
                          <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600" size={18} />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Vencimento</label>
                          <input id="card-expiry" className={`w-full border rounded-xl px-4 py-3.5 outline-none focus:border-gold/50 text-sm transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'}`} placeholder="MM/AA" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">CVC</label>
                          <input id="card-cvc" className={`w-full border rounded-xl px-4 py-3.5 outline-none focus:border-gold/50 text-sm transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'}`} placeholder="123" />
                        </div>
                      </div>
                   </form>
                 ) : (
                   <div id="pix-container" className={`glass p-10 rounded-3xl border flex flex-col items-center text-center ${theme === 'dark' ? 'border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                      <div className="w-48 h-48 bg-white rounded-3xl p-4 mb-6 shadow-[0_0_40px_rgba(255,255,255,0.05)]">
                         <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=pix-sample-payment" alt="Pix QR Code" className="w-full h-full" />
                      </div>
                      <p className="text-xs text-gray-400 mb-6 font-display font-medium">Escaneie o QR Code acima para pagar instantaneamente</p>
                      <button id="btn-copy-pix" className="text-[10px] font-bold text-gold uppercase tracking-[0.2em] flex items-center gap-2 hover:brightness-125 transition-all">
                         <Library size={14} /> Copiar Código Pix
                      </button>
                   </div>
                 )}

                 <div className="pt-8 border-t border-white/5">
                    <button 
                      id="btn-confirm-purchase"
                      onClick={() => onSelectPlan(selectedPlan)}
                      className="w-full py-5 gold-gradient rounded-2xl text-dark-blue font-bold text-xs uppercase tracking-[0.3em] shadow-2xl shadow-gold/30 flex items-center justify-center gap-3 active:scale-[0.98] transition-all"
                    >
                      <ShieldCheck size={20} />
                      Finalizar Assinatura
                    </button>
                    <p className="text-center text-[10px] text-gray-600 mt-4 uppercase tracking-[0.3em] font-bold">Pagamento 100% Criptografado</p>
                 </div>
              </div>

              {/* Order Summary */}
              <div className="lg:mt-24">
                 <div className={`glass p-10 rounded-[32px] border backdrop-blur-xl ${theme === 'dark' ? 'border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-8">Resumo do Pedido</h3>
                    <div className="space-y-6">
                       <div className={`flex justify-between items-center ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                          <span className="text-sm font-display font-medium">{selectedPlan.name}</span>
                          <span className="text-sm font-bold">{selectedPlan.price.split('/')[0]}</span>
                       </div>
                       <div className="flex justify-between items-center text-xs text-gray-500">
                          <span>Taxa de Ativação</span>
                          <span className="text-green-500 font-bold uppercase tracking-widest text-[9px]">GRÁTIS</span>
                       </div>
                       <div className={`h-[1px] ${theme === 'dark' ? 'bg-white/5' : 'bg-slate-100'}`} />
                       <div className="flex justify-between items-center pt-2">
                          <span className="text-lg font-display font-medium text-gold">Total</span>
                          <span className={`text-2xl font-display font-bold tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{selectedPlan.price.split('/')[0]}</span>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CommentsSection = ({ isAdmin, theme }: { isAdmin: boolean; theme: 'light' | 'dark' }) => {
  const [comments, setComments] = useState([
    { id: 1, user: "Carlos Silva", text: "Excelente explicação sobre o foco!", date: "2 dias atrás", avatar: null },
    { id: 2, user: "Admin", text: "Lembre-se de aplicar isso antes do treino.", date: "1 dia atrás", avatar: null, isStaff: true },
  ]);
  const [newComment, setNewComment] = useState("");

  const handlePost = () => {
    if (!newComment.trim()) return;
    setComments([{
       id: Date.now(),
       user: "Você",
       text: newComment,
       date: "Agora",
       avatar: null,
       isStaff: isAdmin
    }, ...comments]);
    setNewComment("");
  };

  const handleDelete = (id: number) => {
    if (isAdmin && confirm("Excluir este comentário permanentemente?")) {
      setComments(comments.filter(c => c.id !== id));
    }
  };

  return (
    <div className="mt-12 space-y-8 animate-in fade-in duration-700">
       <div className="flex items-center gap-4 mb-4 border-b border-white/5 pb-4">
          <h3 className={`text-xl font-display font-medium ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Comentários e Dúvidas</h3>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{comments.length} Mensagens</span>
       </div>

       <div className="flex gap-4">
          <div className={`w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center text-xs font-bold border ${theme === 'dark' ? 'bg-white/5 text-gray-500 border-white/5' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>TX</div>
          <div className="flex-1 space-y-4">
             <textarea 
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder={isAdmin ? "Deseja orientar seus alunos?" : "O que você achou dessa aula?"}
                className={`w-full border rounded-2xl p-6 text-sm outline-none focus:border-gold/30 transition-all no-scrollbar min-h-[120px] resize-none ${theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'}`}
             />
             <div className="flex justify-end">
                <button 
                  onClick={handlePost}
                  className="px-8 py-3 gold-gradient rounded-xl text-dark-blue font-bold text-[10px] uppercase tracking-widest shadow-xl shadow-gold/20 active:scale-95 transition-all"
                >
                  {isAdmin ? 'Postar como Staff' : 'Publicar Comentário'}
                </button>
             </div>
          </div>
       </div>

       <div className="space-y-8 pt-8">
          {comments.map(c => (
            <div key={c.id} className="flex gap-5 group items-start">
               <div className={`w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center font-bold text-sm ${c.isStaff ? 'gold-gradient text-dark-blue' : 'bg-white/5 text-gray-500 border border-white/5'}`}>
                  {c.user.charAt(0)}
               </div>
               <div className={`flex-1 p-6 rounded-2xl border transition-colors relative ${theme === 'dark' ? 'bg-white/[0.02] border-white/5 group-hover:border-white/10' : 'bg-white border-slate-200 group-hover:border-slate-300 shadow-sm'}`}>
                  <div className="flex items-center gap-2 mb-2">
                     <span className={`text-[12px] font-bold ${c.isStaff ? 'text-gold' : theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{c.user}</span>
                     {c.isStaff && <span className="text-[8px] bg-gold/10 text-gold border border-gold/20 px-1.5 py-0.5 rounded uppercase font-bold">Staff</span>}
                     <span className="text-[10px] text-gray-600 font-medium ml-auto">{c.date}</span>
                  </div>
                  <p className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-slate-600'}`}>{c.text}</p>
                  
                  {isAdmin && (
                    <button 
                      onClick={() => handleDelete(c.id)}
                      className="absolute bottom-4 right-4 p-2 opacity-0 group-hover:opacity-100 text-red-400/50 hover:text-red-500 transition-all"
                    >
                      <X size={14} />
                    </button>
                  )}
               </div>
            </div>
          ))}
       </div>
    </div>
  );
};

const PlayerView = ({ course, onClose, user, theme }: { course: Course | null; onClose: () => void; user: User | null; theme: 'light' | 'dark' }) => {
  if (!course) return null;
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [showPlaylist, setShowPlaylist] = useState(true);
  const currentLesson = course.lessons[currentLessonIdx];

  const handleNext = () => {
    if (currentLessonIdx < course.lessons.length - 1) {
      setCurrentLessonIdx(currentLessonIdx + 1);
    }
  };

  return (
    <div id="player-view" className="flex-1 flex flex-col lg:flex-row h-screen overflow-hidden relative">
      {/* Video Section */}
      <div className="flex-1 flex flex-col bg-black relative overflow-y-auto no-scrollbar">
        {/* Fixed Header in Player */}
        <div className="sticky top-0 left-0 right-0 p-6 z-50 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between">
           <div className="flex items-center gap-4">
              <button id="btn-back-player" onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-white">
                 <ChevronRight className="rotate-180" size={24} />
              </button>
              <div>
                 <p className="text-gold text-[10px] font-bold uppercase tracking-widest leading-none mb-1">{course.title}</p>
                 <h2 className="text-white text-lg font-display font-medium tracking-tight leading-none">{currentLesson.title}</h2>
              </div>
           </div>
           <button id="btn-close-player" onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-white">
             <X size={24} />
           </button>
        </div>

        <div className="w-full aspect-video flex items-center justify-center bg-black group relative shadow-2xl">
          <video 
            id="video-player-main"
            key={currentLesson.id}
            src={currentLesson.videoUrl} 
            className="w-full h-full object-contain"
            controls
            autoPlay
          />
          <div className="absolute top-8 right-8 opacity-20 pointer-events-none select-none z-10">
             <p className="text-white font-display text-sm tracking-tight font-medium opacity-50">José Vinícius Performance</p>
          </div>
        </div>

        {/* Lesson Footer */}
        <div className="p-6 sm:p-12 glass border-t border-white/5 backdrop-blur-md">
           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
              <div className="space-y-1">
                 <h2 className="text-2xl font-display font-medium text-white">{currentLesson.title}</h2>
                 <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">Duração: {currentLesson.duration} • Módulo {course.category}</p>
              </div>
              <div className="flex gap-4 w-full sm:w-auto">
                 <button 
                  id="btn-complete-lesson"
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all text-[10px] font-bold uppercase tracking-widest text-white border border-white/10"
                 >
                    <CheckCircle2 size={16} className="text-green-500" />
                    Concluir Aula
                 </button>
                 <button 
                   id="btn-next-lesson"
                   onClick={handleNext}
                   className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-4 gold-gradient rounded-2xl transition-all text-[10px] font-bold uppercase tracking-widest text-dark-blue shadow-lg shadow-gold/20 active:scale-[0.98]"
                 >
                    Continuar
                    <ChevronRight size={16} />
                 </button>
              </div>
           </div>

           <div className="h-[1px] w-full bg-white/5" />
           
           <CommentsSection isAdmin={user?.role === 'admin'} theme={theme} />
        </div>
      </div>

      {/* Sidebar Playlist */}
      <AnimatePresence mode="wait">
        {showPlaylist && (
          <motion.div 
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-full lg:w-[400px] glass border-l border-white/5 flex flex-col overflow-hidden bg-[#0c1b48]/80 z-20"
          >
            <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
              <div className="flex flex-col">
                <h3 className="text-[12px] font-medium text-gray-300">Conteúdo da Trilha</h3>
                <span className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Módulos de Elite</span>
              </div>
              <div className="flex items-center gap-3">
                <span id="lesson-progress-badge" className="text-[9px] font-bold text-gold px-2.5 py-1 bg-gold/10 rounded-full border border-gold/20">
                  {currentLessonIdx + 1}/{course.lessons.length}
                </span>
                <button 
                  onClick={() => setShowPlaylist(false)}
                  className="p-2 hover:bg-white/10 rounded-full text-gray-500 hover:text-white transition-colors lg:hidden"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-3">
              {course.lessons.map((lesson, idx) => (
                <button
                  key={lesson.id}
                  id={`lesson-item-${idx}`}
                  onClick={() => setCurrentLessonIdx(idx)}
                  className={`
                    w-full p-5 rounded-[24px] flex items-center gap-5 transition-all text-left border relative group
                    ${currentLessonIdx === idx ? "bg-gold/10 border-gold/30" : "hover:bg-white/[0.02] border-white/5"}
                  `}
                >
                  <div className="relative shrink-0">
                    <div className={`
                      w-12 h-12 rounded-[18px] flex items-center justify-center border transition-all
                      ${currentLessonIdx === idx ? "bg-gold border-gold" : "bg-white/5 border-white/10 text-gray-500"}
                    `}>
                      {lesson.completed ? (
                        <CheckCircle2 size={18} className={currentLessonIdx === idx ? "text-dark-blue" : "text-green-500"} />
                      ) : (
                        <PlayCircle size={18} className={currentLessonIdx === idx ? "text-dark-blue" : "group-hover:text-gold"} />
                      )}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 pr-4">
                    <p className={`text-[12px] font-medium leading-tight mb-1.5 line-clamp-2 ${currentLessonIdx === idx ? "text-gold" : "text-white"}`}>{lesson.title}</p>
                    <p className="text-[9px] text-gray-500 font-medium tracking-wide">{lesson.duration}</p>
                  </div>
                  {currentLessonIdx === idx && (
                    <div className="absolute right-6 top-1/2 -translate-y-1/2">
                      <div className="w-1.5 h-1.5 bg-gold rounded-full animate-ping" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="p-8 border-t border-white/5 bg-white/[0.01]">
               <div className="p-5 bg-white/5 rounded-3xl border border-white/10 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl gold-gradient p-[1px]">
                    <div className="w-full h-full bg-dark-blue rounded-[15px] overflow-hidden">
                       <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover grayscale brightness-90" alt="" />
                    </div>
                  </div>
                  <div>
                     <p className="text-[12px] font-medium text-white mb-0.5">José Vinícius</p>
                     <p className="text-[10px] text-gray-500 font-normal">Psicólogo de Performance</p>
                  </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating toggle button when sidebar is hidden */}
      {!showPlaylist && (
        <motion.button
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => setShowPlaylist(true)}
          className="fixed right-8 bottom-8 z-[100] w-14 h-14 gold-gradient rounded-2xl flex items-center justify-center shadow-2xl shadow-gold/20 text-dark-blue hover:scale-110 active:scale-95 transition-all"
          title="Ver Conteúdo da Trilha"
        >
          <Library size={24} />
        </motion.button>
      )}

      {/* Button to hide sidebar (Desktop) */}
      {showPlaylist && (
        <button 
          onClick={() => setShowPlaylist(false)}
          className="hidden lg:flex absolute right-[412px] top-1/2 -translate-y-1/2 z-50 w-8 h-12 bg-white/5 hover:bg-white/10 border border-white/10 rounded-l-xl items-center justify-center text-gray-500 hover:text-white transition-all backdrop-blur-md"
          title="Esconder Conteúdo"
        >
          <ChevronRight size={20} />
        </button>
      )}
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [view, setView] = useState<View>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');

  const handleLogin = (email: string) => {
    const userFound = MOCK_USERS.find(u => u.email === email) || MOCK_USERS[0];
    setCurrentUser(userFound);
    setView(userFound.role === 'admin' ? 'admin' : 'dashboard');
  };

  const isPublicView = view === 'login' || view === 'plans';

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#0c1b48] text-white' : 'bg-[#f8fafc] text-[#0f172a]'} flex font-sans selection:bg-gold/30 transition-colors duration-500`}>
      {!isPublicView && (
        <Navbar 
          setView={setView} 
          currentView={view} 
          user={currentUser} 
          setActiveAdminTab={setAdminTab}
          activeAdminTab={adminTab}
          theme={theme}
        />
      )}

      <main className={`flex-1 flex flex-col transition-all duration-500 ${!isPublicView ? "lg:pl-64" : ""}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={view + (selectedCourse?.id || '') + (currentUser?.name || '') + theme + (view === 'admin' ? adminTab : '')}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.3 }}
            className={`flex-1 flex flex-col ${theme === 'light' ? 'light-mode' : ''}`}
          >
            {view === 'login' && <LoginView onLogin={handleLogin} onShowPlans={() => setView('plans')} />}
            
            {view === 'dashboard' && (
              <DashboardView 
                user={currentUser}
                onSelectCourse={(c) => { 
                  setSelectedCourse(c);
                  setView('player');
                }}
                onUpgrade={() => setView('plans')}
                theme={theme}
              />
            )}

            {view === 'admin' && (
              <AdminDashboardView 
                activeTab={adminTab} 
                setActiveTab={setAdminTab} 
                theme={theme}
              />
            )}

            {view === 'profile' && <ProfileView user={currentUser} setUser={setCurrentUser} theme={theme} setTheme={setTheme} />}

            {view === 'plans' && (
              <div className="relative flex-1 flex flex-col">
                 <button 
                  id="btn-back-login"
                  onClick={() => setView(currentUser ? (currentUser.role === 'admin' ? 'admin' : 'dashboard') : 'login')}
                  className="absolute top-8 left-8 text-gold flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] hover:underline z-50 p-2"
                 >
                   <ChevronRight className="rotate-180" size={16} /> Voltar
                 </button>
                 <PlansView 
                  user={currentUser}
                  setView={setView}
                  theme={theme}
                  onSelectPlan={(p) => {
                    if (currentUser) {
                      const newAccess = p.id === 'plan-elite' ? ['all'] : [...currentUser.access];
                      if (p.id === 'plan-atleta' && !newAccess.includes('1')) newAccess.push('1');
                      if (p.id === 'plan-clinica' && !newAccess.includes('2')) newAccess.push('2');
                      
                      setCurrentUser({ ...currentUser, access: newAccess });
                      setView('dashboard');
                    } else {
                      setView('login');
                    }
                  }} 
                />
              </div>
            )}

            {view === 'player' && selectedCourse && (
              <PlayerView 
                course={selectedCourse} 
                onClose={() => setView(currentUser?.role === 'admin' ? 'admin' : 'dashboard')} 
                user={currentUser}
                theme={theme}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

