import React, { useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
  TextStyle,
} from 'react-native';
import globalStyles from '@/styles/globalStyles';
import AppText, { Variant } from './AppText';
import { colors, hp, wp } from '@/theme';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import RbSheetComponet from './RbSheetComponet';


// Shape of dropdown items
export interface DropDownItem {
  id: string | number;
  _id?: string | number;
  name: string;
}

// Props interface
interface DropDownFieldProps {
  data?: DropDownItem[];
  value?: DropDownItem | null;
  onChange: (item: DropDownItem) => void;
  error?: string;
  style?: ViewStyle | ViewStyle[];
  placeholder?: string;
  label?: string;
  height?: number;
  wrapperStyle?: ViewStyle | ViewStyle[];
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
}) => {
  const bottomSheetRef = useRef<any>(null);
  const [focused, setFocused] = useState(false);

  const handleDropDownPress = () => {
    setFocused(true);
    bottomSheetRef.current?.open();
  };

  const handleSelectedItem = (item: DropDownItem) => {
    onChange(item);
    bottomSheetRef.current?.close();
    setFocused(false);
  };

  const handleCloseSheet = () => {
    setFocused(false);
  };

  return (
    <View style={[globalStyles.fieldsMarginBottom, wrapperStyle]}>
      {label && (
        <AppText variant={Variant.bodyMedium} style={globalStyles.label}>
          {label}
        </AppText>
      )}

      <TouchableOpacity onPress={handleDropDownPress} activeOpacity={0.9}>
        <View
          style={[
            globalStyles.inputWrapper,
            {
              borderWidth: 1,
              borderColor: focused ? colors.primary : colors.borderGray,
              shadowColor: focused ? colors.primary : 'transparent',
              shadowOpacity: focused ? 0.2 : 0,
              shadowRadius: focused ? 5 : 0,
              shadowOffset: { width: 0, height: 0 },
              elevation: focused ? 3 : 0,
              backgroundColor: colors.transparent,
              height: hp(6.2),
            },
            style,
          ]}
        >
          <AppText
            style={[
              globalStyles.input,
              { color: value ? colors.black : colors.black_3 },
            ]}
          >
            {value ? value.name : placeholder}
          </AppText>

          <VectorIcons
            iconName="chevron-down"
            name={iconLibName.Ionicons}
            size={wp(5)}
            color={colors.black}
          />
        </View>
      </TouchableOpacity>

      {error ? <AppText style={globalStyles.error}>{error}</AppText> : null}

      <RbSheetComponet
        ref={bottomSheetRef}
        height={height ?? hp(40)}
        bgColor={colors.white}
        onClose={handleCloseSheet}
      >
        <ScrollView
          contentContainerStyle={{
            paddingBottom: hp(2),
            marginBottom: hp(2),
            paddingHorizontal: wp(2),
          }}
          showsVerticalScrollIndicator={false}
        >
          <AppText variant={Variant.subTitle} style={{ marginLeft: wp(4) }}>
            Select
          </AppText>

          {data.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={{
                ...globalStyles.rowJustify,
                padding: hp(1.5),
                paddingHorizontal: hp(2),
                backgroundColor:
                  value?._id === item._id ? colors.lightBlue : colors.white,
                borderBottomWidth: index === data.length - 1 ? 0 : 1,
                borderBottomColor: colors.borderGray,
              }}
              onPress={() => handleSelectedItem(item)}
            >
              <AppText variant={Variant.body}>{item.name}</AppText>
              {value?._id === item._id && (
                <VectorIcons
                  iconName="check"
                  name={iconLibName.Feather}
                  size={wp(5)}
                  color={colors.primary}
                />
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </RbSheetComponet>
    </View>
  );
};

export default DropDownField;

const styles = StyleSheet.create({});
