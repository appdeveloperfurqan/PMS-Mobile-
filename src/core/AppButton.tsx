import React, { memo, ReactNode } from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  View,
  ViewStyle,
  TextStyle,
  GestureResponderEvent,
} from 'react-native';
import { colors, getFontSize, hp, wp } from '@/theme';
import AppText from './AppText';
import globalStyles from '@/styles/globalStyles';
import { fonts } from '@/assets/fonts';

interface AppButtonProps {
  text?: string;
  textStyle?: TextStyle | TextStyle[];
  style?: ViewStyle | ViewStyle[];
  onPress: (event: GestureResponderEvent) => void;
  isLoading?: boolean;
  disabled?: boolean;
  bgColor?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  secondary?: boolean;
}

const AppButton: React.FC<AppButtonProps> = ({
  text,
  textStyle,
  style,
  onPress,
  isLoading = false,
  disabled = false,
  bgColor = colors.primary,
  startIcon,
  endIcon,
  secondary = false,
}) => {
  const isSecondary = secondary;

  const buttonContent = isLoading ? (
    <ActivityIndicator
      size="small"
      color={isSecondary ? colors.primary : colors.black}
    />
  ) : (
    <View style={[globalStyles.flexRow, styles.iconRow]}>
      {startIcon}
      {text && (
        <AppText
          style={[
            styles.buttonLabel,
            { color: isSecondary ? colors.secondary : colors.white },
            textStyle,
          ]}
        >
          {text}
        </AppText>
      )}
      {endIcon}
    </View>
  );

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container,
        isSecondary
          ? {
              backgroundColor: colors.white,
              borderColor: colors.secondary,
              borderWidth: 1,
            }
          : {
              backgroundColor: bgColor ?? colors.primary,
            },
        style,
      ]}
      disabled={disabled || isLoading}
    >
      {buttonContent}
    </TouchableOpacity>
  );
};

export default memo(AppButton);

const styles = StyleSheet.create({
  container: {
    height: hp(6),
    borderRadius: hp(1),
    ...globalStyles.center,
    width: '92%',
  },
  buttonLabel: {
    fontFamily: fonts.semiBold,
    fontSize: getFontSize(15),
  },
  iconRow: {
    gap: wp(1.5),
    ...globalStyles.flexRow,
  },
});
