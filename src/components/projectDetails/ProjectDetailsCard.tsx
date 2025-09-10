import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { colors, hp, wp } from '@/theme'
import { AppText } from '@/core'
import { Variant } from '@/core/AppText'
import globalStyles from '@/styles/globalStyles'
const ProjectDetailsCard = ({ label, divider, project }: { label?: string, divider?: boolean, project?: any }) => {
    const cartSummary = [
        { label: 'Platform', detail: project?.platform },
        { label: 'Backend', detail: project?.backendTechnology },
        { label: 'Frontend', detail: project?.frontendTechnology },
        { label: 'Phase', detail: 'frontend' },
        { label: 'Priority', detail: project?.priority },
        { label: 'Progress', detail: project?.progress },
    ];
    
    return (
        <View style={styles.cardContainer}>
            {label && <AppText color={colors.black} variant={Variant.regularFontBold}>
                Project Details
            </AppText>}
            {cartSummary.map((item, index) => (
                <View
                    key={index}
                    style={[globalStyles.rowJustify, styles.summaryRow]}
                >
                    <AppText variant={Variant.body}>{item.label}</AppText>
                    <AppText color={colors.textGray} variant={Variant.body}>{item.detail}</AppText>
                </View>
            ))}
            {divider && <>
                <View style={styles.divider} />
                <View style={[globalStyles.rowJustify, styles.summaryRow]}>
                    <AppText variant={Variant.body}>Success Rate</AppText>
                    <AppText color={colors.green} variant={Variant.body}>{project?.successRate}%</AppText>
                </View>
                <View style={[globalStyles.rowJustify, styles.summaryRow]}>
                    <AppText variant={Variant.body}>Failure Rate</AppText>
                    <AppText color={colors.red} variant={Variant.body}>{project?.failureRate}%</AppText>
                </View>
            </>}
        </View>
    )
}

export default ProjectDetailsCard

const styles = StyleSheet.create({
    cardContainer: {
        borderWidth: 1,
        borderColor: colors.borderGray2,
        borderRadius: wp(4),
        marginTop: hp(2),
        gap: hp(1),
        padding: wp(3),
    },
    summaryRow: {
        width: '100%',
        marginTop: hp(0.2),
    },
    divider: {
        height: 1,
        backgroundColor: colors.borderGray2,
        marginTop: hp(1.5),
        marginBottom: hp(.5),
    },
})