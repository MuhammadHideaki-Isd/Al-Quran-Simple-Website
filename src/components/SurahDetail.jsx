import React, { useState, useEffect } from 'react';
import AudioPlayer from './AudioPlayer';
import { quranAPI } from '../utils/quranApi';
import { cleanHTML } from '../utils/helpers';

const SurahDetail = ({ surah, onBack, onBookmark, bookmarks }) => {
  const [tafsirData, setTafsirData] = useState({});
  const [loadingTafsir, setLoadingTafsir] = useState({});

  useEffect(() => {
    if (surah?.verses) {
      surah.verses.forEach(async (verse) => {
        setLoadingTafsir(prev => ({ ...prev, [verse.id]: true }));
        
        try {
          const tafsir = await quranAPI.getTafsir(verse.id);
          setTafsirData(prev => ({
            ...prev,
            [verse.id]: tafsir
          }));
        } catch (error) {
          console.error(`Error loading tafsir for verse ${verse.id}:`, error);
          setTafsirData(prev => ({
            ...prev,
            [verse.id]: { text: 'Tafsir tidak tersedia' }
          }));
        } finally {
          setLoadingTafsir(prev => ({ ...prev, [verse.id]: false }));
        }
      });
    }
  }, [surah]);

  if (!surah) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">📖</div>
        <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
          Memuat surah...
        </h3>
      </div>
    );
  }

  const isBookmarked = (verse) => bookmarks.some(b => b.id === verse.id);

  const getRevelationText = (revelationPlace) => {
    if (!revelationPlace) return 'Tidak diketahui';
    
    const place = revelationPlace.toLowerCase();
    if (place === 'meccan') return 'Makkiyah';
    if (place === 'medinan') return 'Madaniyah';
    return 'Tidak diketahui';
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header Surah */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-3xl p-8 text-white mb-8 shadow-2xl">
        <button
          onClick={onBack}
          className="mb-4 flex items-center text-white/90 hover:text-white transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali ke Daftar Surah
        </button>
        
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">{surah.name_simple}</h1>
          <div className="text-6xl font-arabic mb-4">{surah.name_arabic}</div>
          <p className="text-xl opacity-90 mb-4">{surah.translated_name?.name}</p>
          <div className="flex justify-center space-x-6 text-sm">
            <span>📖 {surah.verses_count} Ayat</span>
            <span>🏛️ {getRevelationText(surah.revelation_place)}</span>
            <span>🔢 No. {surah.id}</span>
          </div>
        </div>
      </div>

      {/* Daftar Ayat */}
      <div className="space-y-6">
        {surah.verses?.length > 0 ? (
          surah.verses.map((verse) => (
            <div
              key={verse.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
            >
              {/* Header Ayat */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {verse.verse_number}
                  </div>
                  <span className="text-gray-600 dark:text-gray-300">Ayat {verse.verse_number}</span>
                </div>
                
                <button
                  onClick={() => onBookmark(verse, surah)}
                  className={`p-2 rounded-full transition-all duration-200 ${
                    isBookmarked(verse)
                      ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                      : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-900/20'
                  }`}
                >
                  <svg className="w-5 h-5" fill={isBookmarked(verse) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </button>
              </div>

              {/* Teks Arab */}
              <div className="text-3xl font-arabic text-right leading-loose mb-4 text-gray-900 dark:text-white">
                {verse.text_uthmani}
              </div>

              {/* Terjemahan */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 mb-4 border-l-4 border-blue-500">
                <p className="text-gray-700 dark:text-gray-300 italic">
                  {cleanHTML(verse.translations?.[0]?.text) || 'Terjemahan tidak tersedia'}
                </p>
              </div>

              {/* Tafsir */}
              {tafsirData[verse.id] && (
                <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border-l-4 border-green-500 mb-4">
                  <h4 className="font-semibold text-green-800 dark:text-green-300 mb-2">Tafsir:</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    {tafsirData[verse.id].text}
                  </p>
                </div>
              )}

              {loadingTafsir[verse.id] && (
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 mb-4">
                  <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                    <div className="w-4 h-4 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                    <span>Memuat tafsir...</span>
                  </div>
                </div>
              )}

              {/* Audio Player */}
              <AudioPlayer 
                audioUrl={verse.audio_url} 
                verseNumber={verse.verse_number}
              />
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">📖</div>
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              Ayat tidak tersedia
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              Gagal memuat ayat-ayat surah ini
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SurahDetail;