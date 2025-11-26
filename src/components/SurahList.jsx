import React from 'react';

const SurahList = ({ surahs, onSurahSelect, bookmarks, currentSurahId }) => {
  const getSurahTypeColor = (revelationPlace) => {
    if (!revelationPlace) return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    
    const place = revelationPlace.toLowerCase();
    if (place === 'meccan') {
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    } else if (place === 'medinan') {
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    } else {
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getSurahTypeText = (revelationPlace) => {
    if (!revelationPlace) return 'Tidak diketahui';
    
    const place = revelationPlace.toLowerCase();
    if (place === 'meccan') {
      return 'Makkiyah';
    } else if (place === 'medinan') {
      return 'Madaniyah';
    } else {
      return 'Tidak diketahui';
    }
  };

  if (surahs.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">📖</div>
        <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
          Memuat surah...
        </h3>
        <p className="text-gray-500 dark:text-gray-500">
          Sedang mengambil data dari server
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {surahs.map((surah) => (
          <div
            key={surah.id}
            onClick={() => onSurahSelect(surah.id)}
            className={`bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border-2 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:shadow-xl ${
              currentSurahId === surah.id 
                ? 'border-green-500 dark:border-green-400' 
                : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {surah.id}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                    {surah.name_simple}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {surah.translated_name?.name || surah.name_simple} • {surah.verses_count} ayat
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSurahTypeColor(surah.revelation_place)}`}>
                  {getSurahTypeText(surah.revelation_place)}
                </span>
                <div className="text-2xl font-arabic text-gray-800 dark:text-gray-200 mt-1">
                  {surah.name_arabic}
                </div>
              </div>
            </div>
            
            {bookmarks.some(b => b.surah_id === surah.id) && (
              <div className="mt-2 flex items-center text-yellow-500 text-sm">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
                Ada bookmark
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SurahList;