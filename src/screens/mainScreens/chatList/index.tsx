import React, { useState } from 'react';
import { FlatList, StyleSheet, View, ListRenderItemInfo } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import AppSearch from '@/components/AppSearch';
import RenderSwipeableItem from '@/components/chat/RenderSwipeableItem';
import { chatListData, DummyMessages, DummyPdfMessages, DummyVideoMessage, DummyVoiceMessages } from '@/utilities/dummyData';
import ChatListItemActions from '@/components/chat/ChatListItemActions';
import AppWrapper from '@/core/AppWrapper';
import { RootStackParamList } from '@/navigation/types';
import { colors, hp, wp } from '@/theme';
import { RbSheetComponet } from '@/core';
import CreateChatSheet from '@/components/bottomSheets/CreateChatSheet';
import { screenNames } from '@/navigation/screenNames';


interface ChatItem {
    chatId: string;
    chatUserId: string;
    type: string;
    pinned?: boolean;
    [key: string]: any;
}

const ChatList: React.FC = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const [search, setSearch] = useState<string>('');
    const [chatData, setChatData] = useState<ChatItem[]>(chatListData);

    // Function to handle pinning an item
    const togglePinConversation = (chat_id: string) => {
        setChatData(prevChatData =>
            prevChatData.map(item =>
                item.chatId === chat_id ? { ...item, pinned: !item.pinned } : item
            )
        );
    };


    const handleDelete = (chat_id: string) => {
        setChatData(prevChatData => prevChatData.filter(item => item.chatId !== chat_id));
    };

    const renderItem = ({ item }: ListRenderItemInfo<ChatItem>) => (
        <RenderSwipeableItem
            item={item}
            onPinToggle={togglePinConversation}
            onDelete={handleDelete}
            onPress={() => navigation.navigate(screenNames.CHATSCREEN,
                {
                    item: { ...chatData, id: item?.chatUserId },
                    data: item.type === "text" ?
                        DummyMessages :
                        item.type === "video" ? DummyVideoMessage : item.type === "audio" ? DummyVoiceMessages : item.type === "pdf" ? DummyPdfMessages : []
                }
            )}
            renderRightActions={() => <ChatListItemActions onPress={() => { }} />}

        />
    );

    return (
        <AppWrapper>
            <View style={styles.container}>
                <View style={{ marginTop: hp(1.5) }}>
                    <AppSearch search={search} setSearch={setSearch} />
                </View>
                <FlatList
                    data={chatData}
                    renderItem={renderItem}
                    keyExtractor={item => item.chatUserId}
                />
            </View>
        </AppWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: wp(2),
        flex: 1,
        backgroundColor: colors.grayBg,
    },
});

export default ChatList;
