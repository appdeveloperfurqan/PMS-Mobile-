import React, { useEffect, useState } from 'react';
import { Image, View } from 'react-native';
import { useNavigation, NavigationProp, useRoute } from '@react-navigation/native';
import AppWrapper from '@/core/AppWrapper';
import { RootStackParamList } from '@/navigation/types';
import { styles } from './styles';
import { AppInputField, AppText, Pressable, Scrollable } from '@/core';
import TagCard from '@/components/projectDetails/TagCard';
import TabHeader from '@/components/TabHeader';
import UploadImage from '@/components/UploadImage';
import globalStyles from '@/styles/globalStyles';
import { Variant } from '@/core/AppText';
import { DelIcon, EditBlack, ImageIcon, LogoutIcon, UsersWhite } from '@/assets/svg';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { colors, wp } from '@/theme';
import images from '@/assets/images';
import LogoutModal from '@/components/LogoutModal';
import ChatMembers, { MemberProps } from '@/components/chat/ChatMembers';
import { useDispatch, useSelector } from 'react-redux';
import { selectUsersBulk } from '@/store/selectUsers';
import { useRemoveChatMemberMutation } from '@/services/apis/chatSlice';
import { screenNames } from '@/navigation/screenNames';

const ChatDetails: React.FC = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const { item } = useRoute<any>().params;
    const [image, setImage] = useState();
    const [showDelModal, setShowDelModal] = useState(false);
    const [showRemoveModal, setShowRemoveModal] = useState(false);
    const [selectedMember, setSelectedMember] = useState()
    const dispatch = useDispatch();
    const userInfo = useSelector((state: any) => state.auth.userInfo);

    const [removeChatMember, { isLoading }] = useRemoveChatMemberMutation();

    useEffect(() => {
        if (item?.members) {
            const updateUsers = item.members
                .map((teamMember: any) => {
                    return {
                        ...teamMember,
                        _id: teamMember.userId,
                    };
                })
            dispatch(selectUsersBulk(updateUsers ?? []));
        }
    }, [item?.members])

    const handleRemove = async (chatId: string, userId: string) => {
        console.log("first, chatId, userId", chatId, userId)
        try {
            const result = await removeChatMember({ chatId, userId }).unwrap();
            setShowRemoveModal(false)
            navigation.navigate(
                screenNames.DRAWER_NAVIGATION,
                {
                    screen: screenNames.Tab_NAVIGATION,
                    params: {
                        screen: screenNames.CHAT,
                        params: {},
                    },
                }
            )
            console.log("✅ Member removed successfully", result);
        } catch (error) {
            console.error("❌ Failed to remove member:", error);
        }
    };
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
                        <AppText variant={Variant.regularFontMedium}>{item.name}</AppText>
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
                <ChatMembers
                    membersCount={4}
                    members={item?.members}
                    onAddMember={() => console.log('Add member')}
                    chatId={item._id}
                    onRemoveMember={(member: MemberProps) => {
                        setSelectedMember(member)
                        setShowRemoveModal(true)
                    }}
                />

                {item?.pastMembers.length > 0 &&
                    <ChatMembers
                        membersCount={4}
                        members={item?.pastMembers}
                        chatId={item._id}
                        isPastMember={true}
                    />
                }

                {/* Delete Chat */}
                {userInfo?.role === 'admin' && <Pressable onPress={() => setShowDelModal(true)} style={styles.deleteChatRow}>
                    <DelIcon height={styles.deleteIcon.height} width={styles.deleteIcon.width} />
                    <AppText color={colors.red} variant={Variant.body}>
                        Delete Chat
                    </AppText>
                </Pressable>}
            </Scrollable>
            <LogoutModal
                label='Delete Chat'
                description='Are you sure you want to delete this chat, All messages will be deleted.'
                isVisible={showDelModal}
                onClose={() => setShowDelModal(false)} buttonText='Delete'
                Icon={<DelIcon height={wp(7)} width={wp(7)} />}
            />
            <LogoutModal
                label='Remove Member'
                description={`Are you sure you want to remove${'\n'} ${selectedMember?.userName} from this chat?`}
                isVisible={showRemoveModal}
                onClose={() => setShowRemoveModal(false)} buttonText='Remove'
                onPress={() => handleRemove(item._id, selectedMember?.userId)}
                Icon={<LogoutIcon height={wp(7)} width={wp(7)} />}
            />

        </AppWrapper>
    );
};

export default ChatDetails;
