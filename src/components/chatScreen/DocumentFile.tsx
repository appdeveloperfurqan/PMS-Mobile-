import { View, StyleSheet, Linking, Pressable } from 'react-native';
import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Pdf from 'react-native-pdf';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { AppText } from '@/core';
import images from '@/assets/images';
import { colors, getFontSize, hp, wp } from '@/theme';
import { Variant } from '@/core/AppText';

import { useSelector } from 'react-redux';
import globalStyles from '@/styles/globalStyles';
import { Image } from 'react-native';
import MessageFooter from './MessageFooter';
import { Modal } from 'react-native';
import { screenNames } from '@/navigation/screenNames';
import { useNavigation } from '@react-navigation/native';
import Forward from './Forward';
import { ChatItem } from '@/types/types';

interface DocumentFileProps {
    item: ChatItem
    longPressed?: () => void;
    disableBlur?: boolean;
    members?: any[];
}

const isPDF = (filename?: string): boolean => {
    return filename?.toLowerCase()?.endsWith('.pdf') ?? false;
};

const DocumentFile: React.FC<DocumentFileProps> = ({
    item,
    longPressed,
    disableBlur,
    members = []
}) => {
    const navigation = useNavigation<any>()
    const userInfo = useSelector((state: any) => state.auth.userInfo);
    const isSent = item?.sender?._id == userInfo?.id;
    const pdfFile = isPDF(item?.attachments?.[0]?.name);
    const [showDocViewModal, setShowDocViewModal] = useState(false);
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
        <View style={[globalStyles.flexRowGap, { alignItems: "flex-start" }]}>
            {!isSent &&
                <Image source={item?.sender?.avatar ? { uri: item?.sender?.avatar } : images.profilePlaceholder}
                    style={[globalStyles.senderImage, { marginBottom: hp(2) }]}
                />
            }
            <View>
                {!isSent && <AppText variant={Variant.caption} color={colors.black} style={globalStyles.senderName}>{item?.sender?.name}</AppText>}
                <Pressable
                    onPress={() => {
                        if (pdfFile && url) {
                            navigation.navigate(screenNames.PDF_VIEWER, { url, name: item?.attachments?.[0]?.name });
                        }
                    }}
                    onLongPress={longPressed}
                    disabled={disableBlur}
                >
                    {(isSent && item?.forwardedFrom) &&
                        <View style={[styles.forwarded, {
                            borderBottomColor: isSent ? colors.blue : colors.borderGray2,
                            backgroundColor: isSent ? colors.primary : colors.offwhite2
                        }]}>
                            <Forward style={{ paddingHorizontal: wp(2) }} />
                        </View>
                    }
                    {pdfFile ? (
                        <View style={item?.forwardedFrom ? styles.forwardedCard : styles.card}>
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
                                        console.error("Error loading PDF:", error);
                                    }}
                                    singlePage
                                    style={{ flex: 1 }}
                                    fitPolicy={0}
                                    trustAllCerts={false}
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
                                <View style={{ paddingHorizontal: hp(1), paddingBottom: hp(1) }}>
                                    <MessageFooter members={members} item={item} isSender={!isSent} />
                                </View>
                            </LinearGradient>
                        </View>
                    ) : (
                        <View style={item?.forwardedFrom ? styles.forwardedCard : styles.card}>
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
                                            color={isSent ? colors.white : colors.gray}
                                        />
                                        <View style={{ marginLeft: wp(1.5) }}>
                                            <AppText
                                                style={{ fontSize: getFontSize(14) }}
                                                color={isSent ? colors.white : colors.black}
                                            >
                                                {item?.text || 'File'}
                                            </AppText>
                                        </View>
                                    </View>
                                </View>
                                <View style={{ paddingHorizontal: hp(1), paddingBottom: hp(1) }}>

                                    <MessageFooter members={members} item={item} isSender={!isSent} />
                                </View>
                            </LinearGradient>
                        </View>
                    )}
                </Pressable>
            </View>
            <Modal
                visible={showDocViewModal}
                transparent
                animationType="fade"
                onRequestClose={() => setShowDocViewModal(false)}
            >

                <View style={styles.modalContainer}>
                    <View style={globalStyles.rowJustify}>
                        <View />

                    </View>
                </View>

            </Modal>
        </View>

    );
};

export default DocumentFile;

const styles = StyleSheet.create({
    card: {
        width: wp(70),
        borderRadius: hp(1.2),
        overflow: 'hidden',
        justifyContent: "space-between",
    },
    forwardedCard: {
        width: wp(70),
        borderRadius: hp(1.2),
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
        overflow: 'hidden',
        justifyContent: "space-between",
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
    forwarded: {
        height: hp(3),
        justifyContent: 'center',
        borderTopLeftRadius: hp(1.2),
        borderTopRightRadius: hp(1.2),
        borderBottomWidth: 1,
    },
    gradient: {
        flex: 1,
        justifyContent: 'space-between',
    },
    bottomRight: {
        position: 'absolute',
        bottom: hp(0.7),
        right: wp(2),
        gap: wp(2),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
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
    modalContainer: {
        width: "100%",
        minHeight: "100%",
        padding: wp(5),
        borderRadius: hp(2),
        backgroundColor: colors.white,
        alignItems: "center",
        justifyContent: "center",

        // shadow
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
});
