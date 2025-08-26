import React from "react";
import { View, StyleSheet } from "react-native";
import { wp } from "@/theme"; 
import { colors } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { AppText } from "@/core";
import { Variant } from "@/core/AppText";

type InfoRowProps = {
  icon: React.FC<any>;
  label: string;
  textStyle?: object;
};

const InfoRow: React.FC<InfoRowProps> = ({ icon: Icon, label, textStyle }) => {
  return (
    <View style={styles.iconRow}>
      <Icon height={wp(4)} width={wp(4)} />
      <AppText style={textStyle} color={colors.textGray} variant={Variant.smallCaption}>
        {label}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  iconRow: {
    ...globalStyles.flexRowGap,
    gap: wp(1),
    alignItems: "center",
  },
});

export default InfoRow;
