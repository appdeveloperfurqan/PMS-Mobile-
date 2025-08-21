import React, { memo } from "react"
import { View, StyleSheet, ViewStyle, TextInput } from "react-native"
import { AppInputField, Pressable } from "@/core"
import VectorIcons, { iconLibName } from "@/theme/vectorIcon"
import { colors, hp, wp } from "@/theme"
import { FilterIcon, SearchIcon } from "@/assets/svg"
import globalStyles from "@/styles/globalStyles"


interface AppSearchProps {
    search: string
    setSearch?: (text: string) => void
    style?: ViewStyle | ViewStyle[]
    onPressFilter?: () => void
}

const AppSearch: React.FC<AppSearchProps> = ({ search, setSearch, style, onPressFilter }) => {
    return (
        <View style={[styles.container, style]}>

            <SearchIcon height={wp(5)} width={wp(5)} />
            <TextInput
                autoCapitalize="sentences"
                placeholder="Search projects..."
                style={styles.input}
                placeholderTextColor={colors.grayOverlay}
                onChangeText={text => setSearch && setSearch(text)}
                value={search}
            />
            {onPressFilter &&
                <View style={globalStyles.flexRowGap}>
                    <View style={styles.divider} />
                    <Pressable onPress={onPressFilter}>
                        <FilterIcon height={wp(5)} width={wp(5)} />
                    </Pressable>
                </View>}
        </View>
    )
}

export default memo(AppSearch)

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        width: "100%",
        height: hp(4.8),
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.borderGray2,
        borderRadius: 30,
        paddingHorizontal: wp(2),
        marginBottom: hp(1.5),
        gap: wp(2),
    },
    input: {
        flex: 1,
    },
    divider: {
        height: hp(2.5),
        width: 1.5,
        backgroundColor: colors.borderGray,
    },
})
