import React from "react"
import { View, StyleSheet, Dimensions, Pressable } from "react-native"
import { useRoute, useNavigation } from "@react-navigation/native"
import Pdf from "react-native-pdf"
import { colors, hp, wp } from "@/theme"
import VectorIcons, { iconLibName } from "@/theme/vectorIcon"
import { PdfViewerRouteParams } from "@/navigation/types"
import AppWrapper from "@/core/AppWrapper"

const PdfViewer: React.FC = () => {
  const route = useRoute<any>()
  const navigation = useNavigation()
  const { url, name }: PdfViewerRouteParams = route.params

  return (
    <AppWrapper >

      <View style={styles.header} >
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn} >
          <VectorIcons
            name={iconLibName.Ionicons}
            iconName="arrow-back"
            size={wp(5.5)}
            color={colors.black}
          />
        </Pressable>

        < View style={{ flex: 1 }
        }>
          <Pdf
            source={{ uri: url }}
            onError={(error) => {
              console.error("Error loading PDF:", error);
            }}
            style={styles.pdf}
            trustAllCerts={false}
          />
        </View>
      </View>
    </AppWrapper>
  )
}

export default PdfViewer;

const styles = StyleSheet.create({
  header: {
    flex: 1,
  },
  backBtn: {
    padding: wp(3),
    position: "absolute",
    top: hp(2),
    left: wp(2),
    zIndex: 10,
    borderRadius: wp(4),
  },
  pdf: {
    flex: 1,
    width: Dimensions.get("window").width,
  },
})
