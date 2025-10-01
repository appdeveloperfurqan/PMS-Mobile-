import { View, StyleSheet, Text } from 'react-native';
import React from 'react';
import ReplyMessage from './ReplyMessage';
import AudioPlayComponent from './AudioPlayComponent';
import ImagesListItem from './ImagesListItem';
import { hp, wp } from '@/theme';
import DocumentFile from './DocumentFile';
import ChatVideo from './ChatVideo';
import { useSelector } from 'react-redux';
import { fonts } from '@/assets/fonts';
import { ChatItem } from '@/types/types';


interface RenderMediaItemProps {
    item: ChatItem;
    myMsgs?: boolean;
    longPressed?: () => void;
    disableBlur?: boolean;
    members?: any[];
}

const RenderMediaItem: React.FC<RenderMediaItemProps> = ({ item, myMsgs, longPressed, disableBlur, members }) => {
    const userInfo = useSelector((state: any) => state.auth.userInfo);
    const isSent = item?.sender?._id == userInfo?.id;
    // console.log("item::::::::::::::::::::#$#", userInfo);
    if (item?.contentType == 'image') {
        return (
            <View style={[styles.mediaContainer, { alignSelf: isSent ? 'flex-end' : 'flex-start' }]}>
                <ImagesListItem
                    item={item}
                    imagesData={item?.attachments}
                    longPressed={longPressed}
                    disableBlur={disableBlur}
                    members={members}
                />
            </View>
        );
    }

    // if (item.reply) {
    //     return (
    //         <View style={{ alignSelf: isSent ? 'flex-start' : 'flex-end' }}>
    //             <ReplyMessage
    //                 username="joybbright94"
    //                 previewMessage="Duis volutpat consectetur libero, et dignissim"
    //                 fullMessage="Phasellus rhoncus sapien vitae dolor fermentum ultrices."
    //                 time="00:18"
    //                 onClose={() => console.log('Close button pressed')}
    //                 isSent={isSent}
    //             />
    //         </View >
    //     );
    // }

    if (item?.contentType == 'audio') {
        return (
            <View style={[styles.mediaContainer, { alignSelf: isSent ? 'flex-end' : 'flex-start' }]}>
                <AudioPlayComponent item={item} myMsgs={myMsgs} members={members} />
            </View>
        );
    }

    if (item?.contentType == 'file') {
        return (
            <View style={[styles.mediaContainer, { alignSelf: isSent ? 'flex-end' : 'flex-start' }]}>

                <DocumentFile
                    item={item}
                    longPressed={longPressed}
                    disableBlur={disableBlur}
                    members={members}
                />
            </View>
        );
    }

    if (item.contentType === 'video') {
        return (
            <View style={[styles.mediaContainer, { alignSelf: isSent ? 'flex-end' : 'flex-start' }]}>
                <ChatVideo
                    item={item}
                    longPressed={longPressed}
                    disableBlur={disableBlur}
                    members={members}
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
        fontFamily: fonts.medium,
    },
});
