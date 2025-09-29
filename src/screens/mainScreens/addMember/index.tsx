import React, { useEffect, useRef, useState, useCallback } from "react";
import { View, FlatList, TouchableOpacity } from "react-native";
import { useNavigation, NavigationProp, useRoute, RouteProp } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { colors, hp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import { AppButton, AppText, RbSheetComponet, Scrollable } from "@/core";
import { styles } from "./styles";
import { Variant } from "@/core/AppText";
import AppSearch from "@/components/AppSearch";
import AddMemberCard from "@/components/addMember/AddMemberCard";
import { clearUsers, removeUser, selectUsersBulk } from "@/store/selectUsers";
import { useGetAllUsersQuery } from "@/services/apis/userSlice";
import { departmentsData, rolesData } from "@/utilities/dummyData";
import FilterSheet from "@/components/bottomSheets/FilterSheet";
import CustomeLoader from "@/core/CustomeLoader";
import { showToast, toastTypes } from "@/utilities/toastConfig";
import { useAddChatMemberMutation } from "@/services/apis/chatSlice";
import { screenNames } from "@/navigation/screenNames";
import { RootStackParamList, User } from "@/navigation/types";

interface AddMemberRouteParams {
  chatType?: string;
  chatId?: string;
  createChat?: boolean;
}

const AddMember: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const filterSheetRef = useRef<any>(null);
  const dispatch = useDispatch();
  const route = useRoute<any>();
  const { chatType, chatId, createChat } = route.params || {};

  const [filters, setFilters] = useState({ role: "", department: "" });
  const [search, setSearch] = useState("");
  const [members, setMembers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const selectedUsers = useSelector((state: any) => state.selectUsers.users);
  const [selected, setSelected] = useState<User[]>([]);
  const [addMember, { isLoading: createChatLoading }] = useAddChatMemberMutation();
  const FILTER_FIELDS = [
    { key: "role", label: "Role", data: rolesData },
    { key: "department", label: "Department", data: departmentsData },
  ];
  const queryArgs = React.useMemo(() => ({ page, limit: 10, ...filters }), [page, filters]);
  const { data, isLoading, isFetching } = useGetAllUsersQuery(
    queryArgs,
    { refetchOnMountOrArgChange: true }
  );
  // Handle filters
  const handleApplyFilters = (newFilters: any) => {
    console.log("newFilters:::::::::", newFilters)
    // return
    if (chatType === 'inhouse' && newFilters?.role?.value == 'client') {
      showToast("Clients are not allowed to be added as a team member", "Error", toastTypes.error);
      setFilters({
        role: "",
        department: newFilters.department?.value || "",
      });
      setPage(1);
      setMembers([]);
      filterSheetRef.current?.close();
    } else if (chatType === 'client' && newFilters?.role?.value !== 'client') {
      showToast("Inhouse members are not allowed to be added as a team member", "Error", toastTypes.error);
      setFilters({
        role: "",
        department: newFilters.department?.value || "",
      });
      setPage(1);
      setMembers([]);
      filterSheetRef.current?.close();
    } else {
      setFilters({
        role: newFilters.role?.value || "",
        department: newFilters.department?.value || "",
      });
      setPage(1);
      setMembers([]);
      filterSheetRef.current?.close();

    }
  };


  useEffect(() => {
    if (data?.data) {
      setTotalPages(data.pagination?.totalPages || 1);
      if (chatType === 'inhouse') {
        console.log("chatType:::::::::inhouse", chatType)
        const updatedMembers = data.data.filter((member: User) => member.role != 'pm' && member.role != 'client');
        console.log("updatedMembers", updatedMembers)
        setMembers((prev) => (page === 1 ? updatedMembers : [...prev, ...updatedMembers]));
      } else if (chatType === 'client') {
        console.log("chatType:::::::::", chatType)

        const updatedMembers = data.data.filter((member: User) => member.role != 'dev' && member.role != 'qa' && member.role != 'designer');
        console.log("updatedMembers client", updatedMembers)
        setMembers((prev) => (page === 1 ? updatedMembers : [...prev, ...updatedMembers]));
      } else if (chatType === 'both') {
        console.log("chatType:::::::::both", chatType)
        const updatedMembers = data.data.filter((member: User) => member.role != 'admin');
        console.log("updatedMembers", updatedMembers)
        setMembers((prev) => (page === 1 ? updatedMembers : [...prev, ...updatedMembers]));
      } else {
        const updatedMembers = data.data.filter((member: User) => member.role != 'pm' && member.role != 'client');
        console.log("updatedMembers.......", updatedMembers)
        setMembers((prev) => (page === 1 ? data?.data : [...prev, ...data?.data]));
      }
    }
  }, [data, page, chatType]);

  useEffect(() => {
    if (members.length && selectedUsers.length) {
      const preSelected = members.filter((member: User) =>
        selectedUsers.some((sel: User) => sel._id === member._id)
      );
      setSelected(preSelected);
    }
  }, [members, selectedUsers]);

  const toggleSelect = useCallback(
    (item: User) => {
      if (selected.some((m) => m._id === item._id)) {

        setSelected((prev) => prev.filter((m) => m._id !== item._id));
      } else {
        setSelected((prev) => [...prev, item]);
      }
    },
    [selected, dispatch]
  );

  const selectAll = () => setSelected(members);
  const clearAllUsers = () => {
    dispatch(clearUsers());
    setSelected([]);
  };

  const handleSaveSelectedMembers = async () => {
    if (createChat) {
      dispatch(selectUsersBulk(selected));
      navigation.goBack();
      return;
    }

    const response = await addMember({ chatId: chatId!, userId: selected.map(item => ({ userId: item._id })) });

    dispatch(selectUsersBulk(selected));
    navigation.navigate(
      screenNames.DRAWER_NAVIGATION,
      {
        screen: screenNames.Tab_NAVIGATION,
        params: {
          screen: screenNames.CHAT,
          params: {},
        },
      }
    )
  }


  const handleLoadMore = () => {
    console.log("selectedUsers::::wewe:::::", page, totalPages)
    if (!isFetching && page < totalPages) {

      setPage((prev) => prev + 1);
    }
  };

  return (
    <AppWrapper>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Add Member" />
        <View style={{ flex: 1 }}>
          {/* Header */}
          <View
            style={[
              globalStyles.rowJustify,
              { marginBottom: hp(1), alignItems: "center" },
            ]}
          >
            <AppText variant={Variant.smallCaption} color={colors.textGray}>
              Currently assigned: {selected.length} members
            </AppText>
            <View style={globalStyles.flexRowGap}>
              <TouchableOpacity onPress={selectAll} style={styles.actionButton}>
                <AppText variant={Variant.smallCaption} color={colors.black}>
                  Select All
                </AppText>
              </TouchableOpacity>
              <TouchableOpacity onPress={clearAllUsers} style={styles.actionButton}>
                <AppText variant={Variant.smallCaption} color={colors.black}>
                  Clear
                </AppText>
              </TouchableOpacity>
            </View>
          </View>

          {/* Search */}
          <AppSearch
            label="Filters"
            search={search}
            setSearch={setSearch}
            onPressBtn={() => filterSheetRef.current?.open()}
          />

          {/* Members Grid with Pagination */}
          <View style={{ flex: 1, paddingBottom: hp(10) }}>
            {isLoading ?
              <CustomeLoader />
              :
              <FlatList
                key={2}
                data={members}
                keyExtractor={(item) => item._id?.toString() || item.id.toString()}
                numColumns={2}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ gap: hp(1), marginBottom: hp(15) }}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={
                  isFetching && page > 1 ? (
                    <CustomeLoader />
                  ) : null
                }
                renderItem={({ item }) => (
                  <AddMemberCard
                    item={item}
                    isSelected={selected.some((m) => m._id === item._id)}
                    onPress={() => toggleSelect(item)}
                  />
                )}
              />
            }

          </View>

        </View>

        {/* Buttons */}
        <View style={[globalStyles.flexRowGap, styles.buttonRow]}>
          <AppButton
            secondary
            style={styles.button}
            text="Cancel"
            onPress={() => navigation.goBack()}
          />
          <AppButton style={styles.button} text="Add" onPress={handleSaveSelectedMembers} />
        </View>
      </View>

      {/* Filter Bottom Sheet */}
      <RbSheetComponet ref={filterSheetRef} height={hp(42)}>
        <FilterSheet data={FILTER_FIELDS} onApply={handleApplyFilters} />
      </RbSheetComponet>
    </AppWrapper>
  );
};

export default AddMember;
