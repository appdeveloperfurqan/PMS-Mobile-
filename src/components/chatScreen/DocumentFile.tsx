import { View, StyleSheet, Linking, Pressable } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Pdf from 'react-native-pdf';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { AppText } from '@/core';
import images from '@/assets/images';
import { colors, getFontSize, hp, wp } from '@/theme';
import { Variant } from '@/core/AppText';
import { ChatItem } from './RenderChatItem';
import { useSelector } from 'react-redux';

interface DocumentFileProps {
    item: ChatItem
    myMsgs: boolean;
    longPressed?: () => void;
    disableBlur?: boolean;
}

const isPDF = (filename?: string): boolean => {
    return filename?.toLowerCase()?.endsWith('.pdf') ?? false;
};

const DocumentFile: React.FC<DocumentFileProps> = ({
    item,
    myMsgs,
    longPressed,
    disableBlur,
}) => {
    const userInfo = useSelector((state: any) => state.auth.userInfo);
    const isSent = item?.sender?._id == userInfo?.id;
    const pdfFile = isPDF(item?.attachments?.[0]?.name);
    const url = item?.attachments?.[0]?.url
    const openPDFInBrowser = (pdfUrl: string) => {
        Linking.canOpenURL(pdfUrl)
            .then((supported) => {
                if (supported) {
                    Linking.openURL(pdfUrl);
                } else {
                    console.log('Error', 'Unable to open PDF.');
                }
            })
            .catch((err) => console.error('Error opening PDF: ', err));
    };

    return (
        <Pressable
            onPress={() => openPDFInBrowser(item?.content)}
            onLongPress={longPressed}
            disabled={disableBlur}
        >
            {pdfFile ? (
                <View style={styles.card}>
                    <View
                        style={{
                            width: '100%',
                            borderRadius: 5,
                            height: hp(9),
                        }}
                    >
                        <Pdf
                            source={{ uri: url }}
                            onError={(error) => {
                                console.error(error);
                            }}
                            singlePage
                            style={{ flex: 1 }}
                            fitPolicy={0}
                        />
                    </View>

                    <LinearGradient
                        colors={isSent ? [colors.primary, colors.blue] : [colors.whiteF2, colors.whiteF2]}
                        style={styles.gradient}
                    >
                        <View style={[styles.txtContainer, { borderBottomColor: isSent ? colors.blue : colors.borderGray2 }]}>
                            <View
                                style={{
                                    alignItems: 'center',
                                    flexDirection: 'row',
                                    flex: 1,
                                }}
                            >
                                <VectorIcons
                                    name={iconLibName.MaterialCommunityIcons}
                                    iconName="file-document-outline"
                                    size={30}
                                    color={isSent ? colors.white : colors.black}
                                />
                                <View style={{ marginLeft: wp(1.5) }}>
                                    <AppText
                                        style={{ fontSize: getFontSize(14) }}
                                        color={isSent ? colors.white : colors.black}
                                    >
                                        PDF File
                                    </AppText>
                                </View>
                            </View>
                        </View>

                        <View style={styles.bottomRight}>
                            <AppText color={isSent ? colors.white : colors.gray} variant={Variant.smallCaption}>
                                22:23
                            </AppText>
                            {isSent && <VectorIcons name={iconLibName.Octicons} iconName="check" size={wp(4)} color={colors.offwhite1} />}
                        </View>
                    </LinearGradient>
                </View>
            ) : (
                <View style={styles.secondCard}>
                    <LinearGradient
                        colors={isSent ? [colors.primary, colors.blue] : [colors.whiteF2, colors.offwhite1]}
                        style={styles.gradient}
                    >
                        <View style={[styles.txtContainer, { borderBottomColor: isSent ? colors.blue : colors.borderGray2 }]}>
                            <View
                                style={{
                                    alignItems: 'center',
                                    flexDirection: 'row',
                                    flex: 1,
                                }}
                            >
                                <VectorIcons
                                    name={iconLibName.MaterialCommunityIcons}
                                    iconName="file-document-outline"
                                    size={30}
                                    color={colors.white}
                                />
                                <View style={{ marginLeft: wp(1.5) }}>
                                    <AppText
                                        style={{ fontSize: getFontSize(14) }}
                                        color={isSent ? colors.white : colors.black}
                                    >
                                        {item?.text}
                                    </AppText>
                                </View>
                            </View>
                        </View>

                        <View style={styles.bottomRight}>
                            <AppText color={isSent ? colors.white : colors.gray} variant={Variant.smallCaption}>
                                22:23
                            </AppText>
                            {isSent && <VectorIcons name={iconLibName.Octicons} iconName="check" size={wp(4)} color={colors.offwhite1} />}
                        </View>
                    </LinearGradient>
                </View>
            )}
        </Pressable>
    );
};

export default DocumentFile;

const styles = StyleSheet.create({
    card: {
        width: wp(60),
        height: hp(20),
        borderRadius: hp(1.5),
        overflow: 'hidden',
    },
    secondCard: {
        width: wp(60),
        height: hp(11),
        borderRadius: hp(1.2),
        overflow: 'hidden',
    },
    profileImage: {
        width: '100%',
        height: hp(9),
    },
    overlay: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: hp(4),
        justifyContent: 'center',
    },
    gradient: {
        flex: 1,
        justifyContent: 'space-between',
    },
    bottomRight: {
        position: 'absolute',
        bottom: hp(0.7),
        right: wp(1),
        gap: wp(2),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // width: wp(14.5),
    },
    tickIcon: {
        width: hp(2.1),
        height: hp(1.5),
        resizeMode: 'contain',
    },
    txtContainer: {
        height: hp(7.5),
        paddingHorizontal: wp(2),
        borderBottomWidth: 1,

    },
});
