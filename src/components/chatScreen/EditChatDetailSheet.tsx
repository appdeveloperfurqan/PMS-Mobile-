import { StyleSheet, View } from "react-native";
import React from "react";
import { AppButton, AppInputField, AppText } from "@/core";
import { Variant } from "@/core/AppText";
import { colors, hp, wp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { editChatDetailProps } from "@/navigation/types";

const EditChatDetailSheet: React.FC<editChatDetailProps> = ({
  field,
  value,
  onChange,
  onSave,
  onClose,
  loading,
}) => {
  if (!field) return null;

  return (
    <View style={styles.container}>

      <View>
        <View style={styles.header}>
          <AppText variant={Variant.regularFontSemiBold}>
            {`Edit ${field === "name" ? "Chat Name" : "description"}`}
          </AppText>
        </View>

        <AppInputField
          placeholder={field === "name" ? "Enter chat name" : "Enter description"}
          value={value}
          onChangeText={onChange}
          style={styles.inputStyle}
        />
      </View>

      <View style={globalStyles.rowJustify}>
        <AppButton
          text={"Cancel"}
          secondary
          onPress={onClose}
          style={styles.buttonStyle}
        />
        <AppButton
          text={"Update"}
          onPress={onSave}
          isLoading={loading}
          style={styles.buttonStyle}
        />
      </View>
    </View>
  );
}

export default EditChatDetailSheet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp(4),
    justifyContent: 'space-between'
  },
  inputStyle: {
    marginTop: hp(1.5),
  },
  header: {
    borderColor: colors.grayE7,
    borderBottomWidth: 1,
    paddingVertical: hp(1),
  },
  buttonStyle: {
    width: wp(44)
  }
})