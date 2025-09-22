import React from 'react'
import { Pressable, View } from 'react-native'
import AppText, { Variant } from '@/core/AppText'
import globalStyles from '@/styles/globalStyles'
import { FormReportValues } from '@/navigation/types'
import TagCard from './projectDetails/TagCard'
import { colors, wp } from '@/theme'
import { DelBlack } from '@/assets/svg'

type ActivityCardProps = {
  activity: FormReportValues
  onDelete: () => void
}

const ActivityCard: React.FC<ActivityCardProps> = ({ activity, onDelete }) => {
  console.log('line 16 :: ', activity.activityType)
  return (
    <View style={globalStyles.cardContainer}>
      <View style={globalStyles.rowJustify}>
        <View style={globalStyles.flexRowGap}>
          <TagCard
            style={{ marginBottom: 0 }}
            label={activity.activityType?.label ?? activity.activityType?.name ?? ""}
            bgColor={colors.offwhite1}
            textColor={colors.black}
          />
          <AppText color={colors.textGray} variant={Variant.smallCaption}>
            {activity.timeSpent}h
          </AppText>
        </View>
        <Pressable onPress={onDelete}>
          <DelBlack height={wp(5)} width={wp(5)} />
        </Pressable>
      </View>

      <AppText color={colors.black} variant={Variant.body}>
        {activity.description}
      </AppText>

      {!!activity.notes && (
        <AppText color={colors.textGray} variant={Variant.body}>
          {activity.notes}
        </AppText>
      )}
    </View>
  )
}

export default ActivityCard
