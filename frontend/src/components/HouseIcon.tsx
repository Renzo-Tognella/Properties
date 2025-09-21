import React from 'react';

interface HouseIconProps {
  size?: number;
  color?: string;
}

const HouseIcon: React.FC<HouseIconProps> = ({ size = 24, color = '#2d3748' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 2L2 12H5V22H19V12H22L12 2Z"
        fill={color}
        stroke={color}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M9 22V12H15V22"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="8"
        r="1"
        fill="#ffffff"
      />
    </svg>
  );
};

export default HouseIcon;