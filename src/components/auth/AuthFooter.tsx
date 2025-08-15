import { StyleSheet } from 'react-native';
import React from 'react';
import { AppText } from '@/core';
import { Variant } from '@/core/AppText';
import { colors, hp } from '@/theme';

interface AuthFooterProps {
  title: string;
  onPress: () => void;
  buttonName: string;
}

const AuthFooter: React.FC<AuthFooterProps> = ({ title, onPress, buttonName }) => {
  return (
    <AppText color={colors.black04} style={styles.signUpPrompt}>
      {title}{' '}
      <AppText
        onPress={onPress}
        variant={Variant.bodySemiBold}
        color={colors.darkGreen}
      >
        {buttonName}
      </AppText>
    </AppText>
  );
};

export default AuthFooter;

const styles = StyleSheet.create({
  signUpPrompt: {
    textAlign: 'center',
    marginVertical: hp(2),
  },
});
