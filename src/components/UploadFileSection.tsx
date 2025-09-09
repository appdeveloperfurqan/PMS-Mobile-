import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { AppButton, AppText, Pressable } from "@/core";
import { colors, getFontSize, hp, wp } from "@/theme";
import { Variant } from "@/core/AppText";
import { UploadFile, CrossGray, FileICon } from "@/assets/svg";
import globalStyles from "@/styles/globalStyles";
import { selectDocument, truncateText } from "@/utilities/helperFunctions";

interface UploadedFile {
    fileName: string;
    fileSize: string;
}

interface UploadFileSectionProps {
    error?: string;
    onChange?: (files: UploadedFile[]) => void;
}
const UploadFileSection: React.FC<UploadFileSectionProps> = ({ onChange, error }) => {
    console.log("error", error)
    const [selectedFiles, setSelectedFiles] = useState<UploadedFile[]>([]);

    const handleSelectDocument = async () => {
        const result = await selectDocument();
        if (result?.length) {
            const updatedFiles = [...selectedFiles, ...result];
            setSelectedFiles(updatedFiles);
            onChange?.(updatedFiles);
        }
    };

    const handleRemoveFile = (index: number) => {
        const updatedFiles = selectedFiles.filter((_, i) => i !== index);
        setSelectedFiles(updatedFiles);
        onChange?.(updatedFiles); // ✅ Also update parent after removal
    };

    return (
        <View style={styles.container}>
            <AppText variant={Variant.bodyMedium} style={globalStyles.label}>
                Upload Documents
            </AppText>

            <Pressable onPress={handleSelectDocument} style={styles.uploadContainer}>
                <UploadFile height={wp(8)} width={wp(8)} />
                <AppButton text="Browse File" style={styles.browseButton} secondary disabled />
            </Pressable>

            {selectedFiles.map((file, index) => (
                <View key={index} style={styles.fileCard}>
                    <View style={globalStyles.flexRowGap}>
                        <FileICon height={wp(8)} width={wp(8)} />
                        <View>
                            <AppText variant={Variant.body}>
                                {truncateText(file.fileName, 25)}
                            </AppText>
                            <AppText color={colors.textGray} variant={Variant.caption}>
                                {file.fileSize}
                            </AppText>
                        </View>
                    </View>

                    <Pressable onPress={() => handleRemoveFile(index)}>
                        <CrossGray height={wp(6)} width={wp(6)} />
                    </Pressable>
                </View>
            ))}

            {error && <AppText style={styles.errorText}>{error}</AppText>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: hp(1),
    },
    uploadContainer: {
        borderWidth: 1,
        borderRadius: wp(2),
        borderStyle: "dashed",
        borderColor: colors.primary,
        height: hp(16),
        alignItems: "center",
        justifyContent: "center",
        marginBottom: hp(1),
    },
    browseButton: {
        width: wp(30),
        height: hp(4),
        marginTop: hp(1),
        backgroundColor: "transparent"
    },
    fileCard: {
        borderWidth: 1,
        borderColor: colors.borderGray,
        borderRadius: wp(4),
        padding: wp(3),
        marginBottom: hp(1),
        ...globalStyles.rowJustify,
    },
    errorText: {
        color: colors.red,
        fontSize: getFontSize(12),
        marginTop: hp(1.5),
        marginLeft: wp(0.5),
    },
});

export default UploadFileSection;
