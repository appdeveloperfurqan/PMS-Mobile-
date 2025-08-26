import React, { ReactElement } from 'react';
import {
  Controller,
  Control,
  FieldValues,
  RegisterOptions,
  ControllerRenderProps,
  ControllerFieldState,
  UseFormStateReturn
} from 'react-hook-form';
import AppInputField from './AppInputField';
import DropDownField from './DropDownField';
import DatePickerField from './DatePickerField';
import PhoneInput from './PhoneInput';
import { View } from 'react-native';
import globalStyles from '@/styles/globalStyles';
import { hp } from '@/theme';
import { EditIcon, User } from '@/assets/svg';
import Pressable from './Pressable';
import UploadImage from '@/components/UploadImage';

type FieldType = 'textInput' | 'profileImage' | 'dropdown' | 'datePicker' | 'phone' | 'uploadImage';

interface FormFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: keyof T;
  rules?: RegisterOptions;
  type?: FieldType;
  [key: string]: any;
}

const FormField = <T extends FieldValues>({
  control,
  name,
  rules,
  type = 'textInput',
  ...restProps
}: FormFieldProps<T>): ReactElement => {

  return (
    <Controller
      control={control}
      name={name as any}
      rules={rules as any}
      render={({
        field: { onChange, value },
        fieldState: { error },
        formState
      }: {
        field: ControllerRenderProps<T, any>;
        fieldState: ControllerFieldState;
        formState: UseFormStateReturn<T>;
      }) => {
        switch (type) {
          case 'textInput':
            return (
              <AppInputField
                value={value}
                onChangeText={onChange}
                error={error?.message}
                {...restProps}
              />
            );
          case 'profileImage':
            return (
              // <Pressable style={globalStyles.avatarContainer}>
              //   <User height={hp(6)} width={hp(6)} />
              //   <View style={globalStyles.editIconContainer}>
              //     <EditIcon height={hp(2)} width={hp(2)} />
              //   </View>
              // </Pressable>
               <UploadImage
                value={value}
                onChange={onChange}
                label={restProps.label}
                error={error?.message}
              />
            );
          case 'dropdown':
            return (
              <DropDownField
                value={value}
                onChange={onChange}
                error={error?.message}
                {...restProps}
              />
            );
          case 'datePicker':
            return (
              <DatePickerField
                value={value}
                onChange={onChange}
                error={error?.message}
                label={restProps.label}
                {...restProps}
              />
            );
          case 'phone':
            return (
              <PhoneInput
                phoneNumber={value}
                setPhoneNumber={onChange}
                error={error?.message}
                {...restProps}
              />
            );
          default:
            // Return an empty element instead of null to satisfy ReactElement requirement
            return <></>;
        }
      }}
    />
  );
};

export default FormField;
