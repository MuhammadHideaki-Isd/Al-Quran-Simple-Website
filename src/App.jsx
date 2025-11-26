import React, { useState, useEffect } from 'react';
import { useQuran } from './hooks/useQuran';
import Navbar from './components/Navbar';
import SurahList from './components/SurahList';
import SurahDetail from './components/SurahDetail';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentView, setCurrentView] = useState('surahs');
  const [selectedSurahId, setSelectedSurahId] = useState(null);
  
  const {
    surahs,
    currentSurah,
    loading,
    bookmarks,
    statistics,
    loadSurahDetail,
    toggleBookmark
  } = useQuran();

  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSurahSelect = async (surahId) => {
    setSelectedSurahId(surahId);
    await loadSurahDetail(surahId);
    setCurrentView('surah-detail');
  };

  const handleBackToList = () => {
    setSelectedSurahId(null);
    setCurrentView('surahs');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'surah-detail':
        return (
          <SurahDetail
            surah={currentSurah}
            onBack={handleBackToList}
            onBookmark={toggleBookmark}
            bookmarks={bookmarks}
          />
        );

      case 'bookmarks':
        return (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              ⭐ Bookmark Ayat ({bookmarks.length})
            </h2>
            
            {bookmarks.length > 0 ? (
              <div className="space-y-4">
                {bookmarks.map((bookmark) => (
                  <div
                    key={bookmark.id}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {bookmark.surah_name} : Ayat {bookmark.verse_number}
                        {bookmark.surah_name_arabic && (
                          <span className="text-xs text-gray-500 ml-2">({bookmark.surah_name_arabic})</span>
                        )}
                      </span>
                      <button
                        onClick={() => toggleBookmark(bookmark)}
                        className="p-2 text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 rounded-full"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                      </button>
                    </div>
                    
                    <div className="text-2xl font-arabic text-right leading-loose mb-3 text-gray-900 dark:text-white">
                      {bookmark.text_uthmani}
                    </div>
                    
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3">
                      <p className="text-gray-700 dark:text-gray-300 text-sm">
                        {bookmark.translation || bookmark.translations?.[0]?.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">⭐</div>
                <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                  Belum ada bookmark
                </h3>
                <p className="text-gray-500 dark:text-gray-500">
                  Klik ikon bintang pada ayat untuk menambah bookmark
                </p>
              </div>
            )}
          </div>
        );

      default:
        return (
          <div className="max-w-7xl mx-auto">
            {/* Statistics Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
                <div className="text-3xl font-bold">{statistics.total}</div>
                <div className="text-blue-100">Total Surah</div>
              </div>
              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white shadow-lg">
                <div className="text-3xl font-bold">{statistics.meccan}</div>
                <div className="text-red-100">Surah Makkiyah</div>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
                <div className="text-3xl font-bold">{statistics.medinan}</div>
                <div className="text-green-100">Surah Madaniyah</div>
              </div>
            </div>
            
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              </div>
            ) : (
              <SurahList
                surahs={surahs}
                onSurahSelect={handleSurahSelect}
                bookmarks={bookmarks}
                currentSurahId={selectedSurahId}
              />
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
        currentView={currentView}
        setCurrentView={setCurrentView}
        bookmarks={bookmarks}
      />
      
      <main className="container mx-auto px-4 py-8">
        {renderCurrentView()}
      </main>

      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p>© 2024 Tafsir Quran Simple - Fokus pada Pembelajaran</p>
            <p className="text-sm mt-2">Data dari Quran.com API • Audio dari AlQuran.cloud</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;