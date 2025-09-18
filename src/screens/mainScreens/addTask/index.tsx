import React from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import { AppButton, FormField, Scrollable } from "@/core";
import { styles } from "./styles";
import { useForm, SubmitHandler } from "react-hook-form";
import { taskValidation } from "@/utilities/validationSchemas";
interface FormValues {
  title: string;
  project: string;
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
      subtasks: [{ name: "" }],
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Form Submitted:", data);
  };

  return (
    <AppWrapper>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Add Task" />

        <Scrollable hasInput>
          <View style={styles.form}>
            <View style={[globalStyles.flexRowGap, { alignItems: "flex-start" }]}>
              <FormField
                type="textInput"
                control={control}
                name="title"
                label="Title"
                placeholder="Task title"
                rules={taskValidation.title}
                error={errors?.title?.message}
                style={{ width: "49%" }}
              />
              <FormField
                type="dropdown"
                control={control}
                name="project"
                label="Project"
                placeholder="Select Project"
                rules={taskValidation.project}
                error={errors.project?.message}
                wrapperStyle={{ width: "49%" }}
              />
            </View>

            <FormField
              type="textInput"
              control={control}
              name="description"
              label="Description"
              placeholder="Description"
              multiline
              rules={taskValidation.description}
              error={errors.description?.message}
            />

            <View style={[globalStyles.flexRowGap, { alignItems: "flex-start" }]}>
              <FormField
                type="dropdown"
                control={control}
                name="priority"
                label="Priority"
                placeholder="Priority"
                rules={taskValidation.priority}
                error={errors.priority?.message}
                wrapperStyle={{ width: "49%" }}
              />
              <FormField
                type="dropdown"
                control={control}
                name="assignee"
                label="Assignee"
                placeholder="Assignee"
                rules={taskValidation.assignee}
                error={errors.assignee?.message}
                wrapperStyle={{ width: "49%" }}
              />
            </View>

            <View style={[globalStyles.flexRowGap, { alignItems: "flex-start" }]}>
              <FormField
                type="textInput"
                control={control}
                name="estimatedHours"
                label="Estimated Hours"
                placeholder="Estimated hours"
                rules={taskValidation.estimatedHours}
                error={errors.estimatedHours?.message}
                style={{ width: "49%" }}
              />
              <FormField
                type="datePicker"
                control={control}
                name="dueDate"
                label="Due Date"
                placeholder="Select date"
                rules={taskValidation.dueDate}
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
              rules={taskValidation.subtask}
              error={errors.subtasks?.[0]?.name?.message}
            />
          </View>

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

export default AddTask