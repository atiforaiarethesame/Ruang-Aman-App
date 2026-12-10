import React from 'react';
import { BullyingCategory } from '../types/ruangAman';

interface LogoMarkProps {
  className?: string;
  size?: number;
}

export const RuangAmanLogoMark: React.FC<LogoMarkProps> = ({
  className = '',
  size = 36,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Protective Shield with Crisp Gen-Z Outline */}
      <path
        d="M22 4L7 10.2V20.5C7 29.8 13.3 37.8 22 40.5C30.7 37.8 37 29.8 37 20.5V10.2L22 4Z"
        fill="#15966B"
        stroke="#20332D"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Highlight Half */}
      <path
        d="M22 5.4V39C29.8 36.5 35.6 29 35.6 20.5V11.1L22 5.4Z"
        fill="#0B6249"
        fillOpacity="0.32"
      />
      {/* Warm Heart + Caring Hands */}
      <path
        d="M22 28.4C22 28.4 14.4 23.5 14.4 17.8C14.4 15.3 16.3 13.5 18.7 13.5C20.2 13.5 21.4 14.2 22 15.3C22.6 14.2 23.8 13.5 25.3 13.5C27.7 13.5 29.6 15.3 29.6 17.8C29.6 23.5 22 28.4 22 28.4Z"
        fill="#FFFFFF"
        stroke="#20332D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M14 25.8C16 29 18.8 31.3 22 32.6C25.2 31.3 28 29 30 25.8"
        stroke="#F5C451"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const ProtectionIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <svg
      viewBox="0 0 380 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi Gen Z penuh warna tentang ruang aman dan pendampingan siswa"
    >
      {/* Pastel atmospheric backdrop */}
      <rect x="8" y="8" width="364" height="254" rx="28" fill="url(#genzBgGrad)" />
      <circle cx="315" cy="54" r="34" fill="#F5C451" fillOpacity="0.45" />
      <circle cx="62" cy="212" r="40" fill="#6D5DF6" fillOpacity="0.18" />

      {/* Back Stacked Card (Lavender-Indigo like Dribbble screen 3) */}
      <g transform="rotate(-7 190 140)">
        <rect
          x="74"
          y="46"
          width="216"
          height="148"
          rx="22"
          fill="#6D5DF6"
          stroke="#20332D"
          strokeWidth="2.5"
        />
        <circle cx="106" cy="76" r="10" fill="#F5C451" stroke="#20332D" strokeWidth="2" />
        <rect x="126" y="70" width="88" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.85" />
      </g>

      {/* Middle Stacked Card (Sunny Butter Yellow) */}
      <g transform="rotate(5 190 140)">
        <rect
          x="84"
          y="58"
          width="216"
          height="148"
          rx="22"
          fill="#F5C451"
          stroke="#20332D"
          strokeWidth="2.5"
        />
        <rect x="234" y="76" width="44" height="12" rx="6" fill="#20332D" fillOpacity="0.16" />
      </g>

      {/* Front Hero Card (Crisp White + Mint Glow) */}
      <rect
        x="76"
        y="68"
        width="228"
        height="156"
        rx="24"
        fill="#FFFFFF"
        stroke="#20332D"
        strokeWidth="2.5"
      />
      <rect x="90" y="82" width="200" height="62" rx="16" fill="#E9F7F0" />

      {/* Shield + Heart Sticker inside Card */}
      <path
        d="M124 93L106 100.5V112.5C106 123.6 113.6 133.2 124 136.5C134.4 133.2 142 123.6 142 112.5V100.5L124 93Z"
        fill="#15966B"
        stroke="#20332D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M124 121.5C124 121.5 117.5 117.3 117.5 112.3C117.5 110.2 119.2 108.6 121.2 108.6C122.4 108.6 123.5 109.2 124 110.1C124.5 109.2 125.6 108.6 126.8 108.6C128.8 108.6 130.5 110.2 130.5 112.3C130.5 117.3 124 121.5 124 121.5Z"
        fill="#EF5B5B"
      />

      {/* Calm Status Lines inside Card */}
      <rect x="154" y="98" width="96" height="10" rx="5" fill="#0B6249" />
      <rect x="154" y="116" width="118" height="8" rx="4" fill="#15966B" fillOpacity="0.45" />

      {/* Progress Pills inside Card (Inspired by Dribbble screen 2) */}
      <rect x="92" y="158" width="196" height="14" rx="7" fill="#F5F7F6" stroke="#20332D" strokeWidth="1.5" />
      <rect x="94" y="160" width="136" height="10" rx="5" fill="#15966B" />

      <rect x="92" y="182" width="110" height="24" rx="10" fill="#FEF2F2" stroke="#EF5B5B" strokeWidth="1.5" />
      <circle cx="107" cy="194" r="5" fill="#EF5B5B" />
      <rect x="118" y="191" width="68" height="6" rx="3" fill="#B91C1C" fillOpacity="0.7" />

      <rect x="210" y="182" width="78" height="24" rx="10" fill="#E9F7F0" stroke="#15966B" strokeWidth="1.5" />
      <rect x="224" y="191" width="50" height="6" rx="3" fill="#0B6249" />

      {/* Floating Crisp Sticker Accents (Stars & Chat Bubble) */}
      <path
        d="M52 72L56 82L66 86L56 90L52 100L48 90L38 86L48 82L52 72Z"
        fill="#F5C451"
        stroke="#20332D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M326 178L329.5 186.5L338 190L329.5 193.5L326 202L322.5 193.5L314 190L322.5 186.5L326 178Z"
        fill="#EF5B5B"
        stroke="#20332D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <g transform="translate(284, 34)">
        <rect
          x="0"
          y="0"
          width="60"
          height="38"
          rx="14"
          fill="#FFFFFF"
          stroke="#20332D"
          strokeWidth="2.2"
        />
        <circle cx="18" cy="19" r="3.5" fill="#15966B" />
        <circle cx="30" cy="19" r="3.5" fill="#6D5DF6" />
        <circle cx="42" cy="19" r="3.5" fill="#EF5B5B" />
      </g>

      <defs>
        <linearGradient id="genzBgGrad" x1="8" y1="8" x2="372" y2="262" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9F7F0" />
          <stop offset="0.52" stopColor="#EFEAFE" />
          <stop offset="1" stopColor="#FEF9E7" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const CategoryStickerIcon: React.FC<{ category: BullyingCategory }> = ({
  category,
}) => {
  switch (category) {
    case 'Bullying verbal':
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#FFE4E6] text-[#B91C1C]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 6C4 4.9 4.9 4 6 4H18C19.1 4 20 4.9 20 6V14C20 15.1 19.1 16 18 16H9L5 20V16H6C4.9 16 4 15.1 4 14V6Z"
              fill="#EF5B5B"
              stroke="#20332D"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M9 9.5H15M9 12.5H12.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'Bullying fisik':
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#FEF3C7] text-[#92400E]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 3L4.5 6.5V12C4.5 16.9 7.7 21.1 12 22.5C16.3 21.1 19.5 16.9 19.5 12V6.5L12 3Z"
              fill="#F5C451"
              stroke="#20332D"
              strokeWidth="1.8"
            />
            <path d="M12 8.5V12.5M12 15.5H12.01" stroke="#20332D" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'Bullying sosial':
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#EDE9FE] text-[#4C1D95]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="9" cy="8.5" r="3" fill="#6D5DF6" stroke="#20332D" strokeWidth="1.7" />
            <circle cx="16.5" cy="9.5" r="2.5" fill="#FFFFFF" stroke="#20332D" strokeWidth="1.7" />
            <path
              d="M4 18.5C4 15.8 6.2 13.8 9 13.8C11.8 13.8 14 15.8 14 18.5"
              fill="#6D5DF6"
              stroke="#20332D"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M15 14.5C17.2 14.5 19.5 16 19.5 18.5"
              stroke="#20332D"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
    case 'Cyberbullying':
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#E0F2FE] text-[#0369A1]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="6.5" y="3" width="11" height="18" rx="3" fill="#38BDF8" stroke="#20332D" strokeWidth="1.8" />
            <path d="M10 17.5H14" stroke="#20332D" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="12" cy="9.5" r="2.2" fill="#FFFFFF" stroke="#20332D" strokeWidth="1.5" />
          </svg>
        </div>
      );
    default:
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#20332D] bg-[#E9F7F0] text-[#0B6249]">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 4L14.3 9.2L20 9.8L15.7 13.6L17 19.2L12 16.2L7 19.2L8.3 13.6L4 9.8L9.7 9.2L12 4Z"
              fill="#15966B"
              stroke="#20332D"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
  }
};
