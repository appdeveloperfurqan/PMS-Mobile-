import React from "react";
import { View, FlatList, StyleSheet, Image } from "react-native";
import { AppText } from "@/core";
import { Variant } from "@/core/AppText";
import { ReactionSheetProps } from "@/navigation/types";
import globalStyles from "@/styles/globalStyles";
import { colors, hp, wp } from "@/theme";

const ReactionSheet: React.FC<ReactionSheetProps> = ({ data }) => {

  const renderHeader = () => {
    const count = data?.length || 0;
    const label = count === 1 ? "Reaction" : "Reactions";

    return (
      <View style={styles.headerStyle}>
        <AppText variant={Variant.bodybold}>
          {count} {label}
        </AppText>
      </View>
    )
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item, i) => i.toString()}
      ListHeaderComponent={renderHeader}
      contentContainerStyle={{ paddingHorizontal: wp(4) }}
      renderItem={({ item }) => (
        <View style={styles.userRow}>
          <View style={globalStyles.flexRowGap}>
            <Image source={{ uri: item?.dp }} style={styles.imageStyle} />
            <AppText variant={Variant.bodyMedium} style={{ width: wp(70) }}>
              {item.name}
            </AppText>
          </View>
          <AppText variant={Variant.bodyMedium}>
            {item.emoji}
          </AppText>
        </View>
      )}
    />
  )
}

export default ReactionSheet

const styles = StyleSheet.create({
  headerStyle: {
    borderBottomWidth: 1,
    borderBottomColor: colors.borderGray,
    paddingBottom: hp(.8),
    marginBottom: hp(1)
  },
  imageStyle: {
    height: wp(6),
    width: wp(6),
    borderRadius: wp(6 / 2)
  },
  userRow: {
    ...globalStyles.rowJustify,
    marginTop: hp(1)
  }
})