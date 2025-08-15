import {colors} from '@/theme';
import React, {memo} from 'react';

const SvgElement = props => {
  const {name, color = colors.white} = props;
  const Tag = name;
  return <Tag  color={color} {...props} />;
};

export default memo(SvgElement);
