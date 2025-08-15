import { View } from 'react-native';
import React, { memo } from 'react';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import AppText, { Variant } from '@/core/AppText';
import globalStyles from '@/styles/globalStyles';
import { colors, wp } from '@/theme';
import { Pressable } from '@/core';

interface TermsCheckProps {
  check: boolean;
  onCheck: () => void;
  onError?: string;
}

const TermsCheck: React.FC<TermsCheckProps> = ({ check, onCheck, onError }) => {
  return (
    <>
      <View style={{ ...globalStyles.flexRow, gap: wp(1.4) }}>
        <Pressable onPress={onCheck}>
          <VectorIcons
            name={iconLibName.MaterialCommunityIcons}
            iconName={check ? 'checkbox-marked' : 'checkbox-blank-outline'}
            size={wp(6)}
            color={check ? colors.darkGreen : colors.black01}
          />
        </Pressable>

        <AppText>Remember Me</AppText>
      </View>

      {onError && (
        <AppText
          variant={Variant.caption}
          color={colors.red}
          style={{ marginLeft: wp(1.5) }}
        >
          {onError}
        </AppText>
      )}
    </>
  );
};

export default memo(TermsCheck);
