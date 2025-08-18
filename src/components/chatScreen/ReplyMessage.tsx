import { AppText } from '@/core';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from "react-native-linear-gradient";

interface ReplyMessageProps {
    username: string;
    previewMessage: string;
    fullMessage: string;
    time: string;
    isSent: boolean;
    onClose?: () => void;
}

const ReplyMessage: React.FC<ReplyMessageProps> = ({
    username,
    previewMessage,
    fullMessage,
    time,
    isSent,
    onClose,
}) => {
    return (
        <View style={styles.container}>
            {/* Header Section */}
            <View style={[styles.messagePreviewContainer, { padding: 10 }]}>
                <AppText style={styles.username}>@{username}</AppText>
                <AppText style={styles.previewMessage}>{previewMessage}</AppText>
            </View>

            {/* Full Message Section */}
            <LinearGradient
                colors={
                    isSent
                        ? ['#454545', '#454545', '#222222']
                        : ['#2C4957', '#2C4957', '#16252C']
                } // Gradients for sent/received
                style={isSent ? styles.sentMessage : styles.receivedMessage}
            >
                <AppText style={styles.fullMessageText}>{fullMessage}</AppText>
                <View style={styles.messageFooter}>
                    <AppText style={styles.timeText}>{time}</AppText>
                </View>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#111',
        borderRadius: 10,
        borderWidth: 1,
    },
    messagePreviewContainer: {
        flexDirection: 'column',
    },
    username: {
        color: '#0A84FF',
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 4,
    },
    previewMessage: {
        color: '#777', 
        fontSize: 14,
    },
    fullMessageText: {
        color: '#EDEDED',
        fontSize: 14,
        lineHeight: 20, 
    },
    messageFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    timeText: {
        color: '#999', 
        fontSize: 12,
    },
    sentMessage: {
        backgroundColor: '#222D3A',
        padding: 10,
        borderBottomRightRadius: 10,
        borderBottomLeftRadius: 10,
    },
    receivedMessage: {
        backgroundColor: '#454545',
        padding: 10,
        borderBottomRightRadius: 10,
        borderBottomLeftRadius: 10,
    },
});

export default ReplyMessage;
