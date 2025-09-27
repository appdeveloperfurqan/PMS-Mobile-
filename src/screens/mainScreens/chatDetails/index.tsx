import React, { useEffect, useRef, useState } from 'react';
import { Image, View } from 'react-native';
import { useNavigation, NavigationProp, useRoute } from '@react-navigation/native';
import AppWrapper from '@/core/AppWrapper';
import { RootStackParamList } from '@/navigation/types';
import { styles } from './styles';
import { AppInputField, AppText, If, Pressable, RbSheetComponet, Scrollable } from '@/core';
import TagCard from '@/components/projectDetails/TagCard';
import TabHeader from '@/components/TabHeader';
import UploadImage from '@/components/UploadImage';
import globalStyles from '@/styles/globalStyles';
import { Variant } from '@/core/AppText';
import { DelIcon, EditBlack, ImageIcon, LogoutIcon, UsersWhite } from '@/assets/svg';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { colors, hp, wp } from '@/theme';
import images from '@/assets/images';
import LogoutModal from '@/components/LogoutModal';
import ChatMembers, { MemberProps } from '@/components/chat/ChatMembers';
import { useDispatch, useSelector } from 'react-redux';
import { selectUsersBulk } from '@/store/selectUsers';
import { useChatDetailQuery, useRemoveChatMemberMutation, useUpdateChatDetailMutation } from '@/services/apis/chatSlice';
import { screenNames } from '@/navigation/screenNames';
import CustomeLoader from '@/core/CustomeLoader';
import { showToast, toastTypes } from '@/utilities/toastConfig';
import EditChatDetailModal from '@/components/chatScreen/EditChatDetailSheet';
import EditChatDetailSheet from '@/components/chatScreen/EditChatDetailSheet';
import { generatePresignedPutUrl, uploadFileToS3WithPut2 } from '@/utilities/helperFunctions';

