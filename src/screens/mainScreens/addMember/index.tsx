import React, { useState } from "react";
import { Image, View, FlatList, TouchableOpacity } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { colors, hp, wp } from "@/theme";
import AppWrapper from "@/core/AppWrapper";
import globalStyles from "@/styles/globalStyles";
import TabHeader from "@/components/TabHeader";
import { AppButton, AppText, Scrollable } from "@/core";
import { styles } from "./styles";
import { Variant } from "@/core/AppText";
import AppSearch from "@/components/AppSearch";
import images from "@/assets/images";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import AddMemberCard from "@/components/addMember/AddMemberCard";

type RootStackParamList = {
  AddProject: undefined;
  ProjectDetailScreen: { id: string };
};

type Member = {
  id: number;
  name: string;
  role: string;
  time: string;
};

const mockMembers: Member[] = [
  { id: 1, name: "John Doe", role: "Developer", time: "1h ago" },
  { id: 2, name: "Jane Smith", role: "Designer", time: "2h ago" },
  { id: 3, name: "Alex Kim", role: "PM", time: "3h ago" },
  { id: 4, name: "Sara Lee", role: "QA", time: "4h ago" },
  { id: 5, name: "David Chen", role: "DevOps", time: "30m ago" },
];

const AddMember: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);

  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectAll = () => setSelected(mockMembers.map((m) => m.id));
  const clearAll = () => setSelected([]);

  const filteredMembers = mockMembers.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Add Member" />

        <Scrollable hasInput>
          {/* Header Row */}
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
              <TouchableOpacity
                onPress={selectAll}
                style={styles.actionButton}
              >
                <AppText variant={Variant.smallCaption} color={colors.black}>
                  Select All
                </AppText>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={clearAll}
                style={styles.actionButton}
              >
                <AppText variant={Variant.smallCaption} color={colors.black}>
                  Clear
                </AppText>
              </TouchableOpacity>
            </View>
          </View>

          {/* Search */}
          <AppSearch search={search} setSearch={setSearch} label="All Roles" />

          {/* Members Grid */}
          <FlatList
            key={2}
            data={filteredMembers}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ gap: hp(1), paddingBottom: hp(2) }}
            renderItem={({ item }) => (
              <AddMemberCard
                id={item.id}
                name={item.name}
                role={item.role}
                skills="Vue.js, TypeScript"
                isSelected={selected.includes(item.id)}
                onPress={toggleSelect}
              />
            )}
          />
          <View style={[globalStyles.flexRowGap, styles.buttonRow]}>
            <AppButton
              secondary
              style={styles.button}
              text="Cancel"
              onPress={() => navigation.goBack()}
            />
            <AppButton
              style={styles.button}
              text="Add"
              onPress={() => navigation.goBack()}
            />
          </View>
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default AddMember;
