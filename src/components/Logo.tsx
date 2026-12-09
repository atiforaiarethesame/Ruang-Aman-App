import React from 'react';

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
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Protective Shield */}
      <path
        d="M20 3.5L6.5 9.2V18.8C6.5 27.4 12.25 34.7 20 37.2C27.75 34.7 33.5 27.4 33.5 18.8V9.2L20 3.5Z"
        fill="#15966B"
      />
      {/* Inner Subtle Shield Depth */}
      <path
        d="M20 3.5V37.2C27.75 34.7 33.5 27.4 33.5 18.8V9.2L20 3.5Z"
        fill="#0B6249"
        fillOpacity="0.35"
      />
      {/* Heart + Supportive Hand Silhouette */}
      <path
        d="M20 26.8C20 26.8 13.2 22.4 13.2 17.1C13.2 14.9 14.9 13.2 17.05 13.2C18.35 13.2 19.45 13.85 20 14.85C20.55 13.85 21.65 13.2 22.95 13.2C25.1 13.2 26.8 14.9 26.8 17.1C26.8 22.4 20 26.8 20 26.8Z"
        fill="#FFFFFF"
      />
      {/* Caring cradle arc beneath heart */}
      <path
        d="M12.5 24.2C14.3 27.2 16.95 29.35 20 30.55C23.05 29.35 25.7 27.2 27.5 24.2"
        stroke="#E9F7F0"
        strokeWidth="2"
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
      viewBox="0 0 360 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi pendampingan dan ruang aman bagi siswa"
    >
      {/* Soft architectural backdrop */}
      <rect x="16" y="16" width="328" height="208" rx="20" fill="#E9F7F0" />
      <circle cx="290" cy="66" r="42" fill="#15966B" fillOpacity="0.1" />
      <circle cx="72" cy="186" r="34" fill="#F5C451" fillOpacity="0.22" />

      {/* Central Shield Structure */}
      <path
        d="M180 42L122 66V116C122 154 146.5 186.5 180 198C213.5 186.5 238 154 238 116V66L180 42Z"
        fill="#FFFFFF"
        stroke="#15966B"
        strokeWidth="2.5"
      />
      <path
        d="M180 54L134 73.5V115.5C134 146.8 153.5 173.4 180 183.4C206.5 173.4 226 146.8 226 115.5V73.5L180 54Z"
        fill="#E9F7F0"
      />

      {/* Two Minimalist Figures (Student + Independent Officer) */}
      {/* Officer Figure (Left, taller, emerald) */}
      <circle cx="163" cy="103" r="11" fill="#0B6249" />
      <path
        d="M145 144C145 131.8 153.1 122 163 122C172.9 122 181 131.8 181 144V152H145V144Z"
        fill="#0B6249"
      />

      {/* Student Figure (Right, protected, warm emerald/mint) */}
      <circle cx="197" cy="110" r="10" fill="#15966B" />
      <path
        d="M181 145C181 134.5 188.2 126 197 126C205.8 126 213 134.5 213 145V152H181V145Z"
        fill="#15966B"
      />

      {/* Heart emblem floating calmly above */}
      <path
        d="M180 94C180 94 173.5 89.6 173.5 84.8C173.5 82.8 175.1 81.2 177.1 81.2C178.3 81.2 179.4 81.8 180 82.8C180.6 81.8 181.7 81.2 182.9 81.2C184.9 81.2 186.5 82.8 186.5 84.8C186.5 89.6 180 94 180 94Z"
        fill="#EF5B5B"
      />

      {/* Subtle Communication Card Left */}
      <rect
        x="42"
        y="74"
        width="64"
        height="44"
        rx="12"
        fill="#FFFFFF"
        stroke="#20332D"
        strokeOpacity="0.1"
      />
      <rect x="52" y="87" width="32" height="5" rx="2.5" fill="#15966B" />
      <rect x="52" y="98" width="44" height="5" rx="2.5" fill="#20332D" fillOpacity="0.16" />

      {/* Subtle Progress Card Right */}
      <rect
        x="254"
        y="126"
        width="64"
        height="48"
        rx="12"
        fill="#FFFFFF"
        stroke="#20332D"
        strokeOpacity="0.1"
      />
      <circle cx="270" cy="144" r="6" fill="#F5C451" />
      <rect x="282" y="141" width="24" height="5" rx="2.5" fill="#20332D" fillOpacity="0.22" />
      <rect x="264" y="158" width="42" height="5" rx="2.5" fill="#15966B" fillOpacity="0.45" />
    </svg>
  );
};
