import React, { memo, useRef, useState } from 'react';
import {
  TextInput,
  View,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  TextInputProps,
  ViewStyle,
  TextStyle,
  GestureResponderEvent,
} from 'react-native';
import AppText, { Variant } from './AppText';
import { colors, getFontSize, hp, wp } from '@/theme';
import globalStyles from '@/styles/globalStyles';

interface AppInputFieldProps extends TextInputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: TextInputProps['keyboardType'];
  error?: string;
  style?: ViewStyle | ViewStyle[];
  labelStyle?: TextStyle | TextStyle[];
  inputStyle?: TextStyle | TextStyle[];
  wrapperStyle?: ViewStyle | ViewStyle[];
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  onEndIconPress?: (event: GestureResponderEvent) => void;
  timeInput?: boolean;
  onPressTimeInput?: () => void;
  multiline?: boolean;
  handlePressField?: () => void;
}

const AppInputField: React.FC<AppInputFieldProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  error,
  style,
  labelStyle,
  inputStyle,
  wrapperStyle,
  startIcon,
  endIcon,
  onEndIconPress,
  timeInput = false,
  onPressTimeInput,
  multiline = false,
  handlePressField,
  ...props
}) => {
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);

  const handlePress = () => {
    if (handlePressField) {
      handlePressField();
    } else {
      if (timeInput) onPressTimeInput?.();
      else inputRef.current?.focus();
    }
  };

const renderInputContent = () => {
  if (timeInput) {
    return (
      <AppText
        numberOfLines={1}
        style={[
          styles.input,
          inputStyle,
          startIcon ? { paddingLeft: wp(1.5) } : undefined,
          endIcon ? { paddingRight: 10 } : undefined,
        ]}
      >
        {value || placeholder}
      </AppText>
    );
  }

  return (
    <TextInput
      ref={inputRef}
      style={[
        globalStyles.input,
        inputStyle,
        startIcon ? { paddingLeft: wp(1.5) } : undefined,
        endIcon ? { paddingRight: 10 } : undefined,
      ]}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      placeholderTextColor={colors.black_3}
      multiline={multiline}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      textAlignVertical={multiline ? 'top' : 'center'}
      {...props}
    />
  );
};

  return (
    <View style={[globalStyles.fieldsMarginBottom, style]}>
      {label && (
        <AppText
          variant={Variant.bodyMedium}
          style={[globalStyles.label, labelStyle]}
        >
          {label}
        </AppText>
      )}

      <Pressable
        onPress={handlePress}
        style={[
          multiline
            ? { ...globalStyles.multilineWrapper }
            : { height: hp(6.2), ...globalStyles.inputWrapper },
          {
            borderColor: isFocused ? colors.primary : colors.borderGray2,
            borderWidth: 1,
            // shadowColor: isFocused ? colors.primary : 'transparent',
            // shadowOpacity: isFocused ? 0.4 : 0,
            // shadowRadius: isFocused ? 5 : 0,
            // shadowOffset: { width: 0, height: 0 },
            // elevation: isFocused ? 5 : 0,
          },
          wrapperStyle,
        ]}
      >
        {startIcon}
        {renderInputContent()}
        {endIcon && (
          <TouchableOpacity
            onPress={onEndIconPress}
            hitSlop={globalStyles.hitSlop}
          >
            {endIcon}
          </TouchableOpacity>
        )}
      </Pressable>

      {error && <AppText style={styles.errorText}>{error}</AppText>}
    </View>
  );
};

export default memo(AppInputField);

const styles = StyleSheet.create({
  errorText: {
    color: colors.red,
    fontSize: getFontSize(12),
    marginTop: hp(0.6),
    marginLeft: wp(0.5),
  },
  input: {
    // Added for timeInput styling
  },
});
