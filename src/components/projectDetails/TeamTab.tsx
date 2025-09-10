import React from "react";
import { FlatList, StyleSheet, View, Image } from "react-native";
import { AppText, Pressable, Scrollable } from "@/core";
import { colors, wp, hp } from "@/theme";
import { Variant } from "@/core/AppText";
import images from "@/assets/images";
import globalStyles from "@/styles/globalStyles";
import TagCard from "./TagCard";
import moment from "moment";

type MemberCardProps = {
  avatar?: string;
  name?: string;
  role?: string;
  status?: string;
  joinDate?: string;
  allocation?: string;
  duration?: number;
  showTag?: boolean;
  onPress?: () => void;
};

/** 🔄 Reusable card for Team member / PM / Client */
const MemberCard: React.FC<MemberCardProps> = ({
  avatar,
  name,
  role,
  status,
  joinDate,
  allocation,
  duration,
  showTag,
  onPress,
}) => (
  <Pressable onPress={onPress}>
    <View style={styles.card}>
      <View style={styles.row}>
        <Image
          source={avatar ? { uri: avatar } : images.profilePlaceholder}
          style={styles.image}
        />
        <View style={styles.textContainer}>
          <View style={globalStyles.flexRowGap}>
            <AppText color={colors.black} variant={Variant.body}>
              {name || "Unnamed"}
            </AppText>
            {showTag && (
              <TagCard
                label="Lead"
                bgColor={colors.lightBlue}
                textColor={colors.blue}
              />
            )}
          </View>
          <AppText variant={Variant.caption} color={colors.textGray}>
            {role || "—"}
          </AppText>
        </View>

        <View style={styles.timeContainer}>
          {allocation && (
            <AppText variant={Variant.smallCaption}>{allocation}</AppText>
          )}
          {duration ? (
            <AppText color={colors.textGray} variant={Variant.smallCaption}>
              {duration} days
            </AppText>
          ) : joinDate ? (
            <AppText color={colors.textGray} variant={Variant.smallCaption}>
              {moment(joinDate).format("MMM D, YYYY")}
            </AppText>
          ) : status ? (
            <AppText color={colors.textGray} variant={Variant.smallCaption}>
              {status}
            </AppText>
          ) : null}
        </View>
      </View>
    </View>
  </Pressable>
);

const TeamTab = ({ project, onPress }: { project: any; onPress: (p: any) => void }) => {
  const assignedTeam = project?.assignedTeam || [];
  const assignedPM = project?.assignedPM;
  const client = project?.client;

  return (
    <Scrollable containerStyle={styles.container}>
      {/* Section: Team Members */}
      <AppText variant={Variant.regularFontSemiBold}>
        {project?.title || "Team Assignments"}
      </AppText>
      <AppText color={colors.textGray} variant={Variant.body}>
        Team members assigned to this project with their roles and time allocation
      </AppText>

      <FlatList
        data={assignedTeam}
        renderItem={({ item }) => (
          <MemberCard
            avatar={item?.userId?.avatar}
            name={item?.userId?.name}
            role={item?.userId?.role}
            allocation={item?.allocation}
            duration={item?.duration || 60}
            showTag={!!item?.tag}
            onPress={() => onPress?.(item)}
          />
        )}
        keyExtractor={(item) => item?.userId?._id || item?._id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Section: Project Manager */}
      {assignedPM && (
        <>
          <AppText style={styles.sectionTitle} variant={Variant.regularFontSemiBold}>
            Project Manager
          </AppText>
          <AppText color={colors.textGray} variant={Variant.body}>
            The manager responsible for this project
          </AppText>
          <View style={{ marginTop: hp(1) }}>
            <MemberCard
              avatar={assignedPM?.avatar}
              name={assignedPM?.name}
              role={assignedPM?.role}
              status={assignedPM?.status}
              joinDate={assignedPM?.joinDate}
              showTag={!!project?.tag}
            />
          </View>
        </>
      )}

      {/* Section: Client */}
      {client && (
        <>
          <AppText style={styles.sectionTitle} variant={Variant.regularFontSemiBold}>
            Client
          </AppText>
          <AppText color={colors.textGray} variant={Variant.body}>
            The client associated with this project
          </AppText>
          <View style={{ marginTop: hp(1) }}>
            <MemberCard
              avatar={client?.avatar}
              name={client?.name}
              role={client?.role}
              status={client?.status}
              joinDate={client?.joinDate}
              showTag={!!project?.tag}
            />
          </View>
        </>
      )}
    </Scrollable>
  );
};

export default TeamTab;

const styles = StyleSheet.create({
  container: {
    paddingVertical: hp(2),
  },
  card: {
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
    gap: hp(0.5),
  },
  timeContainer: {
    justifyContent: "space-between",
    height: hp(4),
    alignItems: "flex-end",
  },
  listContainer: {
    gap: hp(1),
    marginTop: hp(2),
  },
  sectionTitle: {
    marginTop: hp(2),
  },
});
