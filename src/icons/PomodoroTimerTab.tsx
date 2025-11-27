import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import IconProps from '../interfaces/IconProps';

const PomodoroTimerTab = ({ size, color }: IconProps) => {
  return (
    <Svg
      fill="none"
      viewBox="0 0 24 24"
      stroke-width="1.5"
      stroke={color}
      height={size}
      width={size}
    >
      <Path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      />
    </Svg>
  );
};

export default PomodoroTimerTab;
