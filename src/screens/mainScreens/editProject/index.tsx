import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp, useRoute, RouteProp } from "@react-navigation/native";
import { useForm, SubmitHandler } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { colors, hp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import { AppButton, Scrollable, FormField } from "@/core";
import { styles as localStyles } from "./styles";
import AddMembersSection from "@/components/addMember/AddMembersSection";
import {
  bakcendTecsData,
  platformsData,
  prioritiesData,
  statusesData,
} from "@/utilities/dummyData";
import {
  useGetAllClientsQuery,
  useGetAllManagersQuery,
} from "@/services/apis/userSlice";
import { useCreateProjectMutation, useUpdateProjectMutation } from "@/services/apis/projectsSlice";
import { formatFileSize, generatePresignedPutUrl, uploadFileToS3WithPut } from "@/utilities/helperFunctions";
import { showToast, toastTypes } from "@/utilities/toastConfig";
import moment from "moment";
import { selectUsersBulk } from "@/store/selectUsers";

interface AssignedTeamMember {
  userId: {
    _id: string;
    role: string;
    name?: string;
  };
  projectRole: string;
  allocation: string;
  joiningDate: Date;
}

interface DocumentItem {
  _id?: string | number;
  fileName: string;
  fileType: string;
  mediaUrl: string;
  fileSiz?: string;
  size: number;
  fileKey?: string;
  uploadedAt?: Date;
}

interface FormValues {
  name: string;
  description: string;
  platform: { label: string; value: string } | null;
  aiModule: boolean;
  backendTechnology: { label: string; value: string } | null;
  status: { label: string; value: string } | null;
  priority: { label: string; value: string } | null;
  startDate: Date | null;
  endDate: Date | null | undefined | string;
  assignedPM: Array<{ _id: string; name: string; role: string }> | string;
  assignedTeam: AssignedTeamMember[];
  assignedDevs: string[];
  assignedQA: string;
  client: Array<{ _id: string; name: string; role: string }> | string;
  requirements: string;
  rndProject: boolean;
  hasBlocker: boolean;
  documents: DocumentItem[];
}

type RootStackParamList = {
  AddProject: undefined;
  ProjectDetailScreen: { id: string };
};

const transformProjectApiDataToForm = (
  item: any,
  managersData: any[],
  clientsData: any[]
) => {
  if (!item) return undefined;

  const platform = platformsData.find((p) => p.value === item?.platform) ?? null;
  const backendTechnology = bakcendTecsData.find((b) => b.value === item?.backendTechnology) ?? null;
  const status = statusesData.find((s) => s.value === item?.status) ?? null;
  const priority = prioritiesData.find((p) => p.value === item?.priority) ?? null;

  const assignedPM = managersData.find((m) => m._id === item?.assignedPM?._id) ?? null;
  const client = clientsData.find((c) => c?._id === item?.client?._id) ?? null;

  const documents =
    item?.documents?.map((doc: any, i: number) => ({
      _id: i,
      fileName: doc.name,
      fileType: doc.type,
      mediaUrl: doc.url,
      fileSiz: formatFileSize(doc.size),
      size: doc.size ?? 0,
    })) ?? [];

  return {
    name: item?.name ?? "",
    description: item?.description ?? "",
    platform,
    aiModule: !!item?.aiModule,
    backendTechnology,
    status,
    priority,
    startDate: item?.startDate ? moment(item.startDate).toDate() : null,
    endDate: item?.endDate ? moment(item.endDate).toDate() : null,
    assignedPM: item?.assignedTeam
      ?.filter((member: any) => member?.userId?.role?.toLowerCase() === "pm")
      ?.map((member: any) => ({
        ...member.userId,
      })),
    assignedLead: item?.assignedLead ?? "",
    client: item?.assignedTeam
      ?.filter((member: any) => member?.userId?.role?.toLowerCase() === "client")
      ?.map((member: any) => ({
        ...member.userId,
      })),
    requirements: item?.requirements ?? "",
    rndProject: !!item?.rndProject,
    hasBlocker: !!item?.hasBlocker,
    documents,
  };
};

const EditProject: React.FC = () => {
  const route = useRoute<RouteProp<RootStackParamList, "ProjectDetailScreen">>();
  const { item }: any = route?.params ?? {};

  const dispatch = useDispatch();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const selectedUsers = useSelector((state: any) => state.selectUsers.users);
  const token = useSelector((state: any) => state.auth.token);

  const { data: managersResponse } = useGetAllManagersQuery();
  const { data: clientsResponse } = useGetAllClientsQuery();
  const [updateProject, { isLoading }] = useUpdateProjectMutation();

  const [managersData, setManagersData] = useState<any[]>([]);
  const [clientsData, setClientsData] = useState<any[]>([]);
  const [isLoadingProject, setIsLoadingProject] = useState<boolean>(false);

  useEffect(() => {
    setManagersData(
      managersResponse?.data?.map((item: any) => ({
        _id: item.id,
        name: item.name,
        value: item.name,
        role: "pm"
      })) ?? []
    );
  }, [managersResponse]);

  useEffect(() => {
    setClientsData(
      clientsResponse?.data?.map((item: any) => ({
        _id: item.id,
        name: item.name,
        value: item.name,
        role: "client"
      })) ?? []
    );
  }, [clientsResponse]);

  useEffect(() => {
    if (item?.assignedTeam) {
      const updateUsers = item.assignedTeam
        .filter((teamMember: any) => {
          const role = teamMember?.userId?.role?.toLowerCase();
          return role !== "client" && role !== "pm";
        })
        .map((teamMember: any) => ({
          ...teamMember.userId,
        }));

      dispatch(selectUsersBulk(updateUsers ?? []));
    }
  }, [item?.assignedTeam]);

  const defaultValues = transformProjectApiDataToForm(
    item,
    managersData,
    clientsData
  );

  const { control, handleSubmit, reset, formState: { errors, dirtyFields } } = useForm<FormValues>({
    defaultValues,
  });

  useEffect(() => {
    if (item && managersData.length && clientsData.length) {
      reset(transformProjectApiDataToForm(item, managersData, clientsData));
    }
  }, [item, managersData, clientsData]);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    if (!selectedUsers?.length) {
      showToast("Please select at least one user", "Error", toastTypes.error);
      return;
    }

    try {
      setIsLoadingProject(true);
      const { assignedPM, client, ...rest } = data;

      const existingDocs = data?.documents?.filter((d) => d.mediaUrl?.startsWith("https")) || [];
      const localDocs = data?.documents?.filter((d) => !d.mediaUrl?.startsWith("https")) || [];

      const uploadedDocs = await Promise.all(
        localDocs.map(async (doc) => {
          const { uploadUrl, fileUrl, fileKey }: any = await generatePresignedPutUrl(
            {
              fileName: doc.fileName,
              fileType: doc.fileType,
              fileSize: doc.size,
            },
            token
          );
          await uploadFileToS3WithPut(uploadUrl, doc.mediaUrl);

          return {
            name: doc.fileName,
            url: fileUrl,
            type: doc.fileType,
            uploadedAt: new Date(),
            fileKey,
          };
        })
      );

      const documents = [
        ...existingDocs.map((doc) => ({
          name: doc.fileName,
          url: doc.mediaUrl,
          type: doc.fileType,
          uploadedAt: doc.uploadedAt || new Date(),
          fileKey: doc.fileKey || null,
        })),
        ...uploadedDocs,
      ];

      const transformedPayload = Object.entries(dirtyFields).reduce((acc, [key]) => {
        const value = (data as any)[key];
        switch (key) {
          case "platform":
          case "backendTechnology":
          case "status":
          case "priority":
            acc[key as keyof FormValues] = value?.value;
            break;
          case "assignedPM":
          case "client":
            acc[key as keyof FormValues] = value?._id;
            break;
          case "startDate":
          case "endDate":
            acc[key as keyof FormValues] = moment(value).format("YYYY-MM-DD");
            break;
          case "documents":
            acc[key as keyof FormValues] = documents as any;
            break;
          default:
            acc[key as keyof FormValues] = value;
        }
        return acc;
      }, {} as Partial<FormValues>);

      transformedPayload.assignedTeam = [...selectedUsers, ...assignedPM, ...client]?.map((dev: any) => {
        return {
          userId: dev?._id,
          projectRole: dev?.role,
          allocation: "full-day",
          joiningDate: new Date(),
        };
      });

      const dataToSend: any = { data: transformedPayload, id: item?._id };
      console.log("🔑 FINAL PAYLOAD", dataToSend);

      const resp = await updateProject(dataToSend).unwrap();

      showToast(resp?.data?.message, "Success", toastTypes.success);
      navigation.goBack();
    } catch (error: any) {
      console.log("❌ Update Error:", error?.message);
    } finally {
      setIsLoadingProject(false);
    }
  };


  return (
    <AppWrapper >
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Add Project" />

        <Scrollable hasInput>
          <View style={localStyles.form}>

            <FormField
              type="textInput"
              control={control}
              name="name"
              label="Project Name"
              placeholder="Project Name"
              rules={{ required: "Project name is required" }}
              error={errors.name?.message}
            />

            <FormField
              type="dropdown"
              control={control}
              name="platform"
              label="Platform"
              dropDownData={platformsData}
              rules={{ required: "Please select a platform" }}
              error={errors.platform?.message}
              height={hp(33)}
            />

            <FormField
              type="textInput"
              control={control}
              name="description"
              label="Description"
              placeholder="Detailed project description"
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


            <FormField
              type="dropdown"
              control={control}
              name="backendTechnology"
              label="Backend Technology"
              dropDownData={bakcendTecsData}
              rules={{ required: "Please select backend technology" }}
              error={errors.backend?.message}
            />

            <FormField
              type="dropdown"
              control={control}
              name="status"
              label="Status"
              dropDownData={statusesData}
              rules={{ required: "Please select status" }}
              error={errors.status?.message}
            />

            <FormField
              type="dropdown"
              control={control}
              name="priority"
              label="Priority"
              dropDownData={prioritiesData}
              rules={{ required: "Please select priority" }}
              error={errors.priority?.message}
            />


            <FormField type="toggle" control={control} name="hasBlocker" label="Has Blockers" />
            <FormField type="toggle" control={control} name="rndProject" label="R&D Project" />
            <FormField type="toggle" control={control} name="aiModule" label="AI Module Attached" />


            <FormField
              type="datePicker"
              control={control}
              name="startDate"
              label="Start Date*"
              rules={{ required: "Start Date is required" }}
              error={errors.startDate?.message}
            />

            <FormField
              type="datePicker"
              control={control}
              name="endDate"
              label="End Date*"
              rules={{ required: "End Date is required" }}
              error={errors.endDate?.message}
            />


            <AddMembersSection />


            <View style={[globalStyles.flexRowGap, { alignItems: "flex-start" }]}>
              <FormField
                type="dropdown"
                control={control}
                name="assignedPM"
                label="Project Manager"
                placeholder="Project Manager"
                dropDownData={managersData}
                rules={{ required: "Please select project manager" }}
                error={errors.assignedPM?.message}
                wrapperStyle={{ width: "49%" }}
                height={hp(30)}
                multiple={true}
              />
              <FormField
                type="dropdown"
                control={control}
                name="client"
                label="Client"
                placeholder="Client"
                dropDownData={clientsData}
                rules={{ required: "Please select client" }}
                error={errors.client?.message}
                wrapperStyle={{ width: "49%" }}
                height={hp(60)}
                multiple={true}
              />
            </View>

            <FormField
              type="textInput"
              control={control}
              name="requirements"
              label="Requirements & Notes"
              placeholder="Detailed project requirements"
              multiline
              error={errors.requirements?.message}
              style={{ marginTop: hp(2) }}
            />

            <FormField
              type="uploadFile"
              control={control}
              name="documents"
              rules={{ required: "Please add documents" }}
              error={errors.documents?.message}
              style={{ marginTop: hp(2) }}
            />
          </View>

          {/* Submit Button */}
          <View style={localStyles.footer}>
            <AppButton
              onPress={handleSubmit(onSubmit)}
              text="Update Project"
              style={localStyles.button}
              isLoading={isLoadingProject}
              disabled={isLoadingProject}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default EditProject;
