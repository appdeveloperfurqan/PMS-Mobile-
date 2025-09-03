import React, { ReactElement } from "react";
import {
  Controller,
  Control,
  FieldValues,
  RegisterOptions,
  ControllerRenderProps,
  ControllerFieldState,
  UseFormStateReturn,
  useFieldArray,
} from "react-hook-form";
import { View } from "react-native";

import AppInputField from "./AppInputField";
import DropDownField from "./DropDownField";
import DatePickerField from "./DatePickerField";
import PhoneInput from "./PhoneInput";
import UploadImage from "@/components/UploadImage";
import AppButton from "./AppButton";
import AppText, { Variant } from "./AppText";
import Pressable from "./Pressable";

import { DelIcon } from "@/assets/svg";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { hp, wp, colors } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import ToggleSwitch from "toggle-switch-react-native";

type FieldType =
  | "textInput"
  | "profileImage"
  | "dropdown"
  | "datePicker"
  | "phone"
  | "uploadImage"
  | "toggle"
  | "fieldArray"; // NEW

interface FormFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: keyof T | string;
  rules?: RegisterOptions;
  type?: FieldType;
  label?: string;
  placeholder?: string;
  [key: string]: any;
  dropDownData?: any[];
}

const FormField = <T extends FieldValues>({
  control,
  name,
  rules,
  type = "textInput",
  label,
  placeholder,
  dropDownData,
  ...restProps
}: FormFieldProps<T>): ReactElement => {
  if (type === "fieldArray") {
    // Hook into field array
    const { fields, append, remove } = useFieldArray({
      control,
      name: name as any,
    });

    return (
      <View style={{ marginTop: hp(2) }}>
        {label && (
          <AppText
            variant="bodyMedium"
            style={[globalStyles.label, { marginBottom: hp(1) }]}
          >
            {label}
          </AppText>
        )}

        {fields.map((field, index) => (
          <View
            key={field.id}
            style={[
              globalStyles.flexRowGap,
              { marginTop: hp(1), alignItems: "flex-start" },
            ]}
          >
            <Controller
              control={control}
              name={`${name}.${index}.name` as any}
              rules={rules}
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <AppInputField
                  placeholder={placeholder}
                  value={value}
                  onChangeText={onChange}
                  error={error?.message}
                  style={{ width: "82%" }}
                  {...restProps}
                />
              )}
            />
            <Pressable
              onPress={() => remove(index)}
              style={globalStyles.deleteButton}
            >
              <DelIcon height={wp(4)} width={wp(4)} />
            </Pressable>
          </View>
        ))}

        <AppButton
          text={`Add ${label || "Item"}`}
          onPress={() => append({ name: "" })}
          style={[globalStyles.addTask, { marginTop: hp(1) }]}
          startIcon={
            <VectorIcons
              name={iconLibName.Octicons}
              iconName="plus"
              size={wp(5)}
              color={colors.white}
            />
          }
        />
      </View>
    );
  }

  // ---- Single field types ----
  return (
    <Controller
      control={control}
      name={name as any}
      rules={rules as any}
      render={({
        field: { onChange, value },
        fieldState: { error },
      }: {
        field: ControllerRenderProps<T, any>;
        fieldState: ControllerFieldState;
        formState: UseFormStateReturn<T>;
      }) => {
        switch (type) {
          case "textInput":
            return (
              <AppInputField
                value={value}
                onChangeText={onChange}
                error={error?.message}
                placeholder={placeholder}
                label={label}
                {...restProps}
              />
            );
          case "profileImage":
            return (
              <UploadImage
                value={value}
                onChange={onChange}
                error={error?.message}
              />
            );
          case "dropdown":
            return (
              <DropDownField
                value={value}
                onChange={onChange}
                label={label}
                error={error?.message}
                data={dropDownData}
                multiple={false}
                {...restProps}

              />
            );
          case "datePicker":
            return (
              <DatePickerField
                value={value}
                onChange={onChange}
                error={error?.message}
                label={label}
                {...restProps}
              />
            );
          case "phone":
            return (
              <PhoneInput
                phoneNumber={value}
                setPhoneNumber={onChange}
                error={error?.message}
                {...restProps}
              />
            );
          case "toggle":
            return (
              <View style={[globalStyles.rowJustify, { marginBottom: hp(2) }]}>
                <AppText variant={Variant.regularFont}>{label}</AppText>
                <ToggleSwitch
                  isOn={value}
                  onColor={colors.primary}
                  offColor={colors.borderGray}
                  size="medium"
                  onToggle={onChange}
                />
              </View>
            )
          default:
            return <></>;
        }
      }}
    />
  );
};

export default FormField;
