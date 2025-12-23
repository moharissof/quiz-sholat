'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { quizQuestions, shuffleArray, Question } from '@/data/quizData';

type GameState = 'welcome' | 'start' | 'playing' | 'result';

export default function QuizGame() {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [playerName, setPlayerName] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [streak, setStreak] = useState(0);
  const [stars, setStars] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  
  const bgMusicRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio on mount
  useEffect(() => {
    bgMusicRef.current = new Audio('/sound/lagu.mp3');
    bgMusicRef.current.loop = true;
    bgMusicRef.current.volume = 0.3;

    return () => {
      if (bgMusicRef.current) {
        bgMusicRef.current.pause();
        bgMusicRef.current = null;
      }
    };
  }, []);

  // Play/pause music based on game state
  useEffect(() => {
    if (gameState === 'playing' && bgMusicRef.current) {
      bgMusicRef.current.play().catch(() => {
        // Handle autoplay restrictions
        console.log('Autoplay blocked, user interaction needed');
      });
      setIsMusicPlaying(true);
    } else if (gameState === 'result' && bgMusicRef.current) {
      bgMusicRef.current.pause();
      setIsMusicPlaying(false);
    }
  }, [gameState]);

  const toggleMusic = () => {
    if (bgMusicRef.current) {
      if (isMusicPlaying) {
        bgMusicRef.current.pause();
      } else {
        bgMusicRef.current.play();
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerActive && timeLeft > 0 && !showExplanation) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !showExplanation) {
      handleTimeout();
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timeLeft, showExplanation]);

  const handleTimeout = () => {
    setShowExplanation(true);
    setStreak(0);
    setIsTimerActive(false);
  };

  const startGame = useCallback(() => {
    const shuffled = shuffleArray(quizQuestions);
    setQuestions(shuffled);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setStreak(0);
    setStars(0);
    setTimeLeft(30);
    setIsTimerActive(true);
    setGameState('playing');
  }, []);

  const handleAnswerSelect = (index: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    setShowExplanation(true);
    setIsTimerActive(false);
    
    const isCorrect = index === questions[currentQuestion].correctAnswer;
    
    if (isCorrect) {
      const timeBonus = Math.floor(timeLeft / 3);
      const streakBonus = streak >= 3 ? 5 : 0;
      const points = 10 + timeBonus + streakBonus;
      
      setScore((prev) => prev + points);
      setStreak((prev) => prev + 1);
      
      if (streak + 1 >= 3) {
        setStars((prev) => prev + 1);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      }
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setTimeLeft(30);
      setIsTimerActive(true);
    } else {
      setGameState('result');
    }
  };

  const getGrade = () => {
    const percentage = (score / (questions.length * 15)) * 100;
    if (percentage >= 90) return { emoji: '🏆', text: 'LUAR BIASA!', color: 'text-yellow-500' };
    if (percentage >= 70) return { emoji: '🌟', text: 'HEBAT!', color: 'text-green-500' };
    if (percentage >= 50) return { emoji: '👍', text: 'BAGUS!', color: 'text-blue-500' };
    return { emoji: '💪', text: 'TERUS BELAJAR!', color: 'text-purple-500' };
  };

  // Welcome Screen - Name Input
  if (gameState === 'welcome') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="card-game border-purple-400 max-w-lg w-full text-center animate-slide-up">
          {/* Welcome Icon */}
          <div className="text-7xl mb-4 animate-bounce-slow">👋</div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">
            Assalamualaikum!
          </h1>
          
          <p className="text-lg text-gray-600 mb-6">
            Selamat datang di Quiz Sholat 🕌
          </p>

          {/* Decorative elements */}
          <div className="flex justify-center gap-3 text-3xl mb-6">
            <span className="animate-float" style={{ animationDelay: '0s' }}>🌟</span>
            <span className="animate-float" style={{ animationDelay: '0.2s' }}>🕋</span>
            <span className="animate-float" style={{ animationDelay: '0.4s' }}>🌟</span>
          </div>

          {/* Name Input */}
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-6">
            <label className="block text-lg font-bold text-gray-700 mb-3">
              ✏️ Siapa nama kamu?
            </label>
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Ketik nama kamu di sini..."
              className="w-full px-4 py-3 text-lg rounded-xl border-3 border-purple-300 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 text-center font-semibold text-gray-700 placeholder-gray-400"
              maxLength={20}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && playerName.trim()) {
                  setGameState('start');
                }
              }}
            />
          </div>

          <button
            onClick={() => setGameState('start')}
            disabled={!playerName.trim()}
            className={`btn-game text-xl px-10 py-4 w-full transition-all duration-300 ${
              playerName.trim()
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 cursor-pointer'
                : 'bg-gray-300 cursor-not-allowed opacity-50'
            }`}
          >
            {playerName.trim() ? `Halo, ${playerName}! 🚀` : 'Masukkan nama dulu ya... 😊'}
          </button>

          {/* Fun decorations */}
          <div className="mt-6 flex justify-center gap-2">
            {['🤲', '📿', '🕌', '📖', '⭐'].map((emoji, i) => (
              <span key={i} className="text-2xl animate-sparkle" style={{ animationDelay: `${i * 0.2}s` }}>
                {emoji}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Start Screen
  if (gameState === 'start') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="card-game border-orange-400 max-w-lg w-full text-center animate-slide-up">
          {/* Mosque Icon */}
          <div className="text-8xl mb-4 animate-bounce-slow">🕌</div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">
            Quiz Sholat
          </h1>
          
          <p className="text-xl text-gray-600 mb-1">
            Ayo Belajar Sholat! 🤲
          </p>

          {/* Player greeting */}
          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl py-2 px-4 mb-4 inline-block">
            <span className="text-lg font-bold text-orange-700">🎯 Pemain: {playerName}</span>
          </div>
          
          <div className="flex justify-center gap-4 text-4xl my-4">
            <span className="animate-float" style={{ animationDelay: '0s' }}>⭐</span>
            <span className="animate-float" style={{ animationDelay: '0.2s' }}>🌙</span>
            <span className="animate-float" style={{ animationDelay: '0.4s' }}>✨</span>
          </div>

          <div className="bg-gradient-to-r from-cyan-100 to-orange-100 rounded-2xl p-4 mb-6">
            <h3 className="font-bold text-lg text-gray-700 mb-2">📚 Cara Bermain:</h3>
            <ul className="text-left text-gray-600 space-y-1">
              <li>• Jawab 15 pertanyaan tentang sholat (10 teks + 5 gambar)</li>
              <li>• Kamu punya 30 detik untuk setiap soal</li>
              <li>• Jawab cepat dapat bonus poin! ⚡</li>
              <li>• 3x benar berturut-turut dapat bintang! ⭐</li>
            </ul>
          </div>

          <button
            onClick={startGame}
            className="btn-game bg-gradient-to-r from-orange-500 to-amber-500 text-2xl px-12 py-4 hover:from-orange-600 hover:to-amber-600"
          >
            🎮 MULAI BERMAIN
          </button>

          <div className="mt-6 flex justify-center gap-2">
            {['🌅', '☀️', '🌤️', '🌇', '🌙'].map((emoji, i) => (
              <span key={i} className="text-2xl animate-sparkle" style={{ animationDelay: `${i * 0.3}s` }}>
                {emoji}
              </span>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-2">5 Waktu Sholat</p>
        </div>
      </div>
    );
  }

  // Playing Screen
  if (gameState === 'playing' && questions.length > 0) {
    const question = questions[currentQuestion];
    const isCorrect = selectedAnswer === question.correctAnswer;

    return (
      <div className="min-h-screen p-4 relative">
        {/* Confetti */}
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-confetti text-2xl"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: '100%',
                  animationDelay: `${Math.random() * 0.5}s`,
                }}
              >
                {['⭐', '🌟', '✨', '🎉', '🎊'][Math.floor(Math.random() * 5)]}
              </div>
            ))}
          </div>
        )}

        {/* Header */}
        <div className="max-w-2xl mx-auto mb-4">
          <div className="flex justify-between items-center bg-white/80 rounded-2xl p-3 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏆</span>
              <span className="font-bold text-lg text-orange-600">{score}</span>
            </div>
            
            <div className="flex items-center gap-1">
              {[...Array(stars)].map((_, i) => (
                <span key={i} className="text-xl animate-sparkle">⭐</span>
              ))}
              {stars === 0 && <span className="text-gray-400 text-sm">Kumpulkan bintang!</span>}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔥</span>
                <span className="font-bold text-lg text-red-500">{streak}</span>
              </div>
              
              {/* Music Toggle Button */}
              <button
                onClick={toggleMusic}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-xl shadow-md hover:scale-110 transition-transform"
                title={isMusicPlaying ? 'Matikan Musik' : 'Nyalakan Musik'}
              >
                {isMusicPlaying ? '🔊' : '🔇'}
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-3 bg-white/50 rounded-full h-4 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-orange-400 to-amber-400 transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
          <p className="text-center text-sm text-gray-600 mt-1">
            Soal {currentQuestion + 1} dari {questions.length}
          </p>
        </div>

        {/* Question Card */}
        <div className="max-w-2xl mx-auto">
          <div className={`card-game ${showExplanation ? (isCorrect ? 'border-green-400' : 'border-red-400') : 'border-cyan-400'} animate-slide-up`}>
            {/* Timer */}
            <div className="flex justify-center mb-4">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold
                ${timeLeft <= 10 ? 'bg-red-100 text-red-600 animate-wiggle' : 'bg-cyan-100 text-cyan-600'}`}>
                {timeLeft}
              </div>
            </div>

            {/* Question Type Badge */}
            <div className="flex justify-center mb-4">
              <span className={`px-4 py-1 rounded-full text-sm font-semibold
                ${question.type === 'image' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                {question.type === 'image' ? '🖼️ Pertanyaan Gambar' : '📝 Pertanyaan Teks'}
              </span>
            </div>

            {/* Image (if any) */}
            {question.type === 'image' && question.image && (
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-4 shadow-inner">
                  <img 
                    src={question.image} 
                    alt="Gambar pertanyaan"
                    className="w-48 h-48 object-contain"
                  />
                </div>
              </div>
            )}

            {/* Question Text */}
            <h2 className="text-xl md:text-2xl font-bold text-center text-gray-800 mb-6">
              {question.question}
            </h2>

            {/* Options */}
            <div className="grid gap-3">
              {question.options.map((option, index) => {
                let buttonStyle = 'bg-gradient-to-r from-white to-gray-50 border-2 border-gray-200 hover:border-cyan-400 hover:from-cyan-50 hover:to-white';
                
                if (showExplanation) {
                  if (index === question.correctAnswer) {
                    buttonStyle = 'bg-gradient-to-r from-green-400 to-emerald-400 border-2 border-green-500 text-white';
                  } else if (index === selectedAnswer && !isCorrect) {
                    buttonStyle = 'bg-gradient-to-r from-red-400 to-rose-400 border-2 border-red-500 text-white';
                  } else {
                    buttonStyle = 'bg-gray-100 border-2 border-gray-200 opacity-50';
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showExplanation}
                    className={`p-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-102 active:scale-98 ${buttonStyle}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                        ${showExplanation && index === question.correctAnswer ? 'bg-white/30' : 'bg-orange-100 text-orange-600'}`}>
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div className={`mt-6 p-4 rounded-xl animate-slide-up ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-3xl">{isCorrect ? '🎉' : '😢'}</span>
                  <span className={`font-bold text-xl ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                    {isCorrect ? 'BENAR!' : 'KURANG TEPAT'}
                  </span>
                  {isCorrect && streak >= 3 && (
                    <span className="text-xl animate-bounce-slow">⭐ Combo!</span>
                  )}
                </div>
                <p className="text-gray-700">{question.explanation}</p>
              </div>
            )}

            {/* Next Button */}
            {showExplanation && (
              <button
                onClick={nextQuestion}
                className="btn-game bg-gradient-to-r from-cyan-500 to-blue-500 w-full mt-6 text-xl hover:from-cyan-600 hover:to-blue-600"
              >
                {currentQuestion < questions.length - 1 ? 'LANJUT ➡️' : 'LIHAT HASIL 🏆'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  if (gameState === 'result') {
    const grade = getGrade();
    const maxScore = questions.length * 15;
    const percentage = Math.round((score / maxScore) * 100);

    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="card-game border-yellow-400 max-w-lg w-full text-center animate-slide-up">
          {/* Trophy */}
          <div className="text-8xl mb-4 animate-bounce-slow">{grade.emoji}</div>
          
          <h1 className={`text-4xl font-bold mb-2 ${grade.color}`}>
            {grade.text}
          </h1>
          
          {/* Player Name */}
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl py-2 px-4 mb-4 inline-block">
            <span className="text-lg font-bold text-purple-700">🎖️ {playerName}</span>
          </div>

          {/* Score Display */}
          <div className="bg-gradient-to-r from-orange-100 to-amber-100 rounded-2xl p-6 mb-6">
            <div className="text-6xl font-bold text-orange-600 mb-2">
              {score}
            </div>
            <p className="text-gray-600">dari {maxScore} poin maksimal</p>
            
            <div className="mt-4 bg-white/50 rounded-full h-4 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-orange-400 to-amber-400 transition-all duration-1000"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">{percentage}% pencapaian</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-cyan-50 rounded-xl p-4">
              <span className="text-3xl">⭐</span>
              <p className="font-bold text-2xl text-cyan-600">{stars}</p>
              <p className="text-sm text-gray-600">Bintang</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4">
              <span className="text-3xl">✅</span>
              <p className="font-bold text-2xl text-purple-600">
                {questions.filter((_, i) => i < currentQuestion + 1).length}
              </p>
              <p className="text-sm text-gray-600">Soal Dijawab</p>
            </div>
          </div>

          {/* Motivational Message */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 mb-6">
            <p className="text-gray-700">
              🤲 Hebat {playerName}! Terus belajar tentang sholat ya! Sholat adalah tiang agama. Semangat! 💪
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={startGame}
              className="btn-game bg-gradient-to-r from-orange-500 to-amber-500 text-xl hover:from-orange-600 hover:to-amber-600"
            >
              🔄 MAIN LAGI
            </button>
            <button
              onClick={() => setGameState('welcome')}
              className="btn-game bg-gradient-to-r from-gray-400 to-gray-500 text-lg hover:from-gray-500 hover:to-gray-600"
            >
              🏠 GANTI PEMAIN
            </button>
          </div>

          {/* Decorative Elements */}
          <div className="flex justify-center gap-3 mt-6">
            {['🌙', '⭐', '🕌', '⭐', '🌙'].map((emoji, i) => (
              <span key={i} className="text-2xl animate-sparkle" style={{ animationDelay: `${i * 0.2}s` }}>
                {emoji}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
