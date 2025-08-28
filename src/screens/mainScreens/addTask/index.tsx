import React from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import {
  AppButton,
  FormField,
  Scrollable,
} from "@/core";
import { styles } from "./styles";
import {
  useForm,
  SubmitHandler,
  useFieldArray,
} from "react-hook-form";

interface FormValues {
  project: string;
  chatName: string;
  description: string;
  priority: string;
  assignee: string;
  estimatedHours: string;
  dueDate: string;
  subtasks: { name: string }[];
}

type RootStackParamList = {
  AddProject: undefined;
  ProjectDetailScreen: { id: string };
};

const AddTask: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      project: "",
      chatName: "",
      description: "",
      priority: "",
      assignee: "",
      estimatedHours: "",
      dueDate: "",
      subtasks: [],
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Form Submitted:", data);
  };

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Add Task" />
        <Scrollable hasInput>
          <View style={styles.form}>
            {/* Chat & Project */}
            <View style={[globalStyles.flexRowGap, { alignItems: "flex-start" }]}>
              <FormField
                type="textInput"
                control={control}
                name="chatName"
                label="Chat name"
                placeholder="Chat name"
                rules={{ required: "Chat name is required" }}
                error={errors.chatName?.message}
                style={{ width: "49%" }}
              />
              <FormField
                type="dropdown"
                control={control}
                name="project"
                label="Project"
                placeholder="Project"
                rules={{ required: "Project is required" }}
                error={errors.project?.message}
                wrapperStyle={{ width: "49%" }}
              />
            </View>

            {/* Description */}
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

            {/* Priority & Assignee */}
            <View style={[globalStyles.flexRowGap, { alignItems: "flex-start" }]}>
              <FormField
                type="dropdown"
                control={control}
                name="priority"
                label="Priority"
                placeholder="Priority"
                rules={{ required: "Priority is required" }}
                error={errors.priority?.message}
                wrapperStyle={{ width: "49%" }}
              />
              <FormField
                type="dropdown"
                control={control}
                name="assignee"
                label="Assignee"
                placeholder="Assignee"
                rules={{ required: "Assignee is required" }}
                error={errors.assignee?.message}
                wrapperStyle={{ width: "49%" }}
              />
            </View>

            {/* Estimated hours & Due date */}
            <View style={[globalStyles.flexRowGap, { alignItems: "flex-start" }]}>
              <FormField
                type="textInput"
                control={control}
                name="estimatedHours"
                label="Estimated Hours"
                placeholder="Estimated hours"
                rules={{ required: "Estimated hours are required" }}
                error={errors.estimatedHours?.message}
                style={{ width: "49%" }}
              />
              <FormField
                type="datePicker"
                control={control}
                name="dueDate"
                label="Due Date"
                placeholder="Select date"
                rules={{ required: "Due date is required" }}
                error={errors.dueDate?.message}
                wrapperStyle={{ width: "49%" }}
              />
            </View>

            <FormField
              control={control}
              name="subtasks"
              type="fieldArray"
              label="Subtasks"
              placeholder="Subtask name"
              rules={{ required: "Subtask name is required" }}
            />
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <AppButton
              onPress={handleSubmit(onSubmit)}
              text="Create Chat"
              style={styles.button}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default AddTask;
