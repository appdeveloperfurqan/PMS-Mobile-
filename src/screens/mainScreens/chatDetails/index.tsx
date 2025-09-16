import React, { useState } from 'react';
import { Image, View } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import AppWrapper from '@/core/AppWrapper';
import { RootStackParamList } from '@/navigation/types';
import { styles } from './styles';
import { AppInputField, AppText, Pressable, Scrollable } from '@/core';
import TagCard from '@/components/projectDetails/TagCard';
import TabHeader from '@/components/TabHeader';
import UploadImage from '@/components/UploadImage';
import globalStyles from '@/styles/globalStyles';
import { Variant } from '@/core/AppText';
import { DelIcon, EditBlack, ImageIcon, UsersWhite } from '@/assets/svg';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { colors, wp } from '@/theme';
import images from '@/assets/images';
import LogoutModal from '@/components/LogoutModal';

const ChatDetails: React.FC = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const [image, setImage] = useState();
    const [showDelModal, setShowDelModal] = useState(false);
    return (
        <AppWrapper>
            <Scrollable containerStyle={styles.container}>
                <TabHeader
                    backButton
                    title="Chat Details"
                    notification={false}
                    leftIcon={<TagCard label="adas" bgColor={styles.tagBg.color} textColor={styles.tagText.color} />}
                />

                <View style={styles.centerAlign}>
                    <UploadImage value={image} onChange={setImage} />
                    <View style={globalStyles.flexRowGap}>
                        <AppText variant={Variant.regularFontMedium}>Chat Name</AppText>
                        <Pressable>
                            <EditBlack height={styles.iconSize.height} width={styles.iconSize.width} />
                        </Pressable>
                    </View>
                </View>

                <AppInputField placeholder="Chat Name" wrapperStyle={styles.inputSpacing} />

                <View style={[globalStyles.rowJustify, styles.chatDescriptionContainer]}>
                    <AppText style={styles.chatDescriptionText} variant={Variant.bodyMedium}>
                        Chat for E-commerce Platform Development
                    </AppText>
                    <Pressable>
                        <EditBlack height={styles.iconSize.height} width={styles.iconSize.width} />
                    </Pressable>
                </View>

                <AppInputField placeholder="Project Name" />

                {/* Media Section */}
                <View style={globalStyles.cardContainer}>
                    <View style={globalStyles.rowJustify}>
                        <View style={globalStyles.flexRowGap}>
                            <ImageIcon height={styles.mediaIcon.height} width={styles.mediaIcon.width} />
                            <AppText variant={Variant.captionMedium}>Media, links, and docs</AppText>
                        </View>
                        <View style={globalStyles.flexRowGap}>
                            <AppText color={styles.grayText.color} variant={Variant.captionMedium}>
                                25
                            </AppText>
                            <VectorIcons
                                name={iconLibName.Ionicons}
                                iconName="chevron-forward-outline"
                                size={styles.forwardIcon.size}
                                color={styles.forwardIcon.color}
                            />
                        </View>
                    </View>

                    <View style={[globalStyles.flexRowGap, styles.mediaPreviewContainer]}>
                        {Array(10)
                            .fill(0)
                            .map((_, index) => (
                                <View key={index} style={styles.mediaPreviewBox} />
                            ))}
                    </View>
                </View>

                {/* Members Section */}
                <View style={globalStyles.cardContainer}>
                    <AppText color={colors.textGray} variant={Variant.smallCaption}>
                        4 members
                    </AppText>

                    <View style={globalStyles.flexRowGap}>
                        <Pressable style={styles.addMemberButton}>
                            <UsersWhite height={wp(6)} width={wp(6)} />
                        </Pressable>
                        <AppText color={colors.black} variant={Variant.body}>
                            Add members
                        </AppText>
                    </View>

                    {Array(4)
                        .fill(0)
                        .map((_, index) => (
                            <View key={index} style={styles.memberRow}>
                                <View style={globalStyles.flexRowGap}>
                                    <Image source={images.profilePlaceholder} style={styles.memberImage} />
                                    <View>
                                        <AppText variant={Variant.bodyMedium}>John Doe</AppText>
                                        <AppText color={colors.textGray} variant={Variant.caption}>
                                            John Doe
                                        </AppText>
                                    </View>
                                </View>
                                <VectorIcons
                                    name={iconLibName.Ionicons}
                                    iconName="remove-circle-outline"
                                    size={styles.removeIcon.size}
                                    color={styles.removeIcon.color}
                                />
                            </View>
                        ))}
                </View>

                {/* Delete Chat */}
                <Pressable onPress={() => setShowDelModal(true)} style={styles.deleteChatRow}>
                    <DelIcon height={styles.deleteIcon.height} width={styles.deleteIcon.width} />
                    <AppText color={colors.red} variant={Variant.body}>
                        Delete Chat
                    </AppText>
                </Pressable>
            </Scrollable>
            <LogoutModal
                label='Delete Chat'
                description='Are you sure you want to delete this chat, All messages will be deleted.'
                isVisible={showDelModal}
                onClose={() => setShowDelModal(false)} buttonText='Delete'
                Icon={<DelIcon height={wp(7)} width={wp(7)} />}
            />

        </AppWrapper>
    );
};

export default ChatDetails;