const ChatDetails: React.FC = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const { item } = useRoute<any>().params;
    const dispatch = useDispatch();
    const editRef = useRef<any>(null);
    const [showDelModal, setShowDelModal] = useState(false);
    const [showRemoveModal, setShowRemoveModal] = useState(false);
    const [selectedMember, setSelectedMember] = useState()
    const userInfo = useSelector((state: any) => state.auth.userInfo);
    const token = useSelector((state: any) => state.auth.token);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editField, setEditField] = useState<"name" | "description" | null>(null);
    const [editValue, setEditValue] = useState("");
    const [image, setImage] = useState<any>(null)

    const [updateChatDetail, { isLoading: updating }] = useUpdateChatDetailMutation()
    const [removeChatMember, { isLoading: removeLoading }] = useRemoveChatMemberMutation()
    const { data, isLoading, isError, refetch } = useChatDetailQuery({ chatId: item?._id })
    const chatDetail = data?.data

    const openEditModal = (field: "name" | "description", currentValue: string) => {
        setEditField(field)
        setEditValue(currentValue || "")
        editRef.current?.open()
    }

    const handleSave = async () => {
        if (!editField) return;
        try {
            await updateChatDetail({
                chatId: item?._id,
                body: { [editField]: editValue },
            }).unwrap()

            editRef.current?.close()
            showToast(
                "Chat details updated successfully.",
                "Success",
                toastTypes.success
            );
            refetch()
        } catch (err) {
            console.error("Update failed:", err)
        }
    }

    function getFileNameFromPath(path: any): string {
        if (!path) return "unknown";
        // Remove query params if any
        const cleanPath = path.split("?")[0];
        // Take the last segment after `/`
        return cleanPath.substring(cleanPath.lastIndexOf("/") + 1);
    }


    const handleProfilePictureChange = async (file: any) => {
        try {
            if (!file) {
                await updateChatDetail({
                    chatId: item?._id,
                    body: { profilePicture: "" },
                }).unwrap()

                setImage(null)
                showToast("Profile picture removed successfully", "Success", toastTypes.success)
                refetch()
                return
            }

            const fileName = file?.filename || getFileNameFromPath(file?.path)

            const imageData = {
                fileName: fileName,
                fileType: file?.mime || "image/jpeg",
                fileSize: file?.size,
            }

            const { uploadUrl, fileUrl, fileType }: any = await generatePresignedPutUrl(
                imageData,
                token
            )

            if (!uploadUrl || !fileUrl) {
                throw new Error("Failed to generate presigned URL.")
            }

            await uploadFileToS3WithPut2(uploadUrl, file?.path, fileType)

            await updateChatDetail({
                chatId: item?._id,
                body: { profilePicture: fileUrl },
            }).unwrap();

            setImage({ path: fileUrl })
            showToast("Profile picture updated successfully", "Success", toastTypes.success)
            refetch()
        } catch (err) {
            console.error("Failed to update/remove profile picture:", err)
            showToast("Operation failed", "Error", toastTypes.error)
        }
    }

    useEffect(() => {
        if (chatDetail?.members) {
            const updateUsers = chatDetail.members
                .map((teamMember: any) => {
                    return {
                        ...teamMember,
                        _id: teamMember.userId,
                    };
                })
            dispatch(selectUsersBulk(updateUsers ?? []));
        }
    }, [chatDetail?.members])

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
    }

    return (
        <AppWrapper>
            <If
                condition={isLoading}
                elseComp={
                    <Scrollable containerStyle={styles.container}>
                        <TabHeader
                            backButton
                            title="Chat Details"
                            notification={false}
                            leftIcon={<TagCard label="adas" bgColor={styles.tagBg.color} textColor={styles.tagText.color} />}
                        />

                        <View style={styles.centerAlign}>
                            <UploadImage
                                value={
                                    image ||
                                    (chatDetail?.profilePicture
                                        ? { path: chatDetail.profilePicture }
                                        : null)
                                }
                                onChange={handleProfilePictureChange}
                            />

                            <View style={globalStyles.flexRowGap}>
                                <AppText variant={Variant.regularFontMedium}>{chatDetail?.name}</AppText>
                                <Pressable onPress={() => openEditModal("name", chatDetail?.name)}>
                                    <EditBlack height={styles.iconSize.height} width={styles.iconSize.width} />
                                </Pressable>
                            </View>
                        </View>

                        {/* <AppInputField placeholder="Chat Name" wrapperStyle={styles.inputSpacing} /> */}

                        <View style={{ gap: hp(1.2), marginTop: hp(1.6) }}>
                            <View>
                                <AppText variant={Variant.bodyLargeRegular}>Project Name</AppText>
                                <AppText style={styles.chatDescriptionText} variant={Variant.bodyMedium}>
                                    Chat for E-commerce Platform Development
                                </AppText>
                            </View>

                            <View>
                                <View style={globalStyles.rowJustify}>
                                    <AppText variant={Variant.bodyLargeRegular}>Description</AppText>
                                    <Pressable onPress={() => openEditModal("description", chatDetail?.description)}>
                                        <EditBlack height={styles.iconSize.height} width={styles.iconSize.width} />
                                    </Pressable>
                                </View>
                                <AppText style={styles.chatDescriptionText} variant={Variant.bodyMedium}>
                                    {chatDetail?.description}
                                </AppText>
                            </View>

                        </View>


                        {/* <AppInputField placeholder="Project Name" /> */}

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
                            members={chatDetail?.members}
                            onAddMember={() => console.log('Add member')}
                            chatId={chatDetail?._id}
                            onRemoveMember={(member: MemberProps) => {
                                setSelectedMember(member)
                                setShowRemoveModal(true)
                            }}
                        />

                        {chatDetail?.pastMembers.length > 0 &&
                            <ChatMembers
                                membersCount={4}
                                members={chatDetail?.pastMembers}
                                chatId={chatDetail?._id}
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
                }>
                <CustomeLoader />
            </If>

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
                onPress={() => handleRemove(chatDetail._id, selectedMember?.userId)}
                Icon={<LogoutIcon height={wp(7)} width={wp(7)} />}
            />

            <RbSheetComponet ref={editRef} height={hp(30)} bgColor={colors.grayBg}>
                <EditChatDetailSheet
                    field={editField}
                    value={editValue}
                    onChange={setEditValue}
                    onSave={handleSave}
                    loading={updating}
                    onClose={() => editRef.current.close()}
                />
            </RbSheetComponet>


        </AppWrapper>
    );
};

export default ChatDetails;
