import { View, StyleSheet } from 'react-native';
import React from 'react';
import ReplyMessage from './ReplyMessage';
import AudioPlayComponent from './AudioPlayComponent';
import ImagesListItem from './ImagesListItem';
import { hp, wp } from '@/theme';
import DocumentFile from './DocumentFile';
import ChatVideo from './ChatVideo';

// Define the message/media item type
interface MediaItem {
    mediaType?: 'image' | 'audio' | 'document' | 'video';
    mediaUrl?: string[];
    reply?: boolean;
    [key: string]: any; // fallback for other props
}

interface RenderMediaItemProps {
    item: MediaItem;
    myMsgs?: boolean;
    longPressed?: () => void;
    disableBlur?: boolean;
}

const RenderMediaItem: React.FC<RenderMediaItemProps> = ({ item, myMsgs, longPressed, disableBlur }) => {
    const isSent = !myMsgs;

    if (item.mediaType === 'image' && item?.mediaUrl?.[0]) {
        return (
            <View style={[styles.mediaContainer, { alignSelf: isSent ? 'flex-end' : 'flex-start' }]}>
                <ImagesListItem
                    item={item}
                    imagesData={item.mediaUrl ?? []}
                    myMsgs={myMsgs}
                    longPressed={longPressed}
                    disableBlur={disableBlur}
                />
            </View>
        );
    }

    if (item.reply) {
        return (
            <View style={{ alignSelf: isSent ? 'flex-start' : 'flex-end' }}>
                <ReplyMessage
                    username="joybbright94"
                    previewMessage="Duis volutpat consectetur libero, et dignissim"
                    fullMessage="Phasellus rhoncus sapien vitae dolor fermentum ultrices."
                    time="00:18"
                    onClose={() => console.log('Close button pressed')}
                    isSent={isSent}
                />
            </View >
        );
    }

    if (item.mediaType === 'audio' && item.mediaUrl?.[0]) {
        return (
            <View style={[styles.mediaContainer, { alignSelf: isSent ? 'flex-end' : 'flex-start' }]}>
                <AudioPlayComponent item={item} file={item.mediaUrl[0]} myMsgs={myMsgs} />
            </View>
        );
    }

    if (item.mediaType === 'document' && item.mediaUrl?.[0]) {
        return (
            <View style={[styles.mediaContainer, { alignSelf: isSent ? 'flex-end' : 'flex-start' }]}>
                <DocumentFile
                    item={item}
                    file={item.mediaUrl[0]}
                    myMsgs={myMsgs}
                    longPressed={longPressed}
                    disableBlur={disableBlur}
                />
            </View>
        );
    }

    if (item.mediaType === 'video') {
        return (
            <View style={[styles.mediaContainer, { alignSelf: isSent ? 'flex-end' : 'flex-start' }]}>
                <ChatVideo
                    item={item}
                    longPressed={longPressed}
                    disableBlur={disableBlur}
                />
            </View>
        );
    }

    return null;
};

export default RenderMediaItem;

const styles = StyleSheet.create({
    mediaContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        flexWrap: 'wrap',
        marginVertical: hp(1),
    },
    temporaryTextContainer: {
        backgroundColor: "#121212",
        padding: hp(1.5),
        borderRadius: 10,
        flexDirection: 'row',
        width: "80%",
    },
    temporaryText: {
        marginLeft: wp(2),
        marginTop: -hp(0.5),
        fontWeight: "600",
    },
});
