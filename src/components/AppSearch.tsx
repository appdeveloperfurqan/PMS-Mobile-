import React, { memo } from "react"
import { View, StyleSheet, ViewStyle } from "react-native"
import { AppInputField } from "@/core"
import VectorIcons, { iconLibName } from "@/theme/vectorIcon"


interface AppSearchProps {
    search: string
    setSearch?: (text: string) => void
    style?: ViewStyle | ViewStyle[]
}

const AppSearch: React.FC<AppSearchProps> = ({ search, setSearch, style }) => {
    return (
        <View style={[styles.container, style]}>
            <AppInputField
                startIcon={<VectorIcons name={iconLibName.Ionicons} iconName="ios-search" size={20} />}
                style={styles.input}
                inputStyle={{ marginHorizontal: 8 }}
                value={search}
                placeholder="Search..."
                onChangeText={text => setSearch && setSearch(text)}
                autoCapitalize="sentences"
                placeholderTextColor="#666666"
            />
        </View>
    )
}

export default memo(AppSearch)

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
    } as ViewStyle,
    input: {
        flex: 1,
    } as ViewStyle,
})
