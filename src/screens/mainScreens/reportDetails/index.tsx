import React from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors, wp, hp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { AppText, Pressable } from "@/core";
import { Variant } from "@/core/AppText";
import {
  CalendarGray,
  CheckGray,
  CheckGreen,
  ClockGray,
  CrossIcon,
  DelBlack,
  EditBlack,
  PauseIcon,
  SprintIcon,
  TagIcon,
  UserGray,
} from "@/assets/svg";
import TagCard from "@/components/projectDetails/TagCard";
import InfoRow from "@/components/InfoRow";
import { styles } from "./styles";

const ReportDetail = () => {
  const navigation = useNavigation<any>();

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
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
            <AppText color={colors.black} variant={Variant.regularFontSemiBold}>
              Report Details
            </AppText>
          </View>
          <View style={globalStyles.flexRowGap}>
            <EditBlack height={20} width={20} />
            <DelBlack height={20} width={20} />
          </View>
        </View>

        <AppText
          variant={Variant.regularFontSemiBold}
          style={styles.taskTitle}
          color={colors.black}
        >
          Daily Development Report Authentication Module
        </AppText>

        <View style={globalStyles.flexRowGap}>
          <TagCard label="High" bgColor={colors.lightRed} textColor={colors.red} />
          <TagCard label="Backend" bgColor={colors.lightBlue} textColor={colors.blue} />
        </View>

        <AppText color={colors.textGray} variant={Variant.body}>
          Create secure login/register endpoints with JWT tokens
        </AppText>

        <View style={styles.descriptionRow}>
          <CheckGray height={wp(4)} width={wp(4)} />
          <AppText variant={Variant.caption}>E-commerce Platform Development</AppText>
        </View>

        <View style={styles.infoSection}>
          <InfoRow icon={UserGray} label="assignee" />
          <InfoRow icon={CalendarGray} label="date" />
          <InfoRow icon={ClockGray} label="hours" />
          <InfoRow icon={SprintIcon} label="sprint" />
        </View>

        <View style={globalStyles.divider} />

        <AppText style={styles.sectionTitle} color={colors.black} variant={Variant.bodyMedium}>
          Activities (5)
        </AppText>
        <View style={globalStyles.flexRowWrap}>
          {[1, 2, 3, 4, 5].map((item) => (
            <TagCard key={item} label="Fixed Bug #123" bgColor={colors.grayE7} textColor={colors.black} />
          ))}
        </View>

        <AppText style={styles.sectionTitle} color={colors.black} variant={Variant.bodyMedium}>
          Tags
        </AppText>
        <View style={globalStyles.flexRowWrap}>
          <View style={styles.tagIconWrapper}>
            <TagIcon height={wp(5)} width={wp(5)} />
          </View>
          {["Authentication", "Security", "Backend"].map((item) => (
            <TagCard key={item} label={item} textColor={colors.black} borderColor={colors.borderGray} />
          ))}
        </View>

        <View style={styles.statusContainer}>
          <View style={styles.statusOnHold}>
            <PauseIcon height={wp(4)} width={wp(4)} />
            <AppText color={colors.black} variant={Variant.caption}>On Hold</AppText>
          </View>
          <View style={styles.statusComplete}>
            <CheckGreen height={wp(4)} width={wp(4)} />
            <AppText color={colors.green} variant={Variant.caption}>Complete</AppText>
          </View>
          <View style={styles.statusReject}>
            <CrossIcon height={wp(4)} width={wp(4)} />
            <AppText color={colors.red} variant={Variant.caption}>Reject</AppText>
          </View>
        </View>
      </View>
    </AppWrapper>
  );
};

export default ReportDetail;
