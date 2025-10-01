import React, { useEffect } from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors, hp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import { AppButton, FormField, Scrollable } from "@/core";
import { styles } from "./styles";
import { useForm, SubmitHandler } from "react-hook-form";
import AddMembersSection from "@/components/addMember/AddMembersSection";
import { useSelector } from "react-redux";
import { chatTypeData } from "@/utilities/dummyData";
import { useAllProjectsQuery } from "@/services/apis/projectsSlice";
import { useCreateChatMutation } from "@/services/apis/chatSlice";
import { CreateChatData } from "@/navigation/types";
import { showToast, toastTypes } from "@/utilities/toastConfig";

type RootStackParamList = {
  AddProject: undefined;
  ProjectDetailScreen: { id: string };
};

const AddProjectChat: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const selectedUsers = useSelector((state: any) => state.selectUsers.users);
  const [projectsData, setProjectsData] = React.useState<any[]>([]);
  const [createChat, { isLoading: createChatLoading }] = useCreateChatMutation();
  const userinfo = useSelector((state: any) => state.auth.userInfo);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CreateChatData>({
    defaultValues: {
      project: "",
      chatType: "custom",
      name: "",
      description: "",
    },
  });

  const selectedProject = watch("project");
  const selectedChatType = watch("chatType");
  const { data: projects } = useAllProjectsQuery(
    { page: 1, limit: 10 },
    { refetchOnMountOrArgChange: true }
  );

  useEffect(() => {
    setProjectsData(projects?.data);
  }, [projects]);

  const onSubmit: SubmitHandler<CreateChatData> = async (data) => {
    // if (!selectedUsers?.length) {
    //   showToast("Please select at least one user", "Error", toastTypes.error);
    //   return;
    // }
    console.log("Form Submitted:", data);
    const initialMembers = selectedUsers.map((user: any) => ({
      userId: user.id,
      isAdmin: user.role === "admin",
      isOwner: false,
      isSpeaker: false,
    }));
    const isCurrentAdmin =
      userinfo?.role === "admin" ||
      userinfo?.role === "pm" ||
      userinfo?.role === "hr";

    initialMembers.push({
      userId: userinfo?.id,
      isAdmin: Boolean(isCurrentAdmin),
      isOwner: true,
      isSpeaker: false,
    });

    const chatData = {
      name: data.name,
      project: data.project?._id,
      chatType: data.chatType?.value,
      description: data.description,
      members: initialMembers,
      isGroupChat: initialMembers.length > 1,
    };
    
    const result = await createChat(chatData).unwrap();
    console.log(result,"fdsfsdfsdsdfsdfsdfsfd")
    if (result?.success) {
      showToast(result?.message, "Success", toastTypes.success);
      navigation.goBack();
    }
  };
console.log("first++++++++++++++++++++++",selectedProject)
  return (
    <AppWrapper>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Create New Chat" />
        <Scrollable hasInput>
          {/* Inputs */}
          <View style={styles.form}>
            <FormField
              type="dropdown"
              control={control}
              name="project"
              label="Project"
              placeholder="Project"
              error={errors.project?.message}
              dropDownData={projectsData}
            />

            {/* 👇 Only show if project is selected */}
            {selectedProject ? (
              <FormField
                type="dropdown"
                control={control}
                name="chatType"
                label="Chat Type"
                placeholder="Chat Type"
                rules={{ required: "Chat type is required" }}
                dropDownData={chatTypeData}
                error={errors.chatType?.message}
                height={hp(28)}
              />
            ) : null}

            <FormField
              type="textInput"
              control={control}
              name="name"
              label="Chat name"
              placeholder="Chat name"
              rules={{ required: "Chat name is required" }}
              error={errors.name?.message}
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

            <AddMembersSection selectedProject={selectedProject}  chatType={selectedChatType?.value}  />
          </View>

          {/* Footer Button */}
          <View style={styles.footer}>
            <AppButton
              onPress={handleSubmit(onSubmit)}
              text="Create Chat"
              style={styles.button}
              isLoading={createChatLoading}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default AddProjectChat;