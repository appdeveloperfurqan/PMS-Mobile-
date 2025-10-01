import { StyleSheet, View } from 'react-native'
import React from 'react'
import VectorIcons, { iconLibName } from '@/theme/vectorIcon'
import { colors, hp, wp } from '@/theme'
import AppText, { Variant } from '@/core/AppText'
import globalStyles from '@/styles/globalStyles'

const Forward = ({ style }: { style?: any }) => {
    return (
        <View style={[styles.forwardStyle, style]}>
            <VectorIcons
                name={iconLibName.Entypo}
                iconName="forward"
                size={wp(3.8)}
                color={colors.white} />
            <AppText variant={Variant.smallCaption} color={colors.white}>Forwarded</AppText>
        </View>
    )
}

export default Forward

const styles = StyleSheet.create({
    forwardStyle: {
        ...globalStyles.flexRow,
        gap: wp(1.4),
        marginBottom: hp(.3),
    }
})