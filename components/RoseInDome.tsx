
import React, { useState } from 'react';

const RoseInDome: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);

  const handleBloom = (e: React.MouseEvent) => {
    e.stopPropagation(); // Ngăn sự kiện click lan ra ngoài App
    setIsOpened(true);
  };

  return (
    <div 
      className="relative flex justify-center items-end h-80 w-64 mx-auto mt-8 cursor-pointer group"
      onClick={handleBloom}
    >
      {/* Thông báo hướng dẫn nếu chưa mở */}
      {!isOpened && (
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white/80 px-3 py-1 rounded-full text-rose-600 text-xs font-bold animate-bounce shadow-sm z-30">
          Chạm để hoa nở ✨
        </div>
      )}

      {/* Lồng kính (Glass Dome) */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px] border border-white/30 rounded-t-full shadow-2xl z-10 overflow-hidden pointer-events-none transition-transform duration-500 group-hover:scale-[1.02]">
        {/* Ánh sáng phản chiếu trên lồng kính */}
        <div className="absolute top-4 left-1/4 w-8 h-32 bg-white/10 rounded-full blur-md -rotate-12"></div>
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-white/40 rounded-full blur-sm"></div>
      </div>
      
      {/* Hoa Hồng */}
      <div className="relative z-0 flex flex-col items-center mb-6">
        {/* Rose Head */}
        <div 
          className={`relative w-24 h-24 animate-float flex items-center justify-center transition-all duration-1000 ${
            isOpened ? 'scale-100' : 'scale-50'
          }`}
        >
          
          {/* Lớp cánh hoa ngoài cùng - Nở rộng nhất */}
          <div 
            className={`absolute w-22 h-20 bg-rose-500 rounded-[50%_50%_50%_50%/40%_40%_60%_60%] blur-[2px] transition-all duration-1000 delay-100 ${
              isOpened ? 'opacity-40 scale-110' : 'opacity-0 scale-50'
            }`}
          ></div>
          
          {/* Cánh hoa tầng 1 (Ngoài) */}
          <div 
            className={`absolute w-20 h-18 bg-rose-600 rounded-[45%_55%_65%_35%/50%] shadow-lg transition-all duration-1000 ${
              isOpened ? 'rotate-45 scale-100' : 'rotate-0 scale-75'
            }`}
          ></div>
          <div 
            className={`absolute w-20 h-18 bg-rose-600 rounded-[55%_45%_35%_65%/50%] shadow-lg transition-all duration-1000 ${
              isOpened ? '-rotate-45 scale-100' : 'rotate-0 scale-75'
            }`}
          ></div>
          
          {/* Cánh hoa tầng 2 */}
          <div 
            className={`absolute w-16 h-14 bg-rose-500 rounded-[40%_60%_70%_30%/50%] shadow-md border-t border-rose-400/30 transition-all duration-1000 delay-200 ${
              isOpened ? 'rotate-12 scale-100' : 'rotate-0 scale-50'
            }`}
          ></div>
          <div 
            className={`absolute w-16 h-14 bg-rose-500 rounded-[60%_40%_30%_70%/50%] shadow-md border-t border-rose-400/30 transition-all duration-1000 delay-200 ${
              isOpened ? '-rotate-12 scale-100' : 'rotate-0 scale-50'
            }`}
          ></div>
          
          {/* Cánh hoa tầng 3 (Trung tâm) */}
          <div className="absolute w-12 h-10 bg-rose-700 rounded-full shadow-inner border-t-2 border-rose-400 z-10"></div>
          <div className="absolute w-10 h-8 bg-rose-800 rounded-full rotate-90 border-l border-rose-500/50 z-10"></div>
          
          {/* Lõi hoa - Nhụy */}
          <div className="absolute w-4 h-4 bg-rose-950 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] z-20">
            <div className="absolute inset-1 bg-rose-900 rounded-full opacity-60"></div>
          </div>

          {/* Hiệu ứng hào quang rực rỡ khi nở */}
          {isOpened && (
            <div className="absolute inset-0 bg-rose-400 rounded-full mix-blend-screen animate-pulse-slow opacity-25"></div>
          )}
        </div>

        {/* Thân cây (Stem) */}
        <div className="w-2 h-36 bg-gradient-to-b from-green-600 via-green-800 to-green-950 relative -mt-2">
          {/* Lá bên trái */}
          <div className="absolute -left-8 top-10 w-8 h-4 bg-gradient-to-br from-green-500 to-green-900 rounded-tl-full rounded-br-full origin-right animate-sway-left shadow-sm">
             <div className="w-full h-[1px] bg-white/10 mt-2"></div>
          </div>
          
          {/* Lá bên phải */}
          <div className="absolute -right-8 top-20 w-8 h-4 bg-gradient-to-bl from-green-400 to-green-800 rounded-tr-full rounded-bl-full origin-left animate-sway-right shadow-sm">
             <div className="w-full h-[1px] bg-white/10 mt-2"></div>
          </div>

          {/* Gai hồng */}
          <div className="absolute left-2 top-14 w-1.5 h-1.5 bg-green-950 clip-path-triangle rotate-45"></div>
          <div className="absolute -left-1.5 top-26 w-1.5 h-1.5 bg-green-950 clip-path-triangle -rotate-45"></div>
        </div>
      </div>

      {/* Đế lồng kính (Base) */}
      <div className="absolute bottom-0 w-64 h-8 bg-gradient-to-r from-amber-950 via-amber-800 to-amber-950 rounded-[50%/100%_100%_0_0] z-20 shadow-2xl border-t border-amber-600/30"></div>
      
      {/* Những hạt bụi tiên (Magic Sparkles) */}
      <div className={`absolute inset-0 z-15 pointer-events-none transition-opacity duration-1000 ${isOpened ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute top-16 left-12 w-1.5 h-1.5 bg-white rounded-full animate-ping-slow"></div>
        <div className="absolute top-36 right-16 w-1 h-1 bg-rose-200 rounded-full animate-pulse-fast"></div>
        <div className="absolute bottom-32 left-20 w-1 h-1 bg-white rounded-full animate-ping-slow delay-700"></div>
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-yellow-100 rounded-full animate-pulse opacity-40"></div>
      </div>

      <style>{`
        @keyframes sway-left {
          0%, 100% { transform: rotate(-40deg) scale(1); }
          50% { transform: rotate(-25deg) scale(1.05); }
        }
        @keyframes sway-right {
          0%, 100% { transform: rotate(40deg) scale(1); }
          50% { transform: rotate(25deg) scale(1.05); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(1deg); }
        }
        .animate-sway-left {
          animation: sway-left 4s ease-in-out infinite;
        }
        .animate-sway-right {
          animation: sway-right 4.5s ease-in-out infinite;
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animate-ping-slow {
          animation: ping 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animate-pulse-fast {
          animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .clip-path-triangle {
          clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
        }
      `}</style>
    </div>
  );
};

export default RoseInDome;
