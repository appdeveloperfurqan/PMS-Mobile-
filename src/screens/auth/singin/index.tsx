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

const Signin = ({ }) => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { control, handleSubmit } = useForm({
    defaultValues: {
      phone: __DEV__ ? '+923458673097' : '',
      password: __DEV__ ? 'aszx1234' : '',
      remember: false,
    }
  })



  const onSubmit = async (data: any) => {
    const { phone, password } = data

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
            type="phone"
            control={control}
            name="phone"
            rules={signinRules.phone}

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
            isLoading={false}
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
