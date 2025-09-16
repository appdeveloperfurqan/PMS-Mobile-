import { StyleSheet } from 'react-native';
import { colors, hp, wp } from '@/theme';

export const styles = StyleSheet.create({
    container: {
        // flex: 1,
        backgroundColor: colors.grayBg,
        flexGrow: 1,
        paddingHorizontal: wp(4),
    },
    centerAlign: {
        alignItems: 'center',
    },
    inputSpacing: {
        marginTop: hp(1),
    },
    chatDescriptionContainer: {
        marginVertical: hp(2),
        alignItems: 'flex-start',
    },
    chatDescriptionText: {
        maxWidth: wp(70),
    },
    tagBg: {
        color: colors.lightBlue,
    },
    tagText: {
        color: colors.blue,
    },
    iconSize: {
        height: wp(5),
        width: wp(5),
    },
    mediaIcon: {
        height: wp(4),
        width: wp(4),
    },
    grayText: {
        color: colors.textGray,
    },
    forwardIcon: {
        size: wp(4.5),
        color: colors.black,
    },
    mediaPreviewContainer: {
        overflow: 'hidden',
    },
    mediaPreviewBox: {
        height: hp(7),
        width: hp(7),
        backgroundColor: colors.grayOverlay2,
        borderRadius: hp(0.5),
    },
    addMemberButton: {
        height: hp(4.5),
        width: hp(4.5),
        backgroundColor: colors.primary,
        borderRadius: hp(5),
        alignItems: 'center',
        justifyContent: 'center',
    },
    memberRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: hp(1),
    },
    memberImage: {
        height: hp(4.5),
        width: hp(4.5),
        borderRadius: hp(5),
    },
    removeIcon: {
        size: wp(6),
        color: colors.red,
    },
    deleteChatRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: wp(2),
        marginTop: hp(1),
    },
    deleteIcon: {
        height: wp(5),
        width: wp(5),
    },
});
