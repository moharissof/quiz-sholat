export interface Question {
  id: number;
  type: 'text' | 'image';
  question: string;
  image?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const quizQuestions: Question[] = [
  // ==================== TEXT QUESTIONS (10 soal) ====================
  {
    id: 1,
    type: 'text',
    question: 'Berapa jumlah rakaat sholat Subuh?',
    options: ['1 rakaat', '2 rakaat', '3 rakaat', '4 rakaat'],
    correctAnswer: 1,
    explanation: 'Sholat Subuh memiliki 2 rakaat. Subuh adalah sholat pertama di pagi hari! 🌅'
  },
  {
    id: 2,
    type: 'text',
    question: 'Apa yang dibaca setelah Al-Fatihah dalam sholat?',
    options: ['Doa Qunut', 'Surat pendek', 'Tasyahud', 'Salam'],
    correctAnswer: 1,
    explanation: 'Setelah Al-Fatihah, kita membaca surat pendek dari Al-Quran. 📖'
  },
  {
    id: 3,
    type: 'text',
    question: 'Berapa kali kita sujud dalam satu rakaat?',
    options: ['1 kali', '2 kali', '3 kali', '4 kali'],
    correctAnswer: 1,
    explanation: 'Dalam satu rakaat, kita sujud sebanyak 2 kali. 🙇'
  },
  {
    id: 4,
    type: 'text',
    question: 'Gerakan apa yang dilakukan setelah ruku?',
    options: ['Sujud', "I'tidal", 'Duduk', 'Salam'],
    correctAnswer: 1,
    explanation: "Setelah ruku, kita melakukan i'tidal (berdiri tegak). 🧍"
  },
  {
    id: 5,
    type: 'text',
    question: 'Berapa jumlah rakaat sholat Maghrib?',
    options: ['2 rakaat', '3 rakaat', '4 rakaat', '5 rakaat'],
    correctAnswer: 1,
    explanation: 'Sholat Maghrib memiliki 3 rakaat. Dilaksanakan saat matahari terbenam. 🌇'
  },
  {
    id: 6,
    type: 'text',
    question: 'Apa nama gerakan membungkukkan badan dalam sholat?',
    options: ['Sujud', 'Ruku', "I'tidal", 'Takbir'],
    correctAnswer: 1,
    explanation: 'Ruku adalah gerakan membungkukkan badan dengan tangan memegang lutut. 🙏'
  },
  {
    id: 7,
    type: 'text',
    question: 'Kapan waktu sholat Isya?',
    options: ['Pagi hari', 'Siang hari', 'Sore hari', 'Malam hari'],
    correctAnswer: 3,
    explanation: 'Sholat Isya dilaksanakan pada malam hari setelah Maghrib. 🌙'
  },
  {
    id: 8,
    type: 'text',
    question: 'Apa yang diucapkan saat mengangkat tangan di awal sholat?',
    options: ['Alhamdulillah', 'Allahu Akbar', 'Subhanallah', 'Astaghfirullah'],
    correctAnswer: 1,
    explanation: 'Takbiratul Ihram adalah mengucapkan "Allahu Akbar" di awal sholat. ✨'
  },
  {
    id: 9,
    type: 'text',
    question: 'Berapa jumlah sholat wajib dalam sehari semalam?',
    options: ['3 kali', '4 kali', '5 kali', '6 kali'],
    correctAnswer: 2,
    explanation: 'Ada 5 sholat wajib: Subuh, Dzuhur, Ashar, Maghrib, dan Isya! 🕌'
  },
  {
    id: 10,
    type: 'text',
    question: "Menghadap ke arah mana saat sholat?",
    options: ['Utara', 'Selatan', "Kiblat (Ka'bah)", 'Timur'],
    correctAnswer: 2,
    explanation: "Saat sholat, kita menghadap ke arah Kiblat yaitu Ka'bah di Mekah! 🕋"
  },

  // ==================== IMAGE QUESTIONS (5 soal bergambar) ====================
  {
    id: 11,
    type: 'image',
    question: 'Gerakan sholat apa yang ditunjukkan pada gambar ini?',
    image: '/images/ruku.jpg',
    options: ['Sujud', 'Ruku', "I'tidal", 'Takbir'],
    correctAnswer: 1,
    explanation: 'Gambar menunjukkan gerakan Ruku - membungkukkan badan dengan tangan memegang lutut! 🙏'
  },
  {
    id: 12,
    type: 'image',
    question: 'Ini adalah gambar gerakan apa?',
    image: '/images/sujud.jpg',
    options: ['Ruku', 'Duduk', 'Sujud', 'Berdiri'],
    correctAnswer: 2,
    explanation: 'Gambar menunjukkan gerakan Sujud - meletakkan dahi, hidung, kedua tangan, lutut, dan jari kaki di lantai! 🙇'
  },
  {
    id: 13,
    type: 'image',
    question: 'Gambar ini menunjukkan posisi apa dalam sholat?',
    image: '/images/duduk.jpg',
    options: ["I'tidal", 'Duduk Tasyahud', 'Ruku', 'Sujud'],
    correctAnswer: 1,
    explanation: 'Gambar menunjukkan posisi Duduk Tasyahud untuk membaca tahiyat! 🪑'
  },
  {
    id: 14,
    type: 'image',
    question: 'Apa nama gerakan yang terlihat pada gambar?',
    image: '/images/takbir.jpg',
    options: ['Takbiratul Ihram', 'Ruku', 'Sujud', 'Salam'],
    correctAnswer: 0,
    explanation: 'Gambar menunjukkan Takbiratul Ihram - mengangkat tangan sejajar telinga dan mengucapkan Allahu Akbar! ✋'
  },
  {
    id: 15,
    type: 'image',
    question: 'Gerakan apa yang ditunjukkan pada gambar ini?',
    image: '/images/salam.jpg',
    options: ['Takbir', 'Ruku', 'Salam', 'Duduk'],
    correctAnswer: 2,
    explanation: 'Gambar menunjukkan gerakan Salam – menoleh ke kanan dan ke kiri sambil mengucapkan salam untuk mengakhiri sholat! 🙏'
  },

];

export const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
