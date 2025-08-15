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

type FieldType = 'textInput' | 'dropdown' | 'datePicker' | 'phone' | 'uploadImage';

interface FormFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: keyof T;
  rules?: RegisterOptions;
  type?: FieldType;
  [key: string]: any; // for extra props like label, allowMultiple, etc.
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
