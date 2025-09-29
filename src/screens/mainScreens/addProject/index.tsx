import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useForm, SubmitHandler } from "react-hook-form";
import { useSelector } from "react-redux";

import { colors, hp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import { AppButton, Scrollable, FormField } from "@/core";
import { styles as localStyles } from "./styles";
import AddMembersSection from "@/components/addMember/AddMembersSection";
import {
  bakcendTecsData,
  frontendTecsData,
  platformsData,
  prioritiesData,
  statusesData,
} from "@/utilities/dummyData";
import {
  useGetAllClientsQuery,
  useGetAllManagersQuery,
} from "@/services/apis/userSlice";
import { useCreateProjectMutation } from "@/services/apis/projectsSlice";
import { generatePresignedPutUrl, uploadFileToS3WithPut, uploadFileToS3WithPut2 } from "@/utilities/helperFunctions";
import { showToast, toastTypes } from "@/utilities/toastConfig";
import moment from "moment";
import { RootStackParamList } from "@/navigation/types";

interface FormValues {
  name: string;
  description: string;
  platform: any;
  aiModule: boolean;
  backendTechnology: any;
  frontendTechnology: any;
  status: any;
  priority: any;
  startDate: string | null;
  endDate: string | null;
  assignedPM: any[];
  assignedLead: string;
  assignedDevs: string[];
  assignedQA: string;
  client: any[];
  requirements: string;
  rndProject: boolean;
  hasBlocker: boolean;
  documents: { name: string; uploadedAt: string; type: string; url?: string; fileKey?: string; }[];
}

const AddProject: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const selectedUsers = useSelector((state: any) => state.selectUsers.users);
  const userInfo = useSelector((state: any) => state.auth.userInfo);
  const token = useSelector((state: any) => state.auth.token)
  const { data: managersResponse } = useGetAllManagersQuery();
  const { data: clientsResponse } = useGetAllClientsQuery();
  const [createProject, { isLoading }] = useCreateProjectMutation();
  const [managersData, setManagersData] = useState<any[]>([]);
  const [clientsData, setClientsData] = useState<any[]>([]);
  const [isLoadingProject, setIsLoadingProject] = useState(false)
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
    console.log("selectedUsers::::::::::::", userInfo)

  }, [])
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

  const {
    control,
    handleSubmit,
    formState: { errors },
    getValues
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      description: "",
      platform: null,
      aiModule: false,
      backendTechnology: null,
      frontendTechnology: null,
      status: null,
      priority: null,
      startDate: null,
      endDate: null,
      assignedPM: [],
      assignedLead: "",
      assignedDevs: [],
      assignedQA: "",
      client: [],
      requirements: "",
      rndProject: false,
      hasBlocker: false,
      documents: [],
    },
  });
  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    if (!selectedUsers?.length) {
      showToast('Please select at least one user', 'Error', toastTypes.error)
      return
    }
    try {
      setIsLoadingProject(true)
      console.log("Form Submitted:", data);
      const { assignedPM, client, ...rest } = data
      // console.log('rest:::::::::', assignedPM)
      // return
      let documents: { name: string; uploadedAt: string; type: string; url?: string; fileKey?: string; }[] = [];

      if (data?.documents?.length) {
        const uploads = await Promise.all(
          data.documents.map(async (item: any) => {
            const docData = {
              fileName: item?.filename,
              fileType: item?.mime,
              fileSize: item?.size,
            };
            console.log('docData:::::::::', item)
            const presigned = await generatePresignedPutUrl(docData, token) as any;
            const { uploadUrl, fileUrl, fileKey } = presigned;
            console.log('fileUrl:::::::::', fileUrl, uploadUrl)
            await uploadFileToS3WithPut2(uploadUrl, item?.mediaUrl);
            return {
              name: item?.filename,
              url: fileUrl,
              type: item?.mime,
              uploadedAt: new Date().toISOString(),
              fileKey: fileKey
            };
          })
        );
        documents = uploads;
      }
      const payload = {
        ...rest,
        documents,
        //  `c`: userInfo?.id,
        platform: data?.platform?.value,
        backendTechnology: data?.backendTechnology?.value,
        frontendTechnology: data?.frontendTechnology?.value,
        priority: data?.priority?.value,
        status: data?.status?.value,
        startDate: moment(data?.startDate).format("YYYY-MM-DD"),
        endDate: moment(data?.endDate).format("YYYY-MM-DD"),
        createdBy: userInfo?.id || "unknown",
        assignedTeam: [...selectedUsers, ...assignedPM, ...client]?.map((dev: any) => {
          return {
            userId: dev?._id,
            projectRole: dev?.role,
            allocation: "full-day",
            joiningDate: new Date(),
          };
        }),
      };
      // return
      console.log("Payload to send:", payload);
      const resp = await createProject(payload).unwrap() as any;
      console.log('resp:::::::::', resp)
      setIsLoadingProject(false)
      showToast(resp?.data?.message || resp?.message, "Success", toastTypes.success);
      navigation.goBack()
    } catch (error: any) {
      console.log('error:::::::::', error?.message)
      setIsLoadingProject(false)

    }
  };


  return (
    <AppWrapper>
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
              error={errors.backendTechnology?.message}
            />

            <FormField
              type="dropdown"
              control={control}
              name="frontendTechnology"
              label="Frontend Technology"
              dropDownData={frontendTecsData}
              rules={{ required: "Please select frontend technology" }}
              error={errors.frontendTechnology?.message}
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
              rules={{
                required: "End Date is required",
                validate: (value) => {
                  const startDate = getValues("startDate"); // 👈 correctly fetch start date
                  if (!startDate) {
                    return "Please select Start Date first";
                  }
                  if (new Date(value) < new Date(startDate)) {
                    return "End Date cannot be earlier than Start Date";
                  }
                  return true;
                },
              }}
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
              text="Create Project"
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

export default AddProject;
