import { View, StyleSheet, Linking, Pressable } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Pdf from 'react-native-pdf';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { AppText } from '@/core';
import images from '@/assets/images';
import { colors, getFontSize, hp, wp } from '@/theme';

interface DocumentFileProps {
    item: {
        mediaUrl: string[];
        text?: string;
        timestamp?: string | number;
    };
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
    const pdfFile = isPDF(item?.mediaUrl?.[0]);
    const isSent = !myMsgs;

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
            onPress={() => openPDFInBrowser(item?.mediaUrl?.[0])}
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
                            source={images.samplePdf}
                            onError={(error) => {
                                console.error(error);
                            }}
                            singlePage
                            style={{ flex: 1 }}
                            fitPolicy={0}
                        />
                    </View>

                    <LinearGradient
                        colors={isSent ? ['#2C4957', '#16252C'] : ['#454545', '#222222']}
                        style={styles.gradient}
                    >
                        <View style={styles.txtContainer}>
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
                                        color={colors.white}
                                    >
                                        {item?.text}
                                    </AppText>
                                </View>
                            </View>
                        </View>

                        <View style={styles.bottomRight}>
                            <AppText variant="caption" color={colors.gray}>
                                {/* {formatTimeAMPM(item?.timestamp)} */}
                                12:00
                            </AppText>
                            <VectorIcons name={iconLibName.Ionicons} iconName="ios-checkmark-circle" size={20} color={colors.primary} />
                        </View>
                    </LinearGradient>
                </View>
            ) : (
                <View style={styles.secondCard}>
                    <LinearGradient
                        colors={isSent ? ['#2C4957', '#16252C'] : ['#454545', '#222222']}
                        style={styles.gradient}
                    >
                        <View style={styles.txtContainer}>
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
                                        color={colors.white}
                                    >
                                        {item?.text}
                                    </AppText>
                                </View>
                            </View>
                        </View>

                        <View style={styles.bottomRight}>
                            <AppText variant="caption" color={colors.gray}>
                                {/* {formatTimeAMPM(item?.timestamp)} */}
                                12:00
                            </AppText>
                            <VectorIcons name={iconLibName.Ionicons} iconName="ios-checkmark-circle" size={20} color={colors.primary} />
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
        borderRadius: hp(1.2),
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
        right: wp(3),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: wp(14.5),
    },
    tickIcon: {
        width: hp(2.1),
        height: hp(1.5),
        resizeMode: 'contain',
    },
    txtContainer: {
        backgroundColor: '#00000026',
        height: hp(7.5),
        paddingHorizontal: wp(2),
    },
});
