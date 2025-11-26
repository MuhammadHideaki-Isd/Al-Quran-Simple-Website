import { useState, useEffect } from 'react';
import { quranAPI } from '../utils/quranApi';
import { getStaticStatistics } from '../utils/helpers';

export const useQuran = () => {
  const [surahs, setSurahs] = useState([]);
  const [currentSurah, setCurrentSurah] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bookmarks, setBookmarks] = useState([]);
  const [statistics, setStatistics] = useState(getStaticStatistics());

  useEffect(() => {
    loadSurahs();
    loadBookmarks();
  }, []);

  useEffect(() => {
    localStorage.setItem('quran-bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    if (surahs.length > 0) {
      const meccanCount = surahs.filter(s => 
        s.revelation_place && s.revelation_place.toLowerCase() === 'meccan'
      ).length;
      
      const medinanCount = surahs.filter(s => 
        s.revelation_place && s.revelation_place.toLowerCase() === 'medinan'
      ).length;

      setStatistics({
        total: surahs.length,
        meccan: meccanCount,
        medinan: medinanCount
      });
    }
  }, [surahs]);

  const loadSurahs = async () => {
    setLoading(true);
    try {
      const surahsData = await quranAPI.getSurahs();
      setSurahs(surahsData);
    } catch (error) {
      console.error('Failed to load surahs:', error);
      setSurahs([]);
    } finally {
      setLoading(false);
    }
  };

  const loadSurahDetail = async (surahId) => {
    setLoading(true);
    try {
      const surahDetail = await quranAPI.getSurahDetail(surahId);
      const surahInfo = surahs.find(s => s.id === surahId);
      
      setCurrentSurah({
        ...surahInfo,
        ...surahDetail
      });
    } catch (error) {
      console.error('Failed to load surah detail:', error);
      setCurrentSurah(null);
    } finally {
      setLoading(false);
    }
  };

  const toggleBookmark = (verse, surahData = null) => {
    setBookmarks(prev => {
      const exists = prev.find(b => b.id === verse.id);
      
      if (exists) {
        return prev.filter(b => b.id !== verse.id);
      } else {
        const bookmarkData = {
          id: verse.id,
          verse_number: verse.verse_number,
          text_uthmani: verse.text_uthmani,
          translation: verse.translations?.[0]?.text,
          surah_id: surahData?.id || verse.chapter_id,
          surah_name: surahData?.name_simple || `Surah ${surahData?.id || verse.chapter_id}`,
          surah_name_arabic: surahData?.name_arabic,
          timestamp: Date.now()
        };
        return [...prev, bookmarkData];
      }
    });
  };

  const loadBookmarks = () => {
    try {
      const saved = localStorage.getItem('quran-bookmarks');
      if (saved) {
        setBookmarks(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Failed to load bookmarks:', error);
      setBookmarks([]);
    }
  };

  return {
    surahs,
    currentSurah,
    loading,
    bookmarks,
    statistics,
    loadSurahDetail,
    toggleBookmark
  };
};