
// Đây là tệp Vanilla JavaScript (mặc dù đuôi .tsx để tương thích hệ thống)
// Không sử dụng React hay bất kỳ thư viện ngoài nào.

const root = document.getElementById('root');
let currentStep = 'IDLE';
const message = "Chúc bạn nữ đang xem luôn hạnh phúc, luôn giữ vững nét đẹp thanh xuân của chúng ta.";

function render() {
  if (!root) return;

  if (currentStep === 'IDLE') {
    root.className = "min-h-screen w-full bg-pink-50 cursor-pointer flex flex-col items-center justify-center";
    root.innerHTML = `
      <div class="flex flex-col items-center justify-center h-screen animate-bounce">
        <div class="w-20 h-20 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white text-3xl shadow-xl border-4 border-white">
           ❤
        </div>
        <p class="mt-6 text-rose-600 font-bold text-xl text-center px-4 drop-shadow-sm">
          Chạm vào màn hình để nhận quà 8-3 ✨
        </p>
      </div>
    `;
    
    root.onclick = () => {
      currentStep = 'SHOWING_ROSE';
      render();
      
      // Chuyển sang bước vẽ trái tim sau 800ms
      setTimeout(() => {
        const heartLayer = document.getElementById('heart-layer');
        if (heartLayer) heartLayer.style.opacity = '1';
      }, 800);
    };
  } else {
    root.className = "min-h-screen w-full bg-pink-100 cursor-pointer flex flex-col items-center justify-center overflow-hidden";
    root.onclick = null; // Hủy sự kiện click toàn màn hình

    root.innerHTML = `
      <div class="relative w-full max-w-5xl flex items-center justify-center min-h-screen">
        
        <!-- Heart Text Layer -->
        <div id="heart-layer" class="absolute inset-0 flex items-center justify-center pointer-events-none overflow-visible opacity-0 transition-opacity duration-1000">
          <div class="relative transform translate-y-[-35px] scale-[0.75] md:scale-[1.0] lg:scale-[1.15]">
            <svg width="1000" height="1000" viewBox="0 0 1000 1000" fill="none" class="overflow-visible">
              <defs>
                <path id="heartPath" d="M500,920 C500,920 120,680 120,400 C120,150 310,100 500,300 C690,100 880,150 880,400 C880,680 500,920 500,920 Z" />
                <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#f43f5e" />
                  <stop offset="50%" stop-color="#fb7185" />
                  <stop offset="100%" stop-color="#ec4899" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <text fill="url(#textGradient)" class="text-[19px] font-bold dancing-font" filter="url(#glow)">
                <textPath href="#heartPath" startOffset="0%">
                  ${(message + "  💖  🌸  ").repeat(10)}
                  <animate attributeName="startOffset" from="0%" to="-100%" dur="45s" repeatCount="indefinite" />
                </textPath>
              </text>
              <g>
                <circle r="5" fill="#fff" filter="url(#glow)">
                  <animateMotion dur="10s" repeatCount="indefinite" path="M500,920 C500,920 120,680 120,400 C120,150 310,100 500,300 C690,100 880,150 880,400 C880,680 500,920 500,920 Z" />
                </circle>
              </g>
            </svg>
          </div>
        </div>

        <!-- Main Content Layer -->
        <div class="z-20 text-center flex flex-col items-center pointer-events-none transform translate-y-8">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-rose-600 mb-6 drop-shadow-lg dancing-font animate-fade-up px-4">
            Chúc Mừng Quốc Tế Phụ Nữ 8-3
          </h1>

          <!-- Rose Container -->
          <div id="rose-dome" class="relative flex justify-center items-end h-80 w-64 mx-auto mt-8 cursor-pointer group pointer-events-auto transition-transform hover:scale-105">
            <div id="bloom-hint" class="absolute -top-12 left-1/2 -translate-x-1/2 bg-white/80 px-3 py-1 rounded-full text-rose-600 text-xs font-bold animate-bounce shadow-sm z-30">
              Chạm để hoa nở ✨
            </div>
            
            <div class="absolute inset-0 bg-white/10 backdrop-blur-[2px] border border-white/30 rounded-t-full shadow-2xl z-10 overflow-hidden pointer-events-none">
              <div class="absolute top-4 left-1/4 w-8 h-32 bg-white/10 rounded-full blur-md -rotate-12"></div>
            </div>

            <div id="rose-flower" class="relative z-0 flex flex-col items-center mb-6">
               <!-- Rose Head -->
               <div class="relative w-24 h-24 animate-float flex items-center justify-center">
                  <div class="petal-outer absolute w-22 h-20 bg-rose-500 rounded-[50%_50%_50%_50%/40%_40%_60%_60%] blur-[2px] opacity-0 scale-50 transition-all duration-1000"></div>
                  <div class="petal-1-left absolute w-20 h-18 bg-rose-600 rounded-[45%_55%_65%_35%/50%] shadow-lg scale-75 transition-all duration-1000"></div>
                  <div class="petal-1-right absolute w-20 h-18 bg-rose-600 rounded-[55%_45%_35%_65%/50%] shadow-lg scale-75 transition-all duration-1000"></div>
                  <div class="petal-2-left absolute w-16 h-14 bg-rose-500 rounded-[40%_60%_70%_30%/50%] shadow-md border-t border-rose-400/30 scale-50 transition-all duration-1000"></div>
                  <div class="petal-2-right absolute w-16 h-14 bg-rose-500 rounded-[60%_40%_30%_70%/50%] shadow-md border-t border-rose-400/30 scale-50 transition-all duration-1000"></div>
                  <div class="absolute w-12 h-10 bg-rose-700 rounded-full shadow-inner border-t-2 border-rose-400 z-10"></div>
                  <div class="absolute w-4 h-4 bg-rose-950 rounded-full z-20"></div>
               </div>
               <!-- Stem -->
               <div class="w-2 h-36 bg-gradient-to-b from-green-600 via-green-800 to-green-950 relative -mt-2">
                 <div class="absolute -left-8 top-10 w-8 h-4 bg-gradient-to-br from-green-500 to-green-900 rounded-tl-full rounded-br-full animate-sway-left"></div>
                 <div class="absolute -right-8 top-20 w-8 h-4 bg-gradient-to-bl from-green-400 to-green-800 rounded-tr-full rounded-bl-full animate-sway-right"></div>
               </div>
            </div>

            <div class="absolute bottom-0 w-64 h-8 bg-gradient-to-r from-amber-950 via-amber-800 to-amber-950 rounded-[50%/100%_100%_0_0] z-20 shadow-2xl"></div>
            
            <div class="sparkles absolute inset-0 z-15 pointer-events-none opacity-0 transition-opacity duration-1000">
               <div class="absolute top-16 left-12 w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
               <div class="absolute bottom-32 left-20 w-1 h-1 bg-white rounded-full animate-pulse delay-700"></div>
            </div>
          </div>

          <div class="mt-8 opacity-0 animate-fade-up" style="animation-delay: 2.5s">
            <p class="text-rose-400 italic text-sm tracking-widest font-medium">Gửi trọn yêu thương đến phái đẹp...</p>
          </div>
        </div>
      </div>
    `;

    // Gán sự kiện click cho hoa hồng
    const dome = document.getElementById('rose-dome');
    dome.onclick = (e) => {
      e.stopPropagation();
      dome.classList.add('rose-bloom');
      const hint = document.getElementById('bloom-hint');
      if (hint) hint.style.display = 'none';
    };
  }
}

// Khởi chạy ứng dụng
render();
