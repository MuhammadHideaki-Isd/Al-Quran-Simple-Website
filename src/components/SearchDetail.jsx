import React, { useState, useEffect } from 'react';
import { quranAPI } from '../utils/quranApi';
import { cleanHTML, getSurahInfo } from '../utils/helpers';
import AudioPlayer from './AudioPlayer';

const SearchDetail = ({ searchResult, onBack, onBookmark, isBookmarked }) => {
  const [tafsir, setTafsir] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDetail = async () => {
      setLoading(true);
      try {
        // Load tafsir
        const tafsirData = await quranAPI.getTafsir(searchResult.id);
        setTafsir(tafsirData);

        // Load audio
        const audio = await quranAPI.getAudioUrl(
          searchResult.chapter_id || searchResult.surah_id, 
          searchResult.verse_number
        );
        setAudioUrl(audio);

      } catch (error) {
        console.error('Error loading detail:', error);
      } finally {
        setLoading(false);
      }
    };

    if (searchResult) {
      loadDetail();
    }
  }, [searchResult]);

  if (!searchResult) return null;

  const surahInfo = getSurahInfo(searchResult.chapter_id || searchResult.surah_id);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Kembali ke Hasil Pencarian</span>
          </button>

          <button
            onClick={() => onBookmark(searchResult)}
            className={`p-3 rounded-full transition-all duration-200 ${
              isBookmarked
                ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-900/20'
            }`}
          >
            <svg className="w-6 h-6" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </button>
        </div>

        {/* Surah Info Card */}
        <div className="bg-gradient-to-br from-purple-600 to-blue-700 rounded-3xl p-8 text-white mb-8 shadow-2xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-2">{surahInfo.name}</h1>
            <div className="text-6xl font-arabic mb-4">{surahInfo.arabic}</div>
            <p className="text-xl opacity-90 mb-4">Ayat {searchResult.verse_number}</p>
            <div className="flex justify-center space-x-6 text-sm">
              <span>📖 {surahInfo.revelation === 'meccan' ? 'Makkiyah' : 'Madaniyah'}</span>
              <span>🔢 Surah {searchResult.chapter_id || searchResult.surah_id}</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Arabic Text */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="text-3xl font-arabic text-right leading-loose text-gray-900 dark:text-white">
                {searchResult.text_uthmani || searchResult.text}
              </div>
            </div>

            {/* Translation */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border-l-4 border-blue-500">
              <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-3 text-lg">Terjemahan:</h3>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                {cleanHTML(searchResult.translation || searchResult.translations?.[0]?.text) || 'Terjemahan tidak tersedia'}
              </p>
            </div>

            {/* Tafsir */}
            {tafsir && (
              <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-6 border-l-4 border-green-500">
                <h3 className="font-semibold text-green-800 dark:text-green-300 mb-3 text-lg">Tafsir:</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {tafsir.text}
                </p>
              </div>
            )}

            {/* Audio Player */}
            {audioUrl && (
              <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 shadow-lg">
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-4 text-lg">Audio Recitation:</h3>
                <AudioPlayer 
                  audioUrl={audioUrl} 
                  verseNumber={searchResult.verse_number}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchDetail;