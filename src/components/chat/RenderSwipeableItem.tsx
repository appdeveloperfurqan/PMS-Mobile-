import React, { memo, useRef } from 'react';
import { Dimensions, Pressable, StyleSheet, View, ViewStyle, ImageStyle, InteractionManager } from 'react-native';
import Swipeable, { SwipeableProps } from 'react-native-gesture-handler/Swipeable';
import { Pin, Pinned, PinWhite, TeamGray, UnPin } from '@/assets/svg';
import { getLastMessage, truncateText } from '@/utilities/helperFunctions';
import { AppText } from '@/core';
import { colors, hp, wp } from '@/theme';
import { Variant } from '@/core/AppText';
import LinearGradient from 'react-native-linear-gradient';
import globalStyles from '@/styles/globalStyles';
import TagCard from '../projectDetails/TagCard';
import moment from 'moment';
import { ChatItem } from '@/types/types';



interface RenderSwipeableItemProps {
  item: ChatItem;
  onPinToggle: (chatId?: string | number) => void;
  onDelete: (chatId?: string | number) => void;
  renderRightActions?: SwipeableProps['renderRightActions'];
  onPress: () => void;
}
const RenderSwipeableItem: React.FC<RenderSwipeableItemProps> = memo(
  ({ item, onPinToggle, onDelete, renderRightActions, onPress }) => {


    const isPinned = !!item.pinnedAtForRequester;
    const swipeableRef = useRef<Swipeable>(null);
    const screenWidth = Dimensions.get('window').width;
    const chatType = item?.chatType;

    const closeSwipeable = () => {
      swipeableRef.current?.close();
    };

    const handleSwipeThreshold = (dragX: any, action: () => void) => {
      const swipeThreshold = screenWidth * 0.5;
      const initialTrans = dragX.interpolate({
        inputRange: [0, screenWidth],
        outputRange: [0, screenWidth],
        extrapolate: 'clamp',
      });

      if (initialTrans.__getValue() > swipeThreshold) {
        closeSwipeable();

        InteractionManager.runAfterInteractions(() => {
          action();
        });
      }

    };

    const rightActions = (progress: any, dragX: any) => {
      handleSwipeThreshold(dragX, () => onDelete(item._id));

      return (
        <LinearGradient
          colors={[colors.blue, colors.blue]}
          style={styles.actionContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={[styles.iconContainer, { alignItems: 'flex-end' }]}>
            <UnPin />
          </View>
        </LinearGradient>
      );
    };

    const leftActions = (progress: any, dragX: any) => {
      handleSwipeThreshold(dragX, () => onDelete(item._id));

      return (
        <LinearGradient
          colors={[colors.blue, '#222222']}
          style={styles.actionContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.iconContainer}>
            {isPinned ? <UnPin /> : <PinWhite />}
          </View>
        </LinearGradient>
      );
    };
    const getMessageTime = (createdAt: string | Date) => {
      const now = moment();
      const msgTime = moment(createdAt);
      const diffHours = now.diff(msgTime, "hours");

      if (diffHours < 24) {
        return msgTime.format("hh:mm A");
      } else {
        const diffDays = now.diff(msgTime, "days");
        return `${diffDays || '1'} day${diffDays > 1 ? "s" : ""} ago`;
      }
    };

    return (
      <Swipeable
        ref={swipeableRef}
        onSwipeableWillOpen={(direction) => {
          if (direction === 'right' && !!item.pinnedAtForRequester) {
            closeSwipeable();
            requestAnimationFrame(() => {
              onPinToggle(item._id);
            });
          } else if (direction === 'left') {
            closeSwipeable();
            requestAnimationFrame(() => {
              onPinToggle(item._id);
            });
          }

        }}

        renderLeftActions={leftActions}
        renderRightActions={isPinned ? rightActions : renderRightActions}
        overshootRight={false}
        key={item._id}
        containerStyle={{ marginBottom: hp(1) }}
      >

        <Pressable onPress={onPress}>
          <View style={styles.row}>
            <View style={globalStyles.rowJustify}>
              <AppText style={{ width: wp(62) }} variant={Variant.bodySemiBold}>{truncateText(item?.name || '', 53)}</AppText>
              <View style={globalStyles.flexRowGap}>
                <TagCard
                  style={{ marginRight: wp(0), borderRadius: wp(2.5) }}
                  label={chatType ?? ''}
                  bgColor={chatType === 'inhouse' ? colors.lightBlue : colors.lightOrange}
                  textColor={chatType === 'inhouse' ? colors.blue : colors.orange}
                />
                {isPinned && <Pin height={wp(5)} width={wp(5)} />}
              </View>
            </View>

            <AppText style={{ maxHeight: hp(2) }} color={colors.textGray} variant={Variant.caption}>
              {truncateText(getLastMessage(item?.lastMessage) || '', 32)}
            </AppText>

            <View style={[globalStyles.rowJustify, { marginTop: hp(1) }]}>
              <View style={globalStyles.flexRowGap}>
                <TeamGray height={wp(5)} width={wp(5)} />
                <AppText color={colors.textGray} variant={Variant.caption}>
                  {item?.members?.length}
                </AppText>
              </View>

              <View style={globalStyles.flexRowGap}>
                <AppText color={colors.primary} variant={Variant.smallCaption}>
                  {/* {moment(item?.lastMessage?.createdAt).format('hh:mm A')} */}
                  {getMessageTime(item?.lastMessage?.createdAt || '')}
                </AppText>

                {item?.unreadCount?.number && (
                  <View
                    style={{
                      height: wp(4.5),
                      width: wp(4.5),
                      borderRadius: wp(5),
                      backgroundColor: colors.primary,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <AppText color={colors.white} variant={Variant.smallCaption}>
                      {item?.unreadCount?.length}
                    </AppText>
                  </View>
                )}
              </View>
            </View>
          </View>
        </Pressable>
      </Swipeable>
    );
  }
);

const styles = StyleSheet.create({
  row: {
    borderWidth: 1,
    borderColor: colors.borderGray2,
    borderRadius: wp(4),
    padding: hp(1),
    backgroundColor: colors.grayBg,
  },
  image: {
    width: hp(6.8),
    height: hp(6.8),
    borderBottomLeftRadius: 10,
    borderTopLeftRadius: 10,
  } as ImageStyle,
  actionContainer: {
    flex: 1,
    justifyContent: 'center',
    borderRadius: 15,
  } as ViewStyle,
  iconContainer: {
    paddingHorizontal: wp(4.4),
    zIndex: 1,
  } as ViewStyle,
});

export default RenderSwipeableItem;