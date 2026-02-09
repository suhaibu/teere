
import React from 'react';
import { 
  Library, 
  Search, 
  FolderKanban, 
  NotebookPen, 
  LayoutDashboard, 
  Settings, 
  LogOut,
  Sparkles
} from 'lucide-react';
import { UI_LABELS } from '../constants';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: UI_LABELS.dashboard, icon: LayoutDashboard },
    { id: 'library', label: UI_LABELS.library, icon: Library },
    { id: 'research', label: UI_LABELS.research, icon: Search },
    { id: 'projects', label: UI_LABELS.projects, icon: FolderKanban },
    { id: 'notebook', label: UI_LABELS.notebook, icon: NotebookPen },
  ];

  return (
    <aside className="w-64 h-screen bg-emerald-900 text-white flex flex-col fixed right-0 top-0 shadow-2xl z-50 transition-all">
      <div className="p-6 border-b border-emerald-800 flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
          <Sparkles className="text-white" />
        </div>
        <span className="font-bold text-xl">{UI_LABELS.appName}</span>
      </div>

      <nav className="flex-1 mt-6 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id 
                    ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-900/50' 
                    : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-emerald-800 space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-2 text-emerald-100 hover:text-white transition-colors">
          <Settings size={20} />
          <span>{UI_LABELS.settings}</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-2 text-red-300 hover:text-red-100 transition-colors">
          <LogOut size={20} />
          <span>{UI_LABELS.logout}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
