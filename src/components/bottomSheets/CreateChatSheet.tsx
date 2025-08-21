import React, { useState } from "react";
import { View, Pressable, StyleSheet, Image } from "react-native";
import { openGallery } from "@/utilities/helperFunctions";
import { AppButton, AppText, FormField, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import { colors, hp, wp } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { useForm } from "react-hook-form";
import { CameraRound } from "@/assets/svg";

interface FormValues {
  chatName: string;
  description: string;
  project?: string;
  chatType?: string;
  role?: string;
}

interface CreateChatSheetProps {
  onCLose: () => void;
}

const CreateChatSheet: React.FC<CreateChatSheetProps> = ({ onCLose }) => {
  const [chatImage, setChatImage] = useState<any>({});
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      chatName: "",
      description: "",
    },
  });

  const handlePickImage = async () => {
    try {
      const imgs = await openGallery();
      console.log("imgs", imgs?.path);
      if (imgs) setChatImage(imgs);
    } catch (error) {
      console.warn("Image pick error:", error);
    }
  };

  const onSubmit = (data: FormValues) => {
    console.log("Form Submitted:", { ...data, chatImage });
    onCLose();
  };

  return (
    <View style={styles.container}>
      <Scrollable hasInput>
        {/* Header */}
        <View style={[globalStyles.rowJustify, styles.header]}>
          <View />
          <AppText variant={Variant.subTitle}>Create New Chat</AppText>
          <Pressable onPress={onCLose}>
            <VectorIcons
              name={iconLibName.Feather}
              iconName="x"
              size={26}
              color={colors.white}
            />
          </Pressable>
        </View>

        {/* Image Picker */}
        <Pressable onPress={handlePickImage} style={styles.imgContainer}>
          {chatImage?.path && (
            <Image source={{ uri: chatImage?.path }} style={styles.channelImg} />
          )}
          <CameraRound height={hp(5)} width={hp(5)} />
        </Pressable>

        {/* Inputs */}
        <View style={styles.form}>
          <FormField
            type="textInput"
            control={control}
            name="chatName"
            label="Chat name"
            placeholder="Chat name"
            rules={{ required: "Chat name is required" }}
            error={errors.chatName?.message}
          />
          <FormField
            type="dropdown"
            control={control}
            name="project"
            label="Project"
            placeholder="Project"
            rules={{ required: "Project is required" }}
            error={errors.project?.message}
          />
          <FormField
            type="dropdown"
            control={control}
            name="chatType"
            label="Chat Type"
            placeholder="Chat Type"
            rules={{ required: "Chat type is required" }}
            error={errors.chatType?.message}
          />
          <FormField
            type="dropdown"
            control={control}
            name="role"
            label="Role"
            placeholder="Role"
            rules={{ required: "Chat type is required" }}
            error={errors.chatType?.message}
          />
          <FormField
            type="textInput"
            control={control}
            name="description"
            label="Description"
            placeholder="Description"
            multiline
            rules={{
              required: "Description is required",
              minLength: {
                value: 5,
                message: "Description must be at least 5 characters",
              },
            }}
            error={errors.description?.message}
          />
        </View>

        {/* Footer Button */}
        <View style={styles.footer}>
          <AppButton
            onPress={handleSubmit(onSubmit)}
            text="Create Chat"
            style={styles.button}
          />
        </View>
      </Scrollable>
    </View>
  );
};

export default CreateChatSheet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    backgroundColor: colors.grayBg,
  },
  header: {
    padding: 10,
    marginTop: hp(1),
    marginHorizontal: 20,
  },
  imgContainer: {
    width: wp(90),
    height: hp(20),
    marginTop: hp(2),
    borderRadius: hp(2),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.borderGray2,
    borderWidth: 1,
    borderColor: colors.borderGray2,
    alignSelf: "center",
  },
  channelImg: {
    width: wp(90),
    height: hp(20),
    borderRadius: hp(1),
    position: "absolute",
  },
  form: {
    marginTop: hp(1),
    marginHorizontal: 20,
  },
  footer: {
    marginTop: hp(2),
    marginHorizontal: 20,
    marginBottom: hp(4),
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#6666662e",
  },
  button: {
    marginTop: hp(2),
    width: "100%",
  },
});
