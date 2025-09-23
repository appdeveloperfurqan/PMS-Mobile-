import React from "react";
import { View, Image, StyleSheet } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useSelector, useDispatch } from "react-redux";

import { colors, hp, wp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { AppText, Pressable } from "@/core";
import { Variant } from "@/core/AppText";
import TagCard from "@/components/projectDetails/TagCard";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { screenNames } from "@/navigation/screenNames";
import { removeUser } from "@/store/selectUsers";
import { Member } from "@/screens/mainScreens/addMember";
import { TeamGray, TeamIcon } from "@/assets/svg";

type RootStackParamList = {
    AddProject: undefined;
    ProjectDetailScreen: { id: string };
};

interface AddMembersSectionProps {
    title?: string;
    buttonLabel?: string;
    chatType?: any;
}

const AddMembersSection: React.FC<AddMembersSectionProps> = ({
    title = "Add Members",
    buttonLabel = "Select Members",
    chatType,
}) => {
    console.log("filters:::::::::", chatType)
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const dispatch = useDispatch();
    const selectedUsers = useSelector((state: any) => state.selectUsers.users);

    const handleRemoveUser = (id: number) => dispatch(removeUser(id));

    return (
        <>
            {/* Section Title */}
            <AppText variant={Variant.bodyMedium} style={globalStyles.label}>
                {title}
            </AppText>


            <Pressable
                onPress={() => navigation.navigate(screenNames.ADD_MEMBER, { chatType })}
                style={[globalStyles.inputWrapper, { justifyContent: "flex-start", gap: wp(1) }]}
            >
                <TeamGray height={wp(4.5)} width={wp(4.5)} />
                <AppText color={colors.black_3}>{"buttonLabel"}</AppText>

            </Pressable>


            <View style={styles.membersContainer}>
                {selectedUsers?.map((user: Member) => (
                    <View key={user.id} style={styles.memberChip}>
                        <Image source={{ uri: user?.avatar }} style={styles.avatar} />
                        <AppText color={colors.primary}>{user.name}</AppText>
                        <Pressable onPress={() => handleRemoveUser(user.id)}>
                            <VectorIcons
                                name={iconLibName.Ionicons}
                                color={colors.primary}
                                size={wp(4)}
                                iconName="close"
                            />
                        </Pressable>
                    </View>
                ))}
            </View>
        </>
    );
};

export default AddMembersSection;

const styles = StyleSheet.create({
    membersContainer: {
        ...globalStyles.flexRowWrap,
        marginTop: hp(1),
    },
    memberChip: {
        paddingHorizontal: wp(2.5),
        paddingVertical: hp(0.4),
        borderRadius: wp(1.5),
        marginRight: wp(1.5),
        marginBottom: hp(0.8),
        borderWidth: 1,
        borderColor: colors.primary,
        backgroundColor: colors.lightBlue,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: wp(2),
    },
    avatar: {
        width: wp(3),
        height: wp(3),
        borderRadius: wp(3),
        backgroundColor: colors.offwhite2,
    },
});
