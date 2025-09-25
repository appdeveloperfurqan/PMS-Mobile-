import React from "react"
import { View, Pressable, StyleSheet } from "react-native"
import AppText, { Variant } from "@/core/AppText"
import globalStyles from "@/styles/globalStyles"
import { ChatItem, Reaction } from "@/navigation/types"
import { colors, wp } from "@/theme"

interface ReactionProps {
    item?: ChatItem
    onPressEmoji?: (reactions: Reaction[]) => void
}

const ChatReactions: React.FC<ReactionProps> = ({ item, onPressEmoji }) => {
    if (!item?.reactions?.length) return null

    const reactions = item.reactions
    const maxVisible = 3
    const extraCount = reactions.length - maxVisible

    const visibleReactions = reactions.slice(0, maxVisible)

    return (
        <View style={styles.container}>
            <View style={styles.reactionRow}>
                {visibleReactions.map((reaction, index: number) => (
                    <Pressable
                        key={index}
                        onPress={() => onPressEmoji?.(reactions)}>
                        <AppText variant={Variant.captionMedium}>{reaction.emoji}</AppText>
                    </Pressable>
                ))}

                {extraCount > 0 && (
                    <Pressable onPress={() => onPressEmoji?.(reactions)}>
                        <AppText variant={Variant.captionMedium}>+{extraCount}</AppText>
                    </Pressable>
                )}
            </View>
        </View>
    )
}

export default ChatReactions

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.whiteF2,
        borderRadius: 12,
        paddingHorizontal: 6,
        paddingVertical: 2,
        alignSelf: 'flex-start'
    },
    reactionRow: {
        ...globalStyles.flexRow,
        flexWrap: "wrap",
        gap: wp(1)
    }
})