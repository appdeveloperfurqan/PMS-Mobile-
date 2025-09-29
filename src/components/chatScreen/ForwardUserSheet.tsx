import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native'
import React, { forwardRef, useEffect, useState } from 'react'
import moment from 'moment'
import AppText, { Variant } from '@/core/AppText'
import { colors, hp, wp } from '@/theme'
import AppSearch from '../AppSearch'
import CustomeLoader from '@/core/CustomeLoader'
import { ChatItem } from '@/navigation/types'
import { useGetChatListsQuery } from '@/services/apis/chatSlice'
import { Pressable } from '@/core'
import globalStyles from '@/styles/globalStyles'
import { truncateText } from '@/utilities/helperFunctions'
import { TeamGray } from '@/assets/svg'
import { useSocket } from '@/providers/socket-context'
import { showToast, toastTypes } from '@/utilities/toastConfig'
import { RbSheetRef } from '@/core/RbSheetComponet'

interface ForwardUserSheetProps {
    selectedMessage: ChatItem | null;
}

const ForwardUserSheet = forwardRef<RbSheetRef, ForwardUserSheetProps>((props, ref) => {
    const { selectedMessage } = props;
    const { forwardMessage } = useSocket()
    const [search, setSearch] = useState<string>("")
    const [page, setPage] = useState<number>(1)
    const [chatData, setChatData] = useState<ChatItem[]>([])
    const [refreshing, setRefreshing] = useState(false)

    const { data, isFetching, isLoading, refetch } = useGetChatListsQuery(
        { page, limit: 10 },
        { refetchOnMountOrArgChange: true }
    )

    const handleRefresh = async () => {
        setRefreshing(true)
        setPage(1)
        await refetch()
        setRefreshing(false)
    }

    const handleLoadMore = () => {
        if (isFetching) return
        if (!data?.pagination) return
        if (page < data.pagination.pages) {
            setPage((prev) => prev + 1)
        }
    }

    useEffect(() => {
        if (!data?.data) return

        setChatData(prev => {
            const merged = page === 1 ? data.data : [...prev, ...data.data]

            const unique = Array.from(new Map(merged.map((item: ChatItem) => [item._id, item])).values()) as ChatItem[]

            return unique
        })
    }, [data, page])


    const renderItem = ({ item }: any) => (
        <Pressable style={styles.row} onPress={() => {
            if (selectedMessage) {
                forwardMessage(selectedMessage._id, item._id);
                showToast('Message Forwarded', 'Success', toastTypes.success);
                (ref as any).current?.close();
            }
        }}>
            <View style={globalStyles.rowJustify}>
                <AppText style={{ width: wp(62) }} variant={Variant.bodySemiBold}>{truncateText(item?.name, 53)}</AppText>
            </View>

            <View style={[globalStyles.rowJustify, { marginTop: hp(1) }]}>
                <View style={globalStyles.flexRowGap}>
                    <TeamGray height={wp(5)} width={wp(5)} />
                    <AppText color={colors.textGray} variant={Variant.caption}>
                        {item?.members?.length}
                    </AppText>
                </View>

                <View style={globalStyles.flexRowGap}>
                    <AppText color={colors.primary} variant={Variant.smallCaption}>
                        {moment(item?.lastMessage?.createdAt).format('hh:mm A')}
                    </AppText>
                </View>
            </View>
        </Pressable>
    )


    return (
        <View style={globalStyles.container}>

            <View style={styles.headerStyle}>
                <AppText variant={Variant.bodybold}>
                    Forward Message
                </AppText>
            </View>

            <AppSearch
                placeholder="Search Chats..."
                search={search}
                setSearch={setSearch}
                button={false}
                style={{ width: "100%" }}
            />

            <View style={{ flex: 1 }}>
                {isLoading ? (
                    <CustomeLoader />
                ) : (
                    <FlatList
                        data={chatData}
                        renderItem={renderItem}
                        keyExtractor={(item) => item._id}
                        showsVerticalScrollIndicator={false}
                        onEndReached={handleLoadMore}
                        contentContainerStyle={{
                            gap: hp(1),
                            paddingBottom: hp(2)
                        }}
                        onEndReachedThreshold={0.5}
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        ListFooterComponent={
                            isFetching && page > 1 ? (
                                <ActivityIndicator style={{ margin: 16 }} />
                            ) : null
                        }
                    />
                )}
            </View>
        </View>
    )
})

export default ForwardUserSheet

const styles = StyleSheet.create({
    headerStyle: {
        borderBottomWidth: 1,
        borderBottomColor: colors.borderGray,
        paddingBottom: hp(.8),
        marginBottom: hp(1)
    },
    row: {
        borderWidth: 1,
        borderColor: colors.borderGray2,
        borderRadius: wp(4),
        padding: hp(1),
        backgroundColor: colors.grayBg,
    },
})