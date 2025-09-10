import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp, useRoute } from "@react-navigation/native";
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

interface FormValues {
  name: string;
  description: string;
  platform: string;
  aiModule: boolean;
  backendTechnology: string;
  status: string;
  priority: string;
  startDate: string | null;
  endDate: string | null;
  assignedPM: string;
  assignedLead: string;
  assignedDevs: string[];
  assignedQA: string;
  client: string;
  requirements: string;
  rndProject: boolean;
  hasBlocker: boolean;
  documents: string[];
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

  // Find matching dropdown options by value
  const platform = platformsData.find((p) => p.value === item?.platform) ?? null;
  const backendTechnology =
    bakcendTecsData.find((b) => b.value === item?.backendTechnology) ?? null;
  const status = statusesData.find((s) => s.value === item?.status) ?? null;
  const priority =
    prioritiesData.find((p) => p.value === item?.priority) ?? null;

  const assignedPM =
    managersData.find((m) => m._id === item?.assignedPM?._id) ?? null;
  const client = clientsData.find((c) => c?._id === item?.client?._id) ?? null;

  // Transform documents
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
    assignedPM,
    assignedLead: item?.assignedLead ?? "",
    assignedDevs: item?.assignedDevs ?? [],
    assignedQA: item?.assignedQA ?? "",
    client,
    requirements: item?.requirements ?? "",
    rndProject: !!item?.rndProject,
    hasBlocker: !!item?.hasBlocker,
    documents,
  };
};
const EditProject: React.FC = () => {
  const { item }: any = useRoute()?.params
  const dispatch = useDispatch();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const selectedUsers = useSelector((state: any) => state.selectUsers.users);
  // console.log('item::::::::::56', selectedUsers)
  const token = useSelector((state: any) => state.auth.token)
  const { data: managersResponse } = useGetAllManagersQuery();
  const { data: clientsResponse } = useGetAllClientsQuery();
  const [updateProject, { isLoading }] = useUpdateProjectMutation();
  const [managersData, setManagersData] = useState<any[]>([]);
  const [clientsData, setClientsData] = useState<any[]>([]);
  const [isLoadingProject, setIsLoadingProject] = useState(false)
  useEffect(() => {
    setManagersData(
      managersResponse?.data?.map((item: any) => ({
        _id: item.id,
        name: item.name,
        value: item.name,
      })) ?? []
    );
  }, [managersResponse]);

  useEffect(() => {
    setClientsData(
      clientsResponse?.data?.map((item: any) => ({
        _id: item.id,
        name: item.name,
        value: item.name,
      })) ?? []
    );
  }, [clientsResponse]);

  useEffect(() => {
    if (item?.assignedTeam) {
      const updateUsers = item?.assignedTeam.map((user: any) => {

        return {
          ...user?.userId
        }
      })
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


      const existingDocs = data?.documents?.filter((d) => d.mediaUrl?.startsWith("https")) || [];
      const localDocs = data?.documents?.filter((d) => !d.mediaUrl?.startsWith("https")) || [];

      const uploadedDocs = await Promise.all(
        localDocs.map(async (doc) => {
          const { uploadUrl, fileUrl, fileKey } = await generatePresignedPutUrl(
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
            acc[key] = value?.value;
            break;
          case "assignedPM":
          case "client":
            acc[key] = value?._id;
            break;
          case "startDate":
          case "endDate":
            acc[key] = moment(value).format("YYYY-MM-DD");
            break;
          case "documents":
            acc[key] = documents;
            break;
          default:
            acc[key] = value;
        }
        return acc;
      }, {} as Partial<FormValues>);


      transformedPayload.assignedTeam = selectedUsers.map((dev: any) => ({
        userId: dev?.id,
        projectRole: dev?.position,
        allocation: "full-day",
        joiningDate: new Date(),
      }));

      const dataToSend = { data: transformedPayload, id: item?._id };
      console.log("🔑 FINAL PAYLOAD", dataToSend);

      const resp = await updateProject(dataToSend).unwrap();

      showToast(resp?.data?.message, "Success", toastTypes.success);
      navigation.goBack();
    } catch (error) {
      console.log("❌ Update Error:", error?.message);
    } finally {
      setIsLoadingProject(false);
    }
  };



  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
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
                height={hp(23)}
                textLength={10}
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
                height={hp(23)}
                textLength={10}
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
