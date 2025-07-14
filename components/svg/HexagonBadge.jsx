import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

export const HexagonBadge = ({ size = 40, color = '#7B4AE2', isActive = true }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Path
        d="M20 0L35.3205 8.75V26.25L20 35L4.67949 26.25V8.75L20 0Z"
        fill={isActive ? color : '#E0E0E0'}
        opacity={isActive ? 1 : 0.5}
      />
      {isActive && (
        <Circle
          cx="20"
          cy="20"
          r="8"
          fill="white"
          opacity={0.9}
        />
      )}
    </Svg>
  );
};
