import React, { useRef, useCallback } from "react";
import { View, Image, StyleSheet } from "react-native";
import AppText, { Variant } from "@/core/AppText";
import Pressable from "@/core/Pressable";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { RbSheetComponet } from "@/core";
import { showToast, toastTypes } from "@/utilities/toastConfig";
import { CameraIcon, EditIcon, GalleryIcon, UploadIcon, User, } from "@/assets/svg";
import { colors, getFontSize, hp, wp } from "@/theme";
import { openCamera, openGallery, uploadFileToS3WithPut } from "@/utilities/helperFunctions";
import globalStyles from "@/styles/globalStyles";
import { useSelector } from "react-redux";

type MediaType = {
    path: string;
    [key: string]: any;
};

interface UploadProductProps {
    value?: MediaType | null;
    onChange: (image: MediaType | null) => void;
    error?: string;
}
const mediaOptions = [
    { icon: <CameraIcon />, title: 'Camera' },
    { icon: <GalleryIcon />, title: 'Library' },
];
const UploadImage: React.FC<UploadProductProps> = ({
    value = null,
    onChange,
    error,
}) => {
    const sheetRef = useRef<any>(null);
    const token = useSelector((state: any) => state.auth.token)
    const openMediaSheet = useCallback(() => {
        if (value) {
            showToast("Only 1 image allowed", "Error", toastTypes.error);
        } else {
            sheetRef.current?.open();
        }
    }, [value]);

    const handleImageSelect = useCallback(
        async (source: "camera" | "gallery") => {
            try {
                const options = { multiple: false };
                const result =
                    source === "camera"
                        ? await openCamera(options)
                        : await openGallery(options);

                if (!result) return;

                const image = Array.isArray(result) ? result[0] : result;
                if (image?.path) {
                    onChange(image);
                }

                sheetRef.current?.close();
            } catch (err) {
                console.log("Image selection error:", err);
            }
        },
        [onChange]
    );

    const handleRemoveImage = useCallback(() => {
        onChange(null);
    }, [onChange]);
    return (
        <View style={{ marginVertical: hp(2) }}>

            <Pressable style={globalStyles.avatarContainer} onPress={openMediaSheet}>

                {value ?
                    <>
                        <Image source={{ uri: value?.path }} style={styles.image} />
                        <Pressable onPress={handleRemoveImage} style={styles.crossIcon}>
                            <VectorIcons
                                iconName="circle-with-cross"
                                name={iconLibName.Entypo}
                                size={wp(5)}
                                color={colors.red}
                            />
                        </Pressable>
                    </> :
                    <>
                        <User height={hp(6)} width={hp(6)} />
                        <View style={globalStyles.editIconContainer}>
                            <EditIcon height={hp(2)} width={hp(2)} />
                        </View>
                    </>
                }
            </Pressable>

            {error && <AppText style={styles.errorText}>{error}</AppText>}

            <RbSheetComponet ref={sheetRef} height={hp(20)}>
                <View style={[globalStyles.flexRowGap, { padding: hp(2), gap: wp(15), alignSelf: "center" }]}>
                    {mediaOptions.map((option, index) => (
                        <Pressable
                            key={index}
                            style={{ alignItems: "center" }}
                            onPress={() =>
                                handleImageSelect(
                                    option.title === "Camera" ? "camera" : "gallery"
                                )
                            }
                        >
                            <View style={styles.icon}> {option.icon}</View>
                            <AppText style={styles.buttonTitle}> {option.title}</AppText>
                        </Pressable>
                    ))}
                </View>
            </RbSheetComponet>
        </View>
    );
};

export default UploadImage;

const styles = StyleSheet.create({
    buttonContainer: {
        width: "100%",
        height: hp(5.6),
        borderWidth: 1,
        borderColor: colors.primary,
        backgroundColor: colors.lightGreen,
        borderRadius: hp(1.5),
        ...globalStyles.center,
    },
    imageWrapper: {
        position: "relative",
        marginTop: hp(1.5),
    },
    image: {
        width: wp(20),
        height: wp(20),
        borderRadius: wp(40),
    },
    crossIcon: {
        position: "absolute",
        top: 0,
        right: 0,
        backgroundColor: colors.white,
        borderRadius: wp(20),
        padding: 2,
    },
    errorText: {
        color: colors.red,
        fontSize: getFontSize(12),
        marginTop: hp(1.5),
        marginLeft: wp(0.5),
    },
    buttonTitle: {
        fontSize: getFontSize(13),
        textAlign: "center",
    },
    icon: {
        backgroundColor: colors.blue,
        height: hp(6),
        width: hp(6),
        alignItems: "center",
        justifyContent: "center",
        borderRadius: hp(5),
        marginBottom: hp(1),
    },
});
