
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import LibraryView from './components/LibraryView';
import ResearchWorkspace from './components/ResearchWorkspace';
import { Book, ResearchNote, ResearchProject } from './types';
import { UI_LABELS, INITIAL_BOOKS } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedBooks, setSelectedBooks] = useState<Book[]>([]);
  const [researchNotes, setResearchNotes] = useState<ResearchNote[]>([]);

  const handleAddToProject = (book: Book) => {
    if (!selectedBooks.find(b => b.id === book.id)) {
      setSelectedBooks(prev => [...prev, book]);
      // Switch to research view if adding a book
      setActiveTab('research');
    }
  };

  const addNote = (content: string) => {
    const newNote: ResearchNote = {
      id: Math.random().toString(36).substr(2, 9),
      content,
      timestamp: new Date().toISOString()
    };
    setResearchNotes(prev => [newNote, ...prev]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="p-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-emerald-600 p-8 rounded-3xl text-white shadow-xl shadow-emerald-900/20 relative overflow-hidden">
                <div className="relative z-10">
                  <h2 className="text-4xl font-extrabold mb-2">{INITIAL_BOOKS.length}</h2>
                  <p className="opacity-80 text-lg">مرجع في المكتبة</p>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md">
                <h2 className="text-4xl font-extrabold mb-2 text-emerald-900">12</h2>
                <p className="text-gray-500 text-lg">مشروع بحثي نشط</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-md">
                <h2 className="text-4xl font-extrabold mb-2 text-emerald-900">85</h2>
                <p className="text-gray-500 text-lg">سؤال بحثي مجاب عليه</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-6">
                <h2 className="text-2xl font-bold text-emerald-900">آخر الإضافات للمكتبة</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {INITIAL_BOOKS.slice(0, 2).map(book => (
                    <div key={book.id} className="flex gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                      <img src={book.coverUrl} className="w-20 h-28 object-cover rounded-xl shadow-md" />
                      <div className="flex flex-col justify-center">
                        <h3 className="font-bold text-gray-900">{book.title}</h3>
                        <p className="text-sm text-gray-500">{book.author}</p>
                        <button 
                          onClick={() => handleAddToProject(book)}
                          className="mt-2 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                        >
                          بدء بحث +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full md:w-80 bg-white p-6 rounded-3xl border border-gray-100 shadow-md">
                <h2 className="text-xl font-bold text-emerald-900 mb-6 border-b pb-4">النشاط الأخير</h2>
                <div className="space-y-6">
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
                    <div>
                      <p className="text-sm text-gray-800 font-medium">تمت إضافة "مسالك الجنان" لمشروع البحث</p>
                      <p className="text-xs text-gray-400 mt-1">منذ ساعتين</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                    <div>
                      <p className="text-sm text-gray-800 font-medium">تم تصدير ملخص البحث بصيغة PDF</p>
                      <p className="text-xs text-gray-400 mt-1">يوم أمس</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'library':
        return <LibraryView onAddToProject={handleAddToProject} />;
      case 'research':
        return <ResearchWorkspace selectedBooks={selectedBooks} notes={researchNotes} onAddNote={addNote} />;
      case 'projects':
        return (
          <div className="flex items-center justify-center h-[80vh] text-gray-400 flex-col gap-4">
             <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">📁</div>
             <p className="text-xl font-medium">لا توجد مشاريع سابقة متاحة للعرض حالياً.</p>
             <button onClick={() => setActiveTab('library')} className="bg-emerald-600 text-white px-6 py-2 rounded-xl">ابدأ مشروعاً جديداً</button>
          </div>
        );
      default:
        return <div className="p-8">قريباً...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pr-64 min-h-screen transition-all">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-40 px-8 flex items-center justify-between">
           <div className="flex items-center gap-4">
              <span className="text-emerald-900/40 text-sm">أهلاً بك، باحث مريدي</span>
              <div className="w-px h-6 bg-gray-200"></div>
              <div className="flex items-center gap-2">
                 <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">ب</div>
                 <span className="font-bold text-gray-800 text-sm">الباحث الأكاديمي</span>
              </div>
           </div>
           <div className="flex items-center gap-6">
              <div className="flex -space-x-2 space-x-reverse">
                {selectedBooks.map(b => (
                  <img key={b.id} src={b.coverUrl} className="w-8 h-8 rounded-full border-2 border-white object-cover" title={b.title} />
                ))}
                {selectedBooks.length > 0 && (
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold border-2 border-white">
                    +{selectedBooks.length}
                  </div>
                )}
              </div>
           </div>
        </header>

        <div className="animate-in fade-in duration-500">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
