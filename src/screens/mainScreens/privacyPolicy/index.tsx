import React from "react";
import { View } from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";

import { colors } from "@/theme";
import globalStyles from "@/styles/globalStyles";
import { styles } from "./styles";
import AppWrapper from "@/core/AppWrapper";
import { AppText, Scrollable } from "@/core";
import { Variant } from "@/core/AppText";
import TabHeader from "@/components/TabHeader";
import { privacyPolicyData, termsData } from "@/utilities/dummyData";

type RootStackParamList = {
  ProjectDetailScreen: { id: string };
};

interface TermsItem {
  id: number;
  title: string;
  description: string;
  features?: string[];
}

const PrivacyPolicy: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <AppWrapper color={colors.grayBg} statusBarColor={colors.grayBg}>
      <View style={globalStyles.container}>
        <TabHeader notification={false} backButton title="Privacy Policy" />
        <Scrollable>
          {privacyPolicyData.map((item, index) => (
            <View key={index} style={styles.sectionContainer}>
              <AppText style={styles.sectionTitle} variant={Variant.regularFontMedium}>
                {index + 1}. {item.title}
              </AppText>
              <AppText
                color={colors.textGray}
                style={styles.sectionDescription}
                variant={Variant.body}
              >
                {item.description}
              </AppText>

              {item.features?.map((feature, idx) => (
                <View key={idx} style={[globalStyles.flexRowGap, styles.featureRow]}>
                  <View style={styles.bulletPoint} />
                  <AppText color={colors.textGray} variant={Variant.body}>
                    {feature}
                  </AppText>
                </View>
              ))}
            </View>
          ))}
        </Scrollable>
      </View>
    </AppWrapper>
  );
};

export default PrivacyPolicy;
