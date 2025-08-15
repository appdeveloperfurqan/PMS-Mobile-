import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  ImageSourcePropType,
  StyleSheet,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, getFontSize, wp } from '@/theme';

import { AppText, ScreenWrapper } from '@/core';
import images from '@/assets/images';
import { RootStackParamList } from '../../../navigation/types';
import { screenNames } from '@/navigation/screenNames';
import { Variant } from '@/core/AppText';
import { get } from 'react-native/Libraries/TurboModule/TurboModuleRegistry';


type SplashNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  typeof screenNames.ROOT_NAVIGATION
>;

const Splash: React.FC = () => {
  const navigation = useNavigation<SplashNavigationProp>();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const moveAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(moveAnim, {
        toValue: 0,
        tension: 10,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();

    const timeout = setTimeout(() => {
      navigation.replace(screenNames.ROOT_NAVIGATION);
    }, 2000);

    return () => clearTimeout(timeout);
  }, [fadeAnim, moveAnim, navigation]);

  return (
    <ScreenWrapper withoutStatusBar>
      <View style={styles.background}>
        <Animated.View
          style={[
            { opacity: fadeAnim, backgroundColor: colors.primary },
            { transform: [{ translateX: moveAnim }] },
          ]}
        >
          <AppText style={{ textAlign: 'center', fontSize:getFontSize(50) }} color={colors.white} variant={Variant.title}>PMS</AppText>
        </Animated.View>
      </View>
    </ScreenWrapper>
  );
};

export default Splash;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  logoImage: {
    height: wp(80),
    width: wp(80),
    resizeMode: 'contain',
  },
});
