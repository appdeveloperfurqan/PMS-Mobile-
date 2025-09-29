import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { AppText } from '@/core';
import { truncateText } from '@/utilities/helperFunctions';
import { colors, getFontSize, hp, wp } from '@/theme';
import VectorIcons, { iconLibName } from '@/theme/vectorIcon';
import Video from 'react-native-video';
import { ChatItem } from '@/navigation/types';

interface ReplyCardProps {
  username: string;
  message: ChatItem;
  onClose: () => void;
}

const ReplyCard: React.FC<ReplyCardProps> = ({ message, onClose }) => {
  const renderContent = () => {
    switch (message.contentType) {
      case 'image':
        return (
          <View style={styles.row}>
            <View>
              <AppText style={styles.username}>@{message?.sender?.name}</AppText>
              <AppText style={styles.message}>Photo</AppText>
            </View>
            <Image
              source={{ uri: message?.attachments?.[0]?.url }}
              style={styles.dpImage}
            />
          </View>
        );

      case 'video':
        return (
          <View style={styles.row}>
            <View>
              <AppText style={styles.username}>@{message?.sender?.name}</AppText>
              <AppText style={styles.message}>Video</AppText>
            </View>
            <View style={[styles.dpImage, { overflow: 'hidden' }]}>
              <Video
                source={{ uri: message?.attachments?.[0]?.url }}
                resizeMode="cover"
                style={styles.dpImage}
              />
            </View>
          </View>
        );

      case 'file':
        return (
          <View style={styles.row}>
            <View>
              <AppText style={styles.username}>@{message?.sender?.name}</AppText>
              <AppText style={styles.message}>File</AppText>
            </View>
            <View style={styles.fileIconContainer}>
              <VectorIcons
                name={iconLibName.Feather}
                iconName="file-text"
                size={20}
                color={colors.grayD8}
              />
            </View>
          </View>
        );

      default:
        return (
          <>
            <AppText style={styles.username}>@{message?.sender?.name}</AppText>
            <AppText color={colors.black} style={styles.message}>
              {truncateText(message?.content ?? '', 30)}
            </AppText>
          </>
        );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.messageContainer}>{renderContent()}</View>
      <TouchableOpacity onPress={onClose} style={styles.closeButton}>
        <VectorIcons
          name={iconLibName.AntDesign}
          iconName="close"
          size={20}
          color={colors.gray}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.offwhite1,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  messageContainer: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(0.5),
  },
  username: {
    color: colors.blue,
    fontWeight: 'bold',
    fontSize: getFontSize(16),
    marginBottom: 4,
  },
  message: {
    fontSize: getFontSize(13),
  },
  dpImage: {
    resizeMode: 'cover',
    opacity: 0.8,
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.grayBlur,
  },
  fileIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.grayBlur,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: {
    padding: 5,
  },
});

export default ReplyCard;