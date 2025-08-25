import React from "react";
import { View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { AppText, Pressable } from "@/core";
import { Variant } from "@/core/AppText";
import { CalendarGray, CheckGray, CheckGreen, ClockGray, DelBlack, EditBlack, SprintIcon, UserGray } from "@/assets/svg";
import TagCard from "@/components/projectDetails/TagCard";
import InfoRow from "@/components/InfoRow";
import ProgressBar from "@/components/ProgressBar";

const TaskDetail = () => {
  const navigation = useNavigation<any>();

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={globalStyles.flexRowGap}>
            <Pressable onPress={() => navigation.goBack()}>
              <VectorIcons
                name={iconLibName.Ionicons}
                iconName="chevron-back"
                size={wp(6)}
                color={colors.gray}
              />
            </Pressable>
            <AppText
              color={colors.black}
              variant={Variant.regularFontSemiBold}
            >
              Task Details
            </AppText>
          </View>
          <View style={globalStyles.flexRowGap}>
            <EditBlack height={20} width={20} />
            <DelBlack height={20} width={20} />
          </View>
        </View>

        {/* Title */}
        <AppText
          variant={Variant.regularFontSemiBold}
          style={styles.taskTitle}
          color={colors.black}
        >
          Implement user authentication API
        </AppText>

        {/* Tags */}
        <View style={globalStyles.flexRowGap}>
          <TagCard label="High" bgColor={colors.lightRed} textColor={colors.red} />
          <TagCard label="Backend" bgColor={colors.lightBlue} textColor={colors.blue} />
        </View>

        {/* Description */}
        <AppText color={colors.textGray} variant={Variant.body}>
          Create secure login/register endpoints with JWT tokens
        </AppText>
        <View style={styles.descriptionRow}>
          <CheckGray height={wp(4)} width={wp(4)} />
          <AppText variant={Variant.caption}>E-commerce Platform Development</AppText>
        </View>˝
        <View style={{ gap: wp(3), marginVertical: hp(1) }}>

          <InfoRow icon={UserGray} label={'assignee'} />
          <InfoRow icon={CalendarGray} label={'date'} />
          <InfoRow icon={ClockGray} label={'hours'} />
          <InfoRow icon={SprintIcon} label={'sprint'} />
        </View>

        <ProgressBar progress={65} />
        <View style={{ gap: wp(2), marginTop: hp(2) }}>

          <View style={globalStyles.flexRowGap}>
            <CheckGreen height={wp(4)} width={wp(4)} />
            <AppText color={colors.green} variant={Variant.caption}>
              Set up JWT middleware
            </AppText>
          </View>
          {
            [1, 2, 3].map((i) => (
              <View style={globalStyles.flexRowGap}>
                <CheckGray height={wp(4)} width={wp(4)} />
                <AppText color={colors.black} variant={Variant.caption}>
                  Set up JWT middleware
                </AppText>
              </View>
            ))
          }
        </View>

      </View>
    </AppWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 8,
  },
  taskTitle: {
    marginTop: 10,
    marginBottom: 5,
  },
  descriptionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp(2),
    marginVertical: hp(0.5),
  },
});

export default TaskDetail;
