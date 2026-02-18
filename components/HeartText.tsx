
import React, { useEffect, useState } from 'react';

interface HeartTextProps {
  message: string;
}

const HeartText: React.FC<HeartTextProps> = ({ message }) => {
  const [isDrawn, setIsDrawn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsDrawn(true), 300);
    return () => clearTimeout(timer);
  }, []);

  /**
   * Tọa độ path cho hình trái tim KÉO DÀN:
   * - Đáy được kéo xuống tọa độ Y=920 để bao quanh và tạo khoảng cách với bình hoa.
   * - Phần đỉnh (lobe) giữ ở Y=100 để đảm bảo cao hơn tiêu đề.
   * - Đường cong được điều chỉnh để trái tim trông thanh thoát và nhọn hơn ở phía dưới.
   */
  const heartPathId = "heartPathStretched";
  // Path: Đáy (500, 920) -> Cánh trái (120, 400) -> Đỉnh trái (Y=100) -> Lõm giữa (500, 300) -> Đỉnh phải (Y=100) -> Cánh phải -> Về đáy.
  const heartPath = "M500,920 C500,920 120,680 120,400 C120,150 310,100 500,300 C690,100 880,150 880,400 C880,680 500,920 500,920 Z";

  const repeatedMessage = (message + "  💖  🌸  ").repeat(10);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-visible">
      {/* 
          - translate-y-[-35px] để đẩy toàn bộ khung trái tim lên sao cho các lobe cao hơn tiêu đề.
          - Phần đáy Y=920 sau khi scale sẽ nằm dưới đế bình hoa khoảng 10px.
      */}
      <div className="relative transform translate-y-[-35px] scale-[0.75] md:scale-[1.0] lg:scale-[1.15] transition-all duration-1000">
        <svg
          width="1000"
          height="1000"
          viewBox="0 0 1000 1000" 
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          <defs>
            <path id={heartPathId} d={heartPath} />
            <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="50%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Đường viền mờ ảo định hình */}
          <use 
            href={`#${heartPathId}`} 
            stroke="#fb7185" 
            strokeWidth="1" 
            opacity="0.08" 
          />

          {/* Dòng chữ chạy quanh trái tim đã kéo dãn */}
          <text 
            fill="url(#textGradient)" 
            className="text-[17px] md:text-[19px] font-bold dancing-font"
            filter="url(#glow)"
            style={{
              opacity: isDrawn ? 1 : 0,
              transition: 'opacity 3s ease-in',
            }}
          >
            <textPath 
              href={`#${heartPathId}`} 
              startOffset="0%"
            >
              {repeatedMessage}
              <animate 
                attributeName="startOffset" 
                from="0%" 
                to="-100%" 
                dur="48s" 
                repeatCount="indefinite" 
              />
            </textPath>
          </text>

          {/* Hiệu ứng hạt lấp lánh */}
          {isDrawn && (
            <g>
              <circle r="5" fill="#fff" filter="url(#glow)">
                <animateMotion dur="10s" repeatCount="indefinite" path={heartPath} />
              </circle>
              <circle r="3" fill="#ffd1dc" filter="url(#glow)">
                <animateMotion dur="15s" begin="-5s" repeatCount="indefinite" path={heartPath} />
              </circle>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};

export default HeartText;
