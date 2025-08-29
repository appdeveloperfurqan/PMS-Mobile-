import React from 'react';
import { Image, StyleSheet, View, ImageSourcePropType } from 'react-native';
import { AppText } from '@/core';
import { colors, getFontSize, hp } from '@/theme';
import { Variant } from '@/core/AppText';
import globalStyles from '@/styles/globalStyles';
import images from '@/assets/images';

interface AuthHeaderProps {
    title?: string;
    subtitle?: string;
    phone?: string;
}

const AuthHeader: React.FC<AuthHeaderProps> = ({ title = '', subtitle = '', phone }) => {
    return (
        <View style={styles.container}>
            <Image source={images.AppLogo} style={styles.logo} />
            <View style={styles.textWrapper}>
                <AppText variant={Variant.subTitle}>{title}</AppText>
                <AppText color={colors.black04}>{subtitle}</AppText>
                {phone && <AppText color={colors.darkGreen}>{phone}</AppText>}
            </View>
        </View>
    );
};

export default AuthHeader;

const styles = StyleSheet.create({
    container: {
        ...globalStyles.center,
        gap: hp(2.2),
        paddingTop: hp(3),
    },
    logo: {
        width: hp(12),
        height: hp(12),
        resizeMode: 'contain',
        borderRadius: hp(7.5),
    },
    textWrapper: {
        alignItems: 'center',
        gap: hp(0.8),
    },
});
