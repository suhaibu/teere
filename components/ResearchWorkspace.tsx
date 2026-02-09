
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, BookCheck, ScrollText, Download, Loader2 } from 'lucide-react';
import { Book, ResearchNote, ChatMessage } from '../types';
import { geminiService } from '../services/geminiService';

interface ResearchWorkspaceProps {
  selectedBooks: Book[];
  notes: ResearchNote[];
  onAddNote: (content: string) => void;
}

const ResearchWorkspace: React.FC<ResearchWorkspaceProps> = ({ selectedBooks, notes, onAddNote }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await geminiService.analyzeWithContext(input, selectedBooks, notes);
    
    setMessages(prev => [...prev, { role: 'model', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-100px)] max-w-6xl mx-auto p-4 gap-6">
      <div className="flex gap-4 h-full overflow-hidden">
        {/* Chat Section */}
        <div className="flex-1 flex flex-col bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
          <header className="bg-emerald-50 p-4 border-b border-emerald-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500 rounded-xl text-white">
                <Sparkles size={18} />
              </div>
              <h2 className="font-bold text-emerald-900">المساعد البحثي الذكي</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-emerald-600 bg-emerald-100 px-2 py-1 rounded-full">
                {selectedBooks.length} مراجع مفعلة
              </span>
            </div>
          </header>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
                  <ScrollText size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">ابدأ بحثك الآن</h3>
                  <p className="text-gray-500 max-w-sm">اسأل أي شيء عن المراجع المختارة، وسيقوم المساعد بتحليل المحتوى وتوثيق الإجابات.</p>
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  <button onClick={() => setInput('لخص لي أهم محاور مسالك الجنان')} className="text-sm bg-gray-100 hover:bg-emerald-50 px-4 py-2 rounded-xl transition-colors">لخص محاور مسالك الجنان</button>
                  <button onClick={() => setInput('ماذا قال الشيخ عن فضل العلم؟')} className="text-sm bg-gray-100 hover:bg-emerald-50 px-4 py-2 rounded-xl transition-colors">فضل العلم في الكتابات</button>
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-gray-100 text-gray-800 border border-gray-200'
                }`}>
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-end">
                <div className="bg-gray-100 p-4 rounded-2xl border border-gray-200 flex items-center gap-3 text-gray-500">
                  <Loader2 className="animate-spin" size={18} />
                  <span>جاري التحليل والتوثيق...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <div className="relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                placeholder="اسأل المساعد عن المراجع..."
                className="w-full pr-4 pl-16 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none resize-none shadow-sm h-16"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 disabled:opacity-50 transition-all shadow-lg shadow-emerald-900/20"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Notes & Context Panel */}
        <div className="w-80 flex flex-col gap-4">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-md flex-1 flex flex-col overflow-hidden">
            <header className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-800">المراجع المختارة</h3>
              <button className="text-emerald-600 hover:text-emerald-700 p-1">
                <Download size={18} />
              </button>
            </header>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
              {selectedBooks.length > 0 ? selectedBooks.map(book => (
                <div key={book.id} className="flex items-center gap-3 p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
                  <BookCheck className="text-emerald-600 shrink-0" size={18} />
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-gray-800 truncate">{book.title}</p>
                    <p className="text-xs text-gray-500 truncate">{book.author}</p>
                  </div>
                </div>
              )) : (
                <p className="text-gray-400 text-center py-8 text-sm italic">لم يتم اختيار مراجع بعد</p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-md h-1/2 flex flex-col overflow-hidden">
             <header className="p-4 border-b border-gray-100 bg-gray-50">
              <h3 className="font-bold text-gray-800">مسودة البحث</h3>
            </header>
            <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
              {notes.length > 0 ? notes.map(note => (
                <div key={note.id} className="p-3 bg-gray-50 rounded-xl border border-gray-100 text-xs text-gray-700">
                  {note.content}
                </div>
              )) : (
                <p className="text-gray-400 text-center py-8 text-sm italic">المسودة فارغة</p>
              )}
            </div>
            <button className="m-4 bg-emerald-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-emerald-700 transition-all">تصدير لمشروع</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResearchWorkspace;
