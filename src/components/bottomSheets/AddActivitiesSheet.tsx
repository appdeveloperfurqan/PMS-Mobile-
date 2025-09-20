import { StyleSheet, KeyboardAvoidingView, Platform } from 'react-native'
import React from 'react'
import { useForm } from 'react-hook-form'
import { AppButton, AppText, FormField, Scrollable } from '@/core'
import { Variant } from '@/core/AppText'
import globalStyles from '@/styles/globalStyles'
import { activityTypes } from '@/utilities/dummyData'
import { FormReportValues } from '@/navigation/types'
import { activityValidation } from '@/utilities/validationSchemas'
import { hp } from '@/theme'
import { usePaginatedProjects } from '@/hooks/usePaginatedProjects'

type AddActivitiesSheetProps = {
    onAddActivity: (activity: FormReportValues) => void
}

const AddActivitiesSheet: React.FC<AddActivitiesSheetProps> = ({ onAddActivity }) => {

    const {
        page,
        setPage,
        totalPages,
        projectList,
        isLoading,
    } = usePaginatedProjects()

    const { control, handleSubmit, formState: { errors } } = useForm<FormReportValues>({
        defaultValues: {
            activityType: null,
            relatedTask: null,
            timeSpent: '',
            description: '',
            notes: '',
        },
    })

    const onSubmit = (data: FormReportValues) => {
        onAddActivity(data)
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <Scrollable hasInput contentContainerStyle={styles.scrollContent}>
                <AppText
                    variant={Variant.bodyLargeRegular}
                    style={styles.titleStyle}
                >
                    Add Activity
                </AppText>

                <FormField
                    dropDownData={activityTypes}
                    type="dropdown"
                    control={control}
                    name="activityType"
                    label="Activity Type"
                    placeholder="Select Type"
                    rules={activityValidation.activityType}
                    error={errors.activityType?.message}
                />

                <FormField
                    dropDownData={projectList}
                    type="dropdown"
                    name="project"
                    control={control}
                    label="Select Project"
                    placeholder="Choose Project"
                    page={page}
                    totalPages={totalPages}
                    loading={isLoading}
                    onLoadMore={() => {
                        if (page < totalPages) setPage(prev => prev + 1)
                    }}
                />

                <FormField
                    type="textInput"
                    control={control}
                    name="timeSpent"
                    label="Time Spent (hours)"
                    placeholder="Time Spent"
                    rules={activityValidation.timeSpent}
                    error={errors.timeSpent?.message}
                />

                <FormField
                    type="textInput"
                    control={control}
                    name="description"
                    label="Description"
                    placeholder="What did you work on?"
                    multiline
                    rules={activityValidation.description}
                    error={errors.description?.message}
                />

                <FormField
                    type="textInput"
                    control={control}
                    name="notes"
                    label="Notes (Optional)"
                    placeholder="Additional Notes or Details"
                    multiline
                    rules={activityValidation.notes}
                    error={errors.notes?.message}
                />

            </Scrollable>
            <AppButton
                text="Add"
                style={styles.addButton}
                onPress={handleSubmit(onSubmit)}
            />
        </KeyboardAvoidingView>
    )
}

export default AddActivitiesSheet

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: hp(3),
    },
    titleStyle: {
        ...globalStyles.label,
        textAlign: 'center',
    },
    addButton: {
        marginBottom: hp(2.5),
        width: '100%',
    },
})
