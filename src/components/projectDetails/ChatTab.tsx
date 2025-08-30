import React from "react";
import { FlatList, StyleSheet, View, Image, TextInput } from "react-native";
import { AppText, Pressable, Scrollable } from "@/core";
import { colors, wp, hp } from "@/theme";
import { Variant } from "@/core/AppText";
import images from "@/assets/images";
import { image1, image4 } from "@/utilities/dummyData";
import globalStyles from "@/styles/globalStyles";
import TagCard from "./TagCard";
import { SearchIcon } from "@/assets/svg";
import { getLastMessage, truncateText } from "@/utilities/helperFunctions";
import { useGetProjectsChatsQuery } from "@/services/apis/projectsSlice";
import { useSelector } from "react-redux";
import EmptyList from "@/core/EmptyList";
import CustomeLoader from "@/core/CustomeLoader";
import moment from "moment";

const teamsData = [
    {
        name: "E-commerce Team C",
        photo: image4,
        projectName: "E-commerce Platform Development",
        time: "full-day",
        days: 60,
        lastSender: "John Doe",
        lastMessage: "Hello, can you provide more details about the project?",
    },
    {
        name: "E-commerce Team C",
        photo: image1,
        projectName: "E-commerce Platform Development",
        time: "full-day",
        days: 60,
        lastSender: "John Doe",
        lastMessage: "Hello, can you provide more details about the project?",
    },

];

const ChatTab = ({
    project,
    onPress,
}: {
    project: any;
    onPress: (p: any) => void;
}) => {
    const userInfo = useSelector((state: any) => state.auth.userInfo);
    const { data, isLoading, } = useGetProjectsChatsQuery(
        { projectId: project?._id, userId: userInfo?.id },
        { refetchOnMountOrArgChange: true }
    );

    const renderItem = ({ item }: any) => (
        <Pressable onPress={() => {}}>
            <View style={styles.item}>
                <View style={styles.row}>
                    <Image
                        source={item?.photo ? { uri: item.photo } : images.profilePlaceholder}
                        style={styles.image}
                    />
                    <View style={styles.textContainer}>
                        <View style={globalStyles.flexRowGap}>
                            <AppText color={colors.black} variant={Variant.body}>
                                {item?.name}
                            </AppText>

                        </View>
                        <AppText variant={Variant.smallCaption} color={colors.textGray}>
                            {project?.name}
                        </AppText>
                        {item?.lastMessage &&
                            <AppText variant={Variant.smallCaption} color={colors.textGray}>
                                <AppText variant={Variant.smallCaption} color={colors.black}>
                                    {item?.lastMessage?.sender?.name}: {" "}
                                </AppText>
                                {truncateText(getLastMessage(item?.lastMessage), 25)}
                            </AppText>
                        }
                    </View>
                    <View style={styles.timeContainer}>

                        <AppText color={colors.textGray} variant={Variant.smallCaption}>
                            {moment(item?.lastMessageSentAt).fromNow()}
                        </AppText>
                    </View>
                </View>
            </View>
        </Pressable>
    );

    return (
        <View style={styles.container}>
            {/* Title */}
            <AppText variant={Variant.regularFontSemiBold}>
                {project?.title || "Project Chats"}
            </AppText>
            <View style={styles.searchContainer}>
                <View style={globalStyles.flexRowGap}>
                    <SearchIcon height={wp(5)} width={wp(5)} />
                    <TextInput
                        autoCapitalize="sentences"
                        placeholder="Search chats..."
                        style={styles.input}
                        placeholderTextColor={colors.grayOverlay}
                    />
                </View>

            </View>
            <View style={{ flex: 1 }}>
                {isLoading ?
                    <View style={{ flex: 1 }}>
                        <CustomeLoader />
                    </View> :
                    <FlatList
                        data={data?.data || []}
                        renderItem={renderItem}
                        keyExtractor={(item, index) => `${item.name}-${index}`}
                        contentContainerStyle={{ gap: hp(1), marginTop: hp(2) }}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={() => <EmptyList title="No Chats Found" />}
                    />
                }
            </View>
        </View>
    );
};

export default ChatTab;

const styles = StyleSheet.create({
    container: {
        paddingVertical: hp(2),
        flex: 1
    },
    item: {
        padding: hp(1.5),
        borderRadius: wp(4),
        borderWidth: 1,
        borderColor: colors.borderGray2,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
    },
    image: {
        width: hp(5),
        height: hp(5),
        borderRadius: hp(2.5),
    },
    textContainer: {
        paddingHorizontal: wp(2),
        flex: 1,
    },
    timeContainer: {
        justifyContent: "space-between",
        height: hp(6),
    },
    searchContainer: {
        marginTop: hp(1),
        padding: hp(1.5),
        borderWidth: 1,
        borderColor: colors.borderGray,
        borderRadius: wp(2),
        ...globalStyles.rowJustify,
    },
});
