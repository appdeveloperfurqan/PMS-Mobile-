import React from 'react'
import { Controller } from 'react-hook-form'
import AppInputField from './AppInputField'
import DropDownField from './DropDownField'
import DatePickerField from './DatePickerField'
import PhoneInput from './PhoneInput'

const FormField = ({
  control,
  name,
  rules,
  type = 'textInput',
  ...restProps
}) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        switch (type) {
          case 'textInput':
            return (
              <AppInputField
                value={value}
                onChangeText={onChange}
                error={error?.message}
                {...restProps}
              />
            )
          case 'dropdown':
            return (
              <DropDownField
                value={value}
                onChange={onChange}
                error={error?.message}
                {...restProps}
              />
            )
          case 'datePicker':
            return (
              <DatePickerField
                value={value}
                onChange={onChange}
                error={error?.message}
                label={restProps.label}
                {...restProps}
              />
            )
          case 'phone':
            return (
              <PhoneInput
                phoneNumber={value}
                setPhoneNumber={onChange}
                error={error?.message}
                {...restProps}
              />
            )
          case 'uploadImage':
            return (
              <UploadProductImage
                value={value}
                onChange={onChange}
                label={restProps.label}
                allowMultiple={restProps.allowMultiple}
                error={error?.message}
              />
            )
          default:
            return null
        }
      }}
    />
  )
}

export default FormField