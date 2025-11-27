import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import IconProps from '../interfaces/IconProps';

const PlusIcon = ({ size, color }: IconProps) => {
  return (
    <Svg fill={color} viewBox="0 0 24 24" height={size} width={size}>
      <Path
        fill-rule="evenodd"
        d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
        clip-rule="evenodd"
      />
    </Svg>
  );
};

export default PlusIcon;
