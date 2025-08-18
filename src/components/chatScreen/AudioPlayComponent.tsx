import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import Sound from "react-native-sound";
import { Slider } from "react-native-elements";
import LinearGradient from "react-native-linear-gradient";
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { colors, getFontSize, hp } from "@/theme";

interface AudioPlayComponentProps {
  item: {
    starred?: boolean;
    [key: string]: any;
  };
  file: string;
  myMsgs: any;
}

const AudioPlayComponent: React.FC<AudioPlayComponentProps> = ({
  item,
  file,
  myMsgs,
}) => {
  const isSent = !myMsgs;
  const [sound, setSound] = useState<Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [duration, setDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);

  const handlePlayPause = () => {
    if (sound) {
      if (isPlaying) {
        sound.pause();
      } else {
        sound.play(() => setIsPlaying(false));
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    return () => {
      if (sound) sound.release();
    };
  }, [sound]);

  useEffect(() => {
    if (file) {
      const soundObject = new Sound(file, undefined, (error) => {
        if (!error) {
          setSound(soundObject);
          setDuration(soundObject.getDuration());
        } else {
          console.error("Failed to load the sound", error);
        }
      });

      return () => {
        soundObject.release();
      };
    }
  }, [file]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (isPlaying && sound) {
        sound.getCurrentTime((seconds) => {
          setCurrentTime(seconds);
          if (duration - seconds < 1) {
            setTimeout(() => sound.getCurrentTime(setCurrentTime), 1000);
          }
        });
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isPlaying, sound, duration]);

  const handleSliderChange = (value: number) => {
    if (sound) {
      sound.setCurrentTime(value);
      setCurrentTime(value);
    }
  };

  return (
    <View style={isSent ? styles.send : styles.receive}>
      <LinearGradient
        colors={
          isSent
            ? ["#2C4957", "#2C4957", "#16252C"]
            : ["#454545", "#454545", "#222222"]
        }
        style={[styles.chatItemCommon, isSent ? styles.send1 : styles.receive1]}
      >
        <View style={styles.audioContainer}>
          <Pressable onPress={handlePlayPause} disabled={!sound}>
            {!sound ? (
              <ActivityIndicator size="large" />
            ) : !isPlaying ? (
              <VectorIcons
                name={iconLibName.Entypo}
                iconName="controller-play"
                size={36}
                color={colors.textGray}
              />
            ) : (
              <VectorIcons
                name={iconLibName.Entypo}
                iconName="controller-paus"
                size={36}
                color={colors.textGray}
              />
            )}
          </Pressable>
          <Slider
            style={styles.slider}
            step={0.001}
            maximumValue={duration}
            value={currentTime}
            onSlidingComplete={handleSliderChange}
            disabled={!sound}
            thumbStyle={styles.thumbStyle}
          />
        </View>
        <Text>
          {isPlaying
            ? formatDuration(Math.ceil(currentTime))
            : formatDuration(duration)}
        </Text>
        <View style={styles.footer}>
          {item.starred && (
            <VectorIcons
              name={iconLibName.AntDesign}
              iconName="star"
              size={24}
              color="grey"
            />
          )}
          <Text style={styles.timestampText}>12:00</Text>
        </View>
      </LinearGradient>
    </View>
  );
};

export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  const formattedHours = hours > 0 ? `${hours}:` : "";
  const formattedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
  const formattedSeconds =
    remainingSeconds < 10 ? `0${remainingSeconds}` : `${remainingSeconds}`;

  return `${formattedHours}${formattedMinutes}:${formattedSeconds}`;
};

const styles = StyleSheet.create({
  receive: {
    alignSelf: "flex-start",
    width: "75%",
  },
  send: {
    alignSelf: "flex-end",
    width: "75%",
  },
  send1: {
    alignSelf: "flex-end",
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  receive1: {
    alignSelf: "flex-start",
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  audioContainer: {
    flexDirection: "row",
    width: "100%",
  },
  slider: {
    flex: 1,
    marginLeft: 10,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
  },
  timestampText: {
    textAlign: "left",
    color: colors.textGray,
    marginTop: hp(1),
    fontSize: getFontSize(12),
  },
  thumbStyle: {
    height: 20,
    width: 20,
    backgroundColor: colors.gray,
  },
  chatItemCommon: {
    borderRadius: 10,
  },
});

export default AudioPlayComponent;
