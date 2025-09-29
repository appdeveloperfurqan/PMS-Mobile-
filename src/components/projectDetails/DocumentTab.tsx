import React, { useRef } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { AppButton, AppText, Pressable, RbSheetComponet, Scrollable } from "@/core";
import { RbSheetRef } from "@/core/RbSheetComponet";
import { colors, getFontSize, hp, wp } from "@/theme";
import { Variant } from "@/core/AppText";
import globalStyles from "@/styles/globalStyles";
import { fonts } from "@/assets/fonts";
import { DocGray, DownloadCurved, UploadIcon } from "@/assets/svg";
import { image1, image4 } from "@/utilities/dummyData";
import { truncateText } from "@/utilities/helperFunctions";

interface DocumentTabProps {
  data: any;
  onPress: (item: any) => void;
}



const renderItem = ({ item, onPress }: any) => (
  <Pressable onPress={() => onPress?.(item)}>
    <View style={styles.item}>
      <View style={styles.row}>
        <DocGray height={wp(8)} width={wp(8)} />
        <View style={styles.textContainer}>
          <AppText color={colors.black} variant={Variant.body}>
            {item?.name}
          </AppText>
          <AppText variant={Variant.caption} color={colors.textGray}>
            {truncateText(item?.type, 35)}
          </AppText>
        </View>
        <DownloadCurved width={wp(7)} height={wp(7)} />
      </View>
    </View>
  </Pressable>
);

const DocumentTab: React.FC<DocumentTabProps> = ({ data, onPress }) => {
  const pdfViewerSheetRef = useRef<RbSheetRef>(null);
 
  return (
    <Scrollable containerStyle={styles.container}>
      {/* Title */}
      <View style={globalStyles.rowJustify}>
        <View>
          <AppText variant={Variant.regularFontSemiBold}>
            Project Documents
          </AppText>
          <AppText color={colors.textGray} variant={Variant.body}>
            Uploaded files and documentation
          </AppText>
        </View>
        {/* <AppButton
          text="Upload"
          onPress={() => { }}
          style={{
            height: hp(3.5),
            width: wp(22),
            borderRadius: hp(0.5),
          }}
          textStyle={{
            fontFamily: fonts.regular,
            fontSize: getFontSize(12),
          }}
          startIcon={<UploadIcon width={wp(4.5)} height={wp(4.5)} />}
        /> */}
      </View>

      <FlatList
        data={data}
        renderItem={({ item }) => renderItem({ item, onPress: () => onPress?.(item) })}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        contentContainerStyle={{ gap: hp(1), marginTop: hp(2) }}
        showsVerticalScrollIndicator={false}
      />
      <RbSheetComponet height={hp(50)} ref={pdfViewerSheetRef}>
        <View>

        </View>
      </RbSheetComponet>
    </Scrollable>
  );
};

export default DocumentTab;

const styles = StyleSheet.create({
  container: {
    paddingVertical: hp(2),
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
  textContainer: {
    paddingHorizontal: wp(2),
    flex: 1,
    gap: hp(0.5),
  },
});
