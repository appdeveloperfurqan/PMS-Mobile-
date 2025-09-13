import React, { useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import globalStyles from '@/styles/globalStyles';
import AppText, { Variant } from './AppText';
import { colors, hp, wp } from '@/theme';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import RbSheetComponet from './RbSheetComponet';
import AppButton from './AppButton';
import { truncateText } from '@/utilities/helperFunctions';

export interface DropDownItem {
  id: string | number;
  _id?: string | number;
  name: string;
}

interface DropDownFieldProps {
  data?: DropDownItem[];
  value?: DropDownItem | DropDownItem[] | null;
  onChange: (item: DropDownItem | DropDownItem[]) => void;
  error?: string;
  style?: ViewStyle | ViewStyle[];
  placeholder?: string;
  label?: string;
  height?: number;
  wrapperStyle?: ViewStyle | ViewStyle[];
  multiple?: boolean;
  textLength?: number;
}

const DropDownField: React.FC<DropDownFieldProps> = ({
  data = [],
  value,
  onChange,
  error,
  style,
  placeholder = 'Select',
  label,
  height,
  wrapperStyle,
  multiple = false,
  textLength = 40
}) => {
  const bottomSheetRef = useRef<any>(null);
  const [focused, setFocused] = useState(false);

  // Normalize value into array
  const selectedValues: DropDownItem[] = multiple
    ? Array.isArray(value) ? value : []
    : value ? [value as DropDownItem] : [];

  const openSheet = () => {
    setFocused(true);
    bottomSheetRef.current?.open();
  };

  const closeSheet = () => setFocused(false);

  const handleSelectItem = (item: DropDownItem) => {
    if (multiple) {
      const alreadySelected = selectedValues.some(v => v._id === item._id);
      const updatedValues = alreadySelected
        ? selectedValues.filter(v => v._id !== item._id)
        : [...selectedValues, item];
      onChange(updatedValues);
    } else {
      onChange(item);
      bottomSheetRef.current?.close();
      setFocused(false);
    }
  };

  const renderSelectedText = () => {
    if (!selectedValues.length) return placeholder;
    return multiple
      ? selectedValues.map(v => v.name).join(', ')
      : selectedValues[0].name;
  };

  return (
    <View style={[globalStyles.fieldsMarginBottom, wrapperStyle]}>
      {label && (
        <AppText variant={Variant.bodyMedium} style={globalStyles.label}>
          {label}
        </AppText>
      )}

      {/* Input Field */}
      <TouchableOpacity onPress={openSheet} activeOpacity={0.9}>
        <View
          style={[
            globalStyles.inputWrapper,
            styles.inputWrapper,
            { borderColor: focused ? colors.primary : colors.borderGray },
            style,
          ]}
        >
          <AppText
            style={[
              globalStyles.input,
              { color: selectedValues.length ? colors.black : colors.black_3 },
            ]}
          >
            {truncateText(renderSelectedText(), textLength)}
          </AppText>

          <VectorIcons
            iconName="chevron-down"
            name={iconLibName.Ionicons}
            size={wp(5)}
            color={colors.black}
          />
        </View>
      </TouchableOpacity>

      {error && <AppText style={globalStyles.error}>{error}</AppText>}

      {/* Bottom Sheet */}
      <RbSheetComponet
        ref={bottomSheetRef}
        height={height ?? hp(40)}
        bgColor={colors.white}
        onClose={closeSheet}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <AppText variant={Variant.subTitle} style={styles.sheetTitle}>
            Select
          </AppText>

          {data.map((item, index) => {
            const isSelected = selectedValues.some(v => v._id === item._id);
            return (
              <TouchableOpacity
                key={item._id ?? item.id ?? index}
                style={[
                  styles.option,
                  {
                    backgroundColor: isSelected ? colors.lightBlue : colors.white,
                    borderBottomWidth: index === data.length - 1 ? 0 : 1,
                  },
                ]}
                onPress={() => handleSelectItem(item)}
              >
                <AppText variant={Variant.body}>{item.name}</AppText>
                {isSelected && (
                  <VectorIcons
                    iconName={multiple ? 'check-square' : 'check'}
                    name={iconLibName.Feather}
                    size={wp(5)}
                    color={colors.primary}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        {multiple &&
          <AppButton
            onPress={() => bottomSheetRef.current?.close()}
            style={styles.doneButton}
            text="Done"
          />}
      </RbSheetComponet>
    </View>
  );
};

export default DropDownField;

const styles = StyleSheet.create({
  inputWrapper: {
    borderWidth: 1,
    // shadowOpacity: 0.2,
    // shadowRadius: 5,
    // shadowOffset: { width: 0, height: 0 },
    // elevation: 3,
    backgroundColor: colors.grayBg,
    height: hp(6.2),
  },
  scrollContainer: {
    paddingBottom: hp(2),
    marginBottom: hp(2),
    paddingHorizontal: wp(2),
  },
  sheetTitle: {
    marginLeft: wp(4),
    marginBottom: hp(1),
  },
  option: {
    ...globalStyles.rowJustify,
    padding: hp(1.5),
    paddingHorizontal: hp(2),
    borderBottomColor: colors.borderGray,
  },
  doneButton: {
    position: 'absolute',
    bottom: hp(4),
    alignSelf: 'center',
    width: wp(90),
    height: hp(5.5),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: hp(0.8),
  },
});
