import React from 'react';
import { useAudio } from '../hooks/useAudio';

const AudioPlayer = ({ audioUrl, verseNumber }) => {
  const {
    audioRef,
    isPlaying,
    currentTime,
    duration,
    play,
    pause,
    seek
  } = useAudio();

  const formatTime = (time) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    if (!audioUrl) {
      console.log('No audio URL available');
      return;
    }

    if (isPlaying) {
      pause();
    } else {
      play(audioUrl);
    }
  };

  const handleSeek = (e) => {
    if (!duration) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    seek(newTime);
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-4 mb-4 shadow-lg">
      <audio 
        ref={audioRef} 
        preload="metadata"
        onError={(e) => console.error('Audio element error:', e)}
      />
      
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <button
            onClick={handlePlayPause}
            disabled={!audioUrl}
            className={`p-3 rounded-full transition-all duration-200 transform hover:scale-105 ${
              audioUrl 
                ? 'bg-green-500 hover:bg-green-600 text-white' 
                : 'bg-gray-300 cursor-not-allowed text-gray-500'
            }`}
          >
            {isPlaying ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6zM14 4h4v16h-4z"/>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>
          
          <div className="text-sm font-medium">
            <span className="text-gray-600 dark:text-gray-300">Ayat {verseNumber}</span>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className={`text-xs ${
            audioUrl 
              ? 'text-green-600 dark:text-green-400' 
              : 'text-red-600 dark:text-red-400'
          }`}>
            {audioUrl ? 'Audio tersedia' : 'Audio tidak tersedia'}
          </span>
        </div>
      </div>

      {audioUrl && (
        <div 
          className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 cursor-pointer relative"
          onClick={handleSeek}
        >
          <div 
            className="bg-green-500 h-2 rounded-full transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
          <div 
            className="absolute top-1/2 transform -translate-y-1/2 w-4 h-4 bg-green-500 rounded-full shadow-lg"
            style={{ left: `calc(${progress}% - 8px)` }}
          />
        </div>
      )}
    </div>
  );
};

export default AudioPlayer;