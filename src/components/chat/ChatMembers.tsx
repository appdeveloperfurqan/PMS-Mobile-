import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { AppText, Pressable } from '@/core';
import { UsersWhite } from '@/assets/svg';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import { colors, hp, wp } from '@/theme';
import { Variant } from '@/core/AppText';
import globalStyles from '@/styles/globalStyles';
import images from '@/assets/images';
import { useNavigation } from '@react-navigation/native';
import { screenNames } from '@/navigation/screenNames';
import { useSelector } from 'react-redux';

export interface MemberProps {
    userId: string;
    userName: string;
    userRole?: string;
}
interface ChatMembersProps {
    membersCount?: number;
    members?: Array<MemberProps>;
    onAddMember?: () => void;
    chatId: any
    isPastMember:boolean
    onRemoveMember?: (member: MemberProps) => void;
}

const ChatMembers: React.FC<ChatMembersProps> = ({
    membersCount = 0,
    members = [],
    chatId,
    onRemoveMember,
    onAddMember,
    isPastMember
}) => {
    const navigation = useNavigation()
    const userInfo = useSelector((state: any) => state.auth.userInfo);
    return (
        <View style={globalStyles.cardContainer}>
            <AppText color={colors.textGray} variant={Variant.smallCaption}>
                {membersCount} {isPastMember ? 'past members' : 'members'}
            </AppText>

            {(userInfo?.role === 'admin' && !isPastMember) && <Pressable onPress={() => navigation.navigate(screenNames.ADD_MEMBER, { chatMember: true, chatId: chatId })} style={globalStyles.flexRowGap}>
                <View style={styles.addMemberButton} >
                    <UsersWhite height={wp(6)} width={wp(6)} />
                </View>
                <AppText color={colors.black} variant={Variant.body}>
                    Add members
                </AppText>
            </Pressable>
            }

            {members.map((member) => (
                <View key={member.userId} style={styles.memberRow}>
                    <View style={globalStyles.flexRowGap}>
                        <Image source={images.profilePlaceholder} style={styles.memberImage} />
                        <View>
                            <AppText variant={Variant.bodyMedium}>{member.userName}</AppText>
                            <AppText color={colors.textGray} variant={Variant.caption}>
                                {member.userRole}

                            </AppText>
                        </View>
                    </View>
                    <Pressable onPress={() => onRemoveMember?.(member)}>
                        <VectorIcons
                            name={iconLibName.Ionicons}
                            iconName="remove-circle-outline"
                            size={wp(5)}
                            color={styles.removeIcon.color}
                        />
                    </Pressable>
                </View>
            ))}
        </View>
    );
};

export default ChatMembers;

const styles = StyleSheet.create({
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
        height: wp(6),
        width: wp(6),
        color: colors.red,
    },
})
