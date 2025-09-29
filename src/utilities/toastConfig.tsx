import Toast, { ToastShowParams, BaseToastProps } from 'react-native-toast-message';
import React from 'react';
import MyToast from '../core/MyToast';

export const toastTypes = {
  success: 'customSuccess',
  error: 'customError',
  warning: 'customWarning',
} as const;

type ToastType = keyof typeof toastTypes; // "success" | "error" | "warning"
type ToastValue = (typeof toastTypes)[ToastType]; // "customSuccess" | "customError" | "customWarning"

const toastConfig: Record<ToastValue, (props: BaseToastProps) => React.ReactElement> = {
  customSuccess: (props) => <MyToast type="customSuccess" {...props} />,
  customError: (props) => <MyToast type="customError" {...props} />,
  customWarning: (props) => <MyToast type="customWarning" {...props} />,
};

export default toastConfig;

export const showToast = (
  message?: string,
  title?: string,
  type: ToastValue = toastTypes.success
) => {
  const params: ToastShowParams = {
    type,
    text1: title || (type === toastTypes.success ? 'Success' : type === toastTypes.error ? 'Error' : 'Warning'),
    text2:
      message ||
      (type === toastTypes.success
        ? 'Operation completed successfully.'
        : type === toastTypes.error
        ? 'Something went wrong.'
        : 'Please check and try again.'),
  };

  Toast.show(params);
};
