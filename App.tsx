
import React, { useState, useCallback, useEffect } from 'react';
import { AppStep } from './types';
import RoseInDome from './components/RoseInDome';
import HeartText from './components/HeartText';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.IDLE);
  const [showHeart, setShowHeart] = useState(false);

  const handleScreenClick = () => {
    if (step === AppStep.IDLE) {
      setStep(AppStep.SHOWING_ROSE);
    }
  };

  useEffect(() => {
    if (step === AppStep.SHOWING_ROSE) {
      const timer = setTimeout(() => {
        setStep(AppStep.DRAWING_HEART);
        setShowHeart(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const message = "Chúc bạn nữ đang xem luôn hạnh phúc, luôn giữ vững nét đẹp thanh xuân của chúng ta.";

  return (
    <div 
      className={`min-h-screen w-full transition-colors duration-1000 cursor-pointer flex flex-col items-center justify-center overflow-hidden py-4 px-4 ${
        step === AppStep.IDLE ? 'bg-pink-50' : 'bg-pink-100'
      }`}
      onClick={handleScreenClick}
    >
      {/* Bước 0: Màn hình chờ */}
      {step === AppStep.IDLE && (
        <div className="flex flex-col items-center justify-center h-screen animate-bounce">
          <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white text-3xl shadow-xl border-4 border-white">
             ❤
          </div>
          <p className="mt-6 text-rose-600 font-bold text-xl text-center px-4 drop-shadow-sm">
            Chạm vào màn hình để nhận quà 8-3 ✨
          </p>
        </div>
      )}

      {/* Nội dung chính */}
      {step !== AppStep.IDLE && (
        <div className="relative w-full max-w-5xl flex items-center justify-center min-h-screen">
          
          {/* Lớp trái tim chữ bao quanh - Đã điều chỉnh để mũi nhọn dưới cách bình hoa 10px */}
          {showHeart && (
            <HeartText message={message} />
          )}

          {/* Lớp nội dung trung tâm */}
          <div className="z-20 text-center flex flex-col items-center pointer-events-none transform translate-y-8">
            {/* Tiêu đề */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-rose-600 mb-6 drop-shadow-lg dancing-font animate-fade-in px-4">
              Chúc Mừng Quốc Tế Phụ Nữ 8-3
            </h1>

            {/* Bình hoa hồng */}
            <div className="animate-fade-in pointer-events-auto transform hover:scale-105 transition-transform" style={{ animationDelay: '0.4s' }}>
              <RoseInDome />
            </div>

            {/* Thông điệp mờ dần ở dưới cùng */}
            <div className="mt-6 opacity-0 animate-fade-in" style={{ animationDelay: '2.8s' }}>
              <p className="text-rose-400 italic text-sm tracking-widest font-medium">Gửi trọn yêu thương đến phái đẹp...</p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 2s ease-out forwards;
        }
        body {
          background-color: #fff1f2;
        }
      `}</style>
    </div>
  );
};

export default App;
