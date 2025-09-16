import React, { useEffect, useState } from "react"
import { StyleSheet, Text, View, ViewStyle, TextStyle } from "react-native"
import { useWindowDimensions } from "react-native"
import { TabView, TabBar, Route } from "react-native-tab-view"
import { colors, getFontSize, hp, wp } from "@/theme"

export interface TabItem {
    key: string
    title: string
    component: React.ComponentType<any>
    props?: Record<string, any>
    dots?: boolean
    
}

interface TabsViewProps {
    tabs: TabItem[]
    width?: number
    tabIndex?: number
    style?: ViewStyle | ViewStyle[]
    labelStyle?: TextStyle | TextStyle[]
    indicatorStyle?: ViewStyle | ViewStyle[]
    scrollEnabled?: boolean
}

const TabsView: React.FC<TabsViewProps> = ({
    tabs,
    width,
    tabIndex = 1,
    style,
    labelStyle,
    indicatorStyle,
    scrollEnabled=false
}) => {
    const layout = useWindowDimensions()
    const [index, setIndex] = useState(tabIndex)

    const [routes] = useState(
        tabs.map((tab) => ({
            key: tab.key,
            title: tab.title,
            dot: tab.dots,
        }))
    )

    useEffect(() => {
        const timeout = setTimeout(() => {
            setIndex(tabIndex)
        }, 300)

        return () => clearTimeout(timeout)
    }, [tabIndex])

    const renderTabBar = (props: any) => (
        <TabBar
            {...props}
            borderWidth={0}
            style={[
                styles.tabBar,
                {
                    width: wp(width || 60),

                },
                style,
            ]}
            activeColor={colors.black}
            indicatorStyle={[styles.indicator, indicatorStyle]}
            inactiveColor={colors.textGray}
            contentContainerStyle={{ alignItems: "center", justifyContent: 'center' }}
            scrollEnabled={scrollEnabled}
            
        />
    )

    const renderScene = ({ route }: { route: Route }) => {
        const tabIndex = routes.findIndex((r) => r.key === route.key)
        if (tabIndex === index) {
            const Component = tabs[tabIndex].component
            return <Component {...tabs[tabIndex].props} />
        }
        return <View />
    }

    return (
        <View style={{ flex: 1 }}>
            <TabView

                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                initialLayout={{ width: layout.width }}
                renderTabBar={renderTabBar}
                lazy={true}
                removeClippedSubviews={true}
                renderLazyPlaceholder={() => <View />}
            />
        </View>
    )
}

export default TabsView

const styles = StyleSheet.create({
    scene: {
        flex: 1,
    },
    tabBar: {
        alignSelf: "center",
        height: hp(4.5),
        borderRadius: 8,
        backgroundColor: colors.grayE7,
        // borderWidth: 1,
        // borderColor: colors.primary,
        // backgroundColor: colors.white,

    },
    indicator: {
        backgroundColor: colors.white,
        height: "100%",
        // marginVertical:4,
        // alignSelf:"center",
        borderRadius: 8,
    },
    labelContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 23,
    },
})
