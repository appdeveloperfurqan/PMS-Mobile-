import React, { memo } from "react"
import { View, StyleSheet, ViewStyle, TextInput } from "react-native"
import { AppInputField, AppText, Pressable } from "@/core"
import VectorIcons, { iconLibName } from "@/theme/vectorIcon"
import { colors, getFontSize, hp, wp } from "@/theme"
import { FilterIcon, SearchIcon } from "@/assets/svg"
import globalStyles from "@/styles/globalStyles"
import { Variant } from "@/core/AppText"


interface AppSearchProps {
    search: string
    setSearch?: (text: string) => void
    style?: ViewStyle | ViewStyle[]
    onPressBtn?: () => void
    label?: string
    button?: boolean
    placeholder?: string

}

const AppSearch: React.FC<AppSearchProps> = ({ search, setSearch, style, onPressBtn, label, button = true, placeholder = "Search..." }) => {
    return (
        <View style={[globalStyles.flexRowGap, { marginVertical: hp(1) }]}>

            <View style={[styles.container, style]}>

                <SearchIcon height={wp(5)} width={wp(5)} />
                <TextInput
                    autoCapitalize="sentences"
                    placeholder={placeholder}
                    style={styles.input}
                    placeholderTextColor={colors.grayOverlay}
                    onChangeText={text => setSearch && setSearch(text)}
                    value={search}
                />

            </View>
            {button && <Pressable
                onPress={onPressBtn}
                style={styles.btnContainer}
            >
                <AppText color={colors.black} variant={Variant.body}>
                    {label || "Filters"}
                </AppText>
                <FilterIcon height={wp(4)} width={wp(4)} />
            </Pressable>}
        </View>
    )
}

export default memo(AppSearch)

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        width: "70%",
        height: hp(4.8),
        borderWidth: 1,
        borderColor: colors.borderGray2,
        borderRadius: 8,
        paddingHorizontal: wp(2),
        marginBottom: hp(1.5),
        gap: wp(2),
    },
    input: {
        flex: 1,
        fontSize: getFontSize(12)
    },
    divider: {
        height: hp(2.5),
        width: 1.5,
        backgroundColor: colors.borderGray,
    },
    btnContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "27%",
        height: hp(4.8),
        borderWidth: 1,
        borderColor: colors.borderGray2,
        borderRadius: 8,
        paddingHorizontal: wp(2),
        marginBottom: hp(1.5),
        gap: wp(2),
    }
})
