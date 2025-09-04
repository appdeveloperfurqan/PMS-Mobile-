import { StyleSheet, View } from 'react-native'
import React, { useRef } from 'react'
import { useForm } from 'react-hook-form'
import { AppButton, FormField, Pressable, RbSheetComponet, ScreenWrapper, Scrollable } from '@/core'
import { colors, hp, wp } from '@/theme'
import AppText, { Variant } from '@/core/AppText'
import { screenNames } from '@/navigation/screenNames'
import globalStyles from '@/styles/globalStyles'
import { signinRules } from '@/utilities/validationSchemas'
import { AuthFooter, AuthHeader } from '@/components/auth'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '@/navigation/types'
import { useDispatch } from 'react-redux'
import { useSigninMutation } from '@/services/apis/authApi'
import { showToast, toastTypes } from '@/utilities/toastConfig'
import { login } from '@/store/authSlice'

const Signin = ({navigation }) => {
  const dispatch = useDispatch()
  // const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { control, handleSubmit } = useForm({
    defaultValues: {
      email: __DEV__ ? 'super-admin@mailinator.com' : '',
      password: __DEV__ ? 'Test@123' : '',
      remember: false,
    }
  })


  const [signin, { isLoading: isLoginLoading, }] = useSigninMutation()

  const onSubmit = async (data: any) => {
    const { email, password } = data

    try {
      const response = await signin({ email, password }).unwrap()
      console.log('response:::::34', response)
      // return
      if (response?.success) {
        showToast('Login successful!', 'Success', toastTypes.success)
        dispatch(login({ token: response?.data?.token, role: response?.data?.user?.role, userInfo: response?.data?.user }))
        // navigation.navigate(screenNames.MAIN_NAVIGATION)
      }
    } catch (err) {
      console.log('err', err)
      const code = err?.data?.code;
      const message = err?.data?.message;
      if (err?.status === 'FETCH_ERROR') {
        showToast('Please check your internet connection', 'Network Error', toastTypes.error);
      }
      else {
        showToast(message || 'Login failed', 'Login Failed', toastTypes.error);
      }
    }
  }

  return (
    <ScreenWrapper>
      <Scrollable containerStyle={styles.container} hasInput>
        <AuthHeader
          title="Log in to your account"
          subtitle="Welcome back! Please enter your details."
        />

        <View style={styles.inputSection}>
          <FormField
            type="textInput"
            control={control}
            name="email"
            label='Email'
            rules={signinRules.email}

          />

          <FormField
            type="textInput"
            control={control}
            name="password"
            // startIcon={<PasswordLock />}
            rules={signinRules.password}
            label={'Password'}
            placeholder="Password"
            secureTextEntry
          />
        </View>

        <View style={styles.optionsRow}>
          <Pressable onPress={() => navigation.navigate(screenNames.FORGOT_PASSWORD)}>
            <AppText variant={Variant.bodySemiBold} color={colors.primary}>
              Forgot Password?
            </AppText>
          </Pressable>
        </View>

        <View style={styles.bottomSection}>
          <AppButton
            isLoading={isLoginLoading}
            text="Sign in"
            onPress={handleSubmit(onSubmit)}
            style={styles.fullWidthButton} />

        </View>
      </Scrollable>

    </ScreenWrapper>
  )
}

export default Signin

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp(5),
    paddingBottom: hp(4),
  },
  inputSection: {
    marginTop: hp(3.5),
    gap: hp(.5)
  },
  optionsRow: {
    ...globalStyles.rowJustify,
    marginTop: hp(.5),
  },
  bottomSection: {
    marginTop: hp(2.5),
    alignItems: 'center',
  },
  fullWidthButton: {
    width: '100%',
  },
})
