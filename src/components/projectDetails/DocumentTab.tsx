import React from "react";
import { StyleSheet, View } from "react-native";
import { AppButton, AppText, Scrollable } from "@/core";
import { colors, getFontSize, hp, wp } from "@/theme";
import { Variant } from "@/core/AppText";
import globalStyles from "@/styles/globalStyles";
import { fonts } from "@/assets/fonts";

interface DocumentTabProps {
    project: any;
    onPress: (item: any) => void;
}

const DocumentTab: React.FC<DocumentTabProps> = ({ project }) => {
    return (
        <Scrollable containerStyle={styles.container}>
            {/* Title */}
            <View style={globalStyles.rowJustify}>
                <View>
                    <AppText variant={Variant.regularFontSemiBold}>
                        {project?.title || "Project Documents"}
                    </AppText>
                    <AppText color={colors.textGray} variant={Variant.body}>
                        Uploaded files and documentation
                    </AppText>
                </View>
                <AppButton text="Upload" onPress={() => { }} style={{ height: hp(3.5), width: wp(22) }} textStyle={{ fontFamily: fonts.regular, fontSize: getFontSize(12) }} />
            </View>
        </Scrollable>
    );
};

export default DocumentTab;

const styles = StyleSheet.create({
    container: {
        paddingVertical: hp(2),
    },
});
