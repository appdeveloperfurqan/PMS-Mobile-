import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { AppButton, AppInputField, AppText } from "@/core";
import globalStyles from "@/styles/globalStyles";
import { hp } from "@/theme";
import { Variant } from "@/core/AppText";

type FilterSheetProps = {
    initialRole?: string;
    initialStatus?: string;
    roleOptions?: string[];
    statusOptions?: string[];
    onApply?: (filters: { role: string; status: string }) => void;
    onReset?: () => void;
    label?: string;
};

const GenerateAiSheet: React.FC<FilterSheetProps> = ({
    initialRole = "",
    initialStatus = "",
    onApply,
    onReset,
    label = "Generate with AI",
}) => {
    const [role, setRole] = useState(initialRole);
    const [status, setStatus] = useState(initialStatus);

    const handleApply = () => onApply?.({ role, status });

    const handleReset = () => {
        setRole("");
        setStatus("");
        onReset?.();
    };

    return (
        <View style={styles.container}>
            <AppText
                variant={Variant.bodyLargeRegular}
                style={[globalStyles.label, { alignItems: 'center', textAlign: 'center' }]}
            >
                {label}
            </AppText>
            <AppInputField
                label="Describe whart you want to build"
                placeholder="E.g. a mobile app, website, chatbot"
                multiline
                style={{ marginBottom: hp(1.5) }}
            />
            <View style={[globalStyles.flexRowGap, styles.buttonRow]}>
                <AppButton
                    secondary
                    style={styles.button}
                    text="Reset"
                    onPress={handleReset}
                />
                <AppButton
                    style={styles.button}
                    text="Apply"
                    onPress={handleApply}
                />
            </View>
        </View >
    );
};

export default GenerateAiSheet;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    buttonRow: {
        marginTop: hp(1),
    },
    button: {
        width: "49%",
        height: hp(5.5),
    },
});
