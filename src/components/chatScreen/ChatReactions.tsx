import { StyleSheet, View } from 'react-native'
import React from 'react'
import { colors, hp, wp } from '@/theme'
import { AppText } from '@/core'
import { Variant } from '@/core/AppText'
import globalStyles from '@/styles/globalStyles'
import { fonts } from '@/assets/fonts'

const ChatReactions = ({ item }) => {
    // if (item?.reactions?.[0])
        return (
            <View>
                <View style={[styles.reactionContainer, { flexDirection: "row" }]}>
                    {item?.reactions?.map(((itemss: any, index: number) =>
                        <View key={index} style={styles.reaction}>
                            <AppText variant={Variant.captionMedium}>
                                {itemss.emoji}
                            </AppText>
                        </View>))}
                </View>

            </View>
        )
}

export default ChatReactions

const styles = StyleSheet.create({
    reactionContainer: {
        marginBottom: hp(1),
        alignSelf: 'flex-end',
        marginRight: wp(7),
        position: 'absolute',
        bottom: hp(-2.87),
        paddingHorizontal: hp(.5),
        backgroundColor: colors.gray,
        paddingVertical: hp(.5),
        borderRadius: hp(2),
        ...globalStyles.center,
    },
    reaction: {
        ...globalStyles.center,
        marginHorizontal: hp(.2),
    },
})