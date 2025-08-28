import React from "react";
import { View } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { colors, hp, wp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { AppText, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import { BrainIcon } from "@/assets/svg";
import { StyleSheet } from "react-native";

const barData = [
    { value: 250, label: "M" },
    { value: 500, label: "T", frontColor: colors.primary },
    { value: 745, label: "W", frontColor: colors.primary },
    { value: 320, label: "T" },
    { value: 600, label: "F", frontColor: colors.primary },
    { value: 256, label: "S" },
    { value: 300, label: "S" },
];

const PerformanceAnalyticTab: React.FC = () => {
    const clinetsData = [
        { name: "TechCorp Inc.", amount: "$85K" },
        { name: "FinanceFirst", amount: "$72K" },
        { name: "MedTech Solutions", amount: "$64K" },
        { name: "RetailMax", amount: "$58K" },
    ]
    return (
        <Scrollable containerStyle={{ flexGrow: 1 }}>
            {/* Revenue Insight Card */}
            <View
                style={[
                    globalStyles.cardContainer,
                    styles.innerContainer
                ]}
            >
                <View style={globalStyles.rowJustify}>
                    <View style={globalStyles.flexRowGap}>
                        <BrainIcon height={wp(5)} width={wp(5)} />
                        <AppText variant={Variant.bodySemiBold}>Team Insight</AppText>
                    </View>
                    <View
                        style={[
                            globalStyles.cardContainer,
                            { padding: wp(1), paddingHorizontal: wp(3) },
                        ]}
                    >
                        <AppText variant={Variant.captionMedium}>87% confidence</AppText>
                    </View>
                </View>
                <AppText
                    style={{ textAlign: "center" }}
                    variant={Variant.body}
                >
                    Revenue increased by 22% in Q2. Mobile projects showing highest
                    growth rate.
                </AppText>
            </View>

            {/* Revenue Chart */}
            <View style={[globalStyles.cardContainer, { marginTop: hp(1) }]}>
                <BarChart
                    barWidth={22}
                    noOfSections={3}
                    barBorderRadius={4}
                    frontColor="lightgray"
                    data={barData}
                    yAxisThickness={0}
                    xAxisThickness={0}
                />
            </View>

            {/* Top Clients */}
            <View style={[globalStyles.cardContainer, { marginTop: hp(1) }]}>
                <AppText variant={Variant.subTitle}>Top Clients</AppText>
                {clinetsData.map((client, index) => (
                    <View key={index} style={globalStyles.rowJustify}>
                        <AppText variant={Variant.caption}>{client.name}</AppText>
                        <AppText variant={Variant.boldCaption}>{client.amount}</AppText>
                    </View>
                ))}
            </View>
        </Scrollable>
    );
};

export default PerformanceAnalyticTab;

const styles = StyleSheet.create({
    innerContainer: {
        backgroundColor: colors.lightBlue,
        marginTop: hp(2),
        borderColor: colors.blue
    },
})
