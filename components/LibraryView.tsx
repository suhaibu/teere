
import React, { useState } from 'react';
import { Search as SearchIcon, Upload, BookOpen, Plus, MoreVertical } from 'lucide-react';
import { Book } from '../types';
import { INITIAL_BOOKS, UI_LABELS } from '../constants';

interface LibraryViewProps {
  onAddToProject: (book: Book) => void;
}

const LibraryView: React.FC<LibraryViewProps> = ({ onAddToProject }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [books] = useState<Book[]>(INITIAL_BOOKS);

  const filteredBooks = books.filter(b => 
    b.title.includes(searchTerm) || b.author.includes(searchTerm)
  );

  return (
    <div className="p-8">
      <header className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-emerald-900 mb-2">{UI_LABELS.library}</h1>
          <p className="text-gray-500">تصفح وإدارة المحتوى العلمي المريدي</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl flex items-center gap-2 shadow-lg shadow-emerald-100 transition-all font-bold">
          <Upload size={20} />
          {UI_LABELS.upload}
        </button>
      </header>

      <div className="relative mb-8 max-w-2xl">
        <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input 
          type="text"
          placeholder={UI_LABELS.searchPlaceholder}
          className="w-full pr-12 pl-4 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none shadow-sm transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredBooks.map((book) => (
          <div key={book.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="h-48 relative overflow-hidden">
              <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <button 
                  onClick={() => onAddToProject(book)}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-xl transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-emerald-600 px-2 py-1 bg-emerald-50 rounded-lg">{book.category}</span>
                <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={16} /></button>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">{book.title}</h3>
              <p className="text-gray-500 text-sm mb-4 line-clamp-2">{book.summary}</p>
              <div className="flex items-center justify-between border-t pt-4">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <BookOpen size={14} />
                  <span>{book.author}</span>
                </div>
                <button className="text-emerald-600 font-bold text-sm hover:underline">تفاصيل</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LibraryView;
