import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import IconProps from '../interfaces/IconProps';

const CloseIcon = ({ size, color }: IconProps) => {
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
        d="M6 18 18 6M6 6l12 12"
      />
    </Svg>
  );
};

export default CloseIcon;
