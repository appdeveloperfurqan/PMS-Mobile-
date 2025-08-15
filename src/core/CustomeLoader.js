import { ActivityIndicator, View } from 'react-native'
import React, { memo } from 'react'
import globalStyles from '@/styles/globalStyles'
import { colors } from '@/theme'

const CustomeLoader = ({ size = 'large', color }) => {
    return (
        <View style={globalStyles.centerContent}>
            <ActivityIndicator
                size={size}
                color={color ?? colors.secondary} />
        </View>
    )
}

export default memo(CustomeLoader)