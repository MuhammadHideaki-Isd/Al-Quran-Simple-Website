const API_BASE = 'https://api.quran.com/api/v4';
const AUDIO_API = 'https://api.alquran.cloud/v1';

export const quranAPI = {
  async getSurahs() {
    try {
      const response = await fetch(`${API_BASE}/chapters?language=id`);
      const data = await response.json();
      
      const processedSurahs = data.chapters.map(surah => {
        let revelationPlace = surah.revelation_place;
        if (!revelationPlace || revelationPlace === 'makkah') {
          revelationPlace = 'meccan';
        } else if (revelationPlace === 'madinah') {
          revelationPlace = 'medinan';
        }
        
        return {
          ...surah,
          revelation_place: revelationPlace,
          name_simple: surah.name_simple || `Surah ${surah.id}`,
          name_arabic: surah.name_arabic || '',
          verses_count: surah.verses_count || 0,
          translated_name: surah.translated_name || { name: `Surah ${surah.id}` }
        };
      });
      
      return processedSurahs;
    } catch (error) {
      console.error('Error fetching surahs:', error);
      return [];
    }
  },

  async getSurahDetail(surahId) {
    try {
      const [versesResponse, audioResponse] = await Promise.all([
        fetch(`${API_BASE}/verses/by_chapter/${surahId}?language=id&translations=33&fields=text_uthmani,verse_key`),
        fetch(`${AUDIO_API}/surah/${surahId}/ar.alafasy`)
      ]);

      const versesData = await versesResponse.json();
      const audioData = await audioResponse.json();

      const versesWithAudio = versesData.verses.map(verse => {
        const audioAyah = audioData.data.ayahs.find(a => a.numberInSurah === verse.verse_number);
        return {
          ...verse,
          audio_url: audioAyah ? audioAyah.audio : null,
          text_uthmani: verse.text_uthmani || '',
          verse_key: verse.verse_key || `${surahId}:${verse.verse_number}`,
          translations: verse.translations || []
        };
      });

      return {
        verses: versesWithAudio,
        audio: audioData.data.ayahs || [],
        pagination: versesData.pagination
      };
    } catch (error) {
      console.error('Error fetching surah detail:', error);
      return { 
        verses: [], 
        audio: [],
        pagination: null
      };
    }
  },

  async getTafsir(verseId) {
    try {
      const response = await fetch(`${API_BASE}/tafsirs/33/verse/${verseId}?language=id`);
      const data = await response.json();
      return data.tafsir || { text: 'Tafsir tidak tersedia' };
    } catch (error) {
      console.error('Error fetching tafsir:', error);
      return { text: 'Tafsir tidak tersedia' };
    }
  },

  async getAudioUrl(surahId, verseNumber) {
    try {
      const response = await fetch(`${AUDIO_API}/ayah/${surahId}:${verseNumber}/ar.alafasy`);
      const data = await response.json();
      return data.data?.audio || null;
    } catch (error) {
      console.error('Error fetching audio:', error);
      return null;
    }
  }
};