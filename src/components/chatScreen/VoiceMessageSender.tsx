import { View, StyleSheet, Pressable, TouchableOpacity } from 'react-native'
import React from 'react'
import { AppText } from '@/core'
import VectorIcons, { iconLibName } from '@/theme/vectorIcon'
import { colors, hp, wp } from '@/theme'

interface VoiceMessageSenderProps {
    recordingTime: string
    handlePressCancel: () => void
    onPressSendIcon: () => void
}

const VoiceMessageSender: React.FC<VoiceMessageSenderProps> = ({
    recordingTime,
    handlePressCancel,
    onPressSendIcon,
}) => {
    return (
        <View style={styles.container}>
            <View style={styles.micContainer}>
                <VectorIcons name={iconLibName.Feather} iconName="mic" size={20} color={colors.blue} />
                <AppText style={{ marginLeft: 10 }}>
                    {recordingTime}
                </AppText>
            </View>

            <Pressable onPress={handlePressCancel}>
                <AppText
                    color={colors.gray}
                    variant="caption"
                    style={{ marginLeft: -15 }}
                >
                    Cancel
                </AppText>
            </Pressable>

            <TouchableOpacity
                style={styles.microphone}
                onPress={onPressSendIcon}
            >
                <VectorIcons name={iconLibName.Feather} iconName="send" size={wp(5)} color={colors.blue} />
            </TouchableOpacity>
        </View>
    )
}

export default VoiceMessageSender

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        position: 'absolute',
        height: '100%',
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderTopColor: colors.offwhite3
    },
    micContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    microphone: {
        fontSize: 24,
        backgroundColor: 'transparent',
        height: hp(2),
        width: wp(6),
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
})
