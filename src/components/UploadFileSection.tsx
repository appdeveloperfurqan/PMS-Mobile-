import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { AppButton, AppText, Pressable } from "@/core";
import { colors, hp, wp } from "@/theme";
import { Variant } from "@/core/AppText";
import { UploadFile, CrossGray, FileICon } from "@/assets/svg";
import globalStyles from "@/styles/globalStyles";
import { generatePresignedPutUrl, selectDocument, truncateText, uploadFileToS3WithPut } from "@/utilities/helperFunctions";

interface UploadedFile {
    filename: string;
    size: string;
}
interface UploadFileSectionProps {
    error?: string
}
const UploadFileSection: React.FC<UploadFileSectionProps> = ({ error }) => {
    const [selectedFiles, setSelectedFiles] = useState<UploadedFile[]>([]);

    const handleSelectDocument = async () => {
        const result = await selectDocument();
        if (result) setSelectedFiles((prevFiles) => [...prevFiles, ...result]);

    };

    const handleRemoveFile = (index: number) => {
        setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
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
                            <AppText variant={Variant.body}>{truncateText(file.filename, 25)}</AppText>
                            <AppText color={colors.textGray} variant={Variant.caption}>
                                {file.size}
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
        height: hp(4.5),
        marginTop: hp(1),
    },
    fileCard: {
        borderWidth: 1,
        borderColor: colors.borderGray,
        borderRadius: wp(4),
        padding: wp(3),
        marginBottom: hp(1),
        ...globalStyles.rowJustify,
    },
});

export default UploadFileSection;
