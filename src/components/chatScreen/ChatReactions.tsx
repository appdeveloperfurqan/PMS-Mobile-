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
    console.log("item.reactions::::", item.reactions)

    // ✅ Group by emoji
    const groupedReactions: { [emoji: string]: Reaction[] } = {}
    item.reactions.forEach((reaction) => {
        if (!groupedReactions[reaction.emoji]) {
            groupedReactions[reaction.emoji] = []
        }
        groupedReactions[reaction.emoji].push(reaction)
    })

    // Convert to array like [{emoji: "😂", count: 2}, ...]
    const reactionsWithCount = Object.keys(groupedReactions).map((emoji) => ({
        emoji,
        count: groupedReactions[emoji].length,
        users: groupedReactions[emoji],
    }))

    const maxVisible = 3
    const extraCount = reactionsWithCount.length - maxVisible

    const visibleReactions = reactionsWithCount.slice(0, maxVisible)

    return (
        <View style={styles.container}>
            <View style={styles.reactionRow}>
                {visibleReactions.map((reaction, index: number) => (
                    <Pressable
                        key={index}
                        onPress={() => onPressEmoji?.(reaction.users)}>
                        <AppText variant={Variant.captionMedium}>
                            {reaction.emoji}{reaction.count > 1 ? ` ${reaction.count}` : ""}
                        </AppText>
                    </Pressable>
                ))}

                {extraCount > 0 && (
                    <Pressable onPress={() => onPressEmoji?.(item.reactions)}>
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
        alignSelf: 'flex-start',
    },
    reactionRow: {
        ...globalStyles.flexRow,
        flexWrap: "wrap",
        gap: wp(1),
    },
})
