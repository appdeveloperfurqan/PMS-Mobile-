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
import VectorIcons, { iconLibName } from "@/theme/vectorIcon";
import { colors, getFontSize, hp, wp } from "@/theme";
import { AppText } from "@/core";
import { Variant } from "@/core/AppText";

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
      <View

        style={[styles.chatItemCommon, isSent ? styles.send1 : styles.receive1]}
      >
        <View style={styles.audioContainer}>
          <Pressable style={{}} onPress={handlePlayPause} disabled={!sound}>
            {!sound ? (
              <ActivityIndicator size="large" />
            ) : !isPlaying ? (
              <VectorIcons
                name={iconLibName.FontAwesome6}
                iconName="play"
                size={wp(7)}
                color={isSent ? colors.borderGray : colors.black}
              />
            ) : (
              <VectorIcons
                name={iconLibName.FontAwesome6}
                iconName="pause"
                size={wp(7)}
                color={isSent ? colors.borderGray : colors.black}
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
            thumbStyle={[styles.thumbStyle, { backgroundColor: isSent ? colors.borderGray : colors.black }]}
            minimumTrackTintColor={isSent ?  colors.whiteF2 : colors.black}
            maximumTrackTintColor={isSent ? colors.grayOverlay  : colors.grayOverlay}
            trackStyle={{ height: 4}}
            

          />
        </View>
        <AppText color={isSent ? colors.borderGray : colors.black} variant={Variant.captionMedium}>
          {isPlaying
            ? formatDuration(Math.ceil(currentTime))
            : formatDuration(duration)}
        </AppText>
        <View style={styles.footer}>
          {item.starred && (
            <VectorIcons
              name={iconLibName.AntDesign}
              iconName="star"
              size={24}
              color="grey"
            />
          )}
          <AppText color={isSent ? colors.borderGray : colors.gray} variant={Variant.smallCaption} style={styles.timestampText}>12:00</AppText>
        </View>
      </View>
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
    backgroundColor: colors.primary,
  },
  receive1: {
    alignSelf: "flex-start",
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: colors.whiteF2,
  },
  audioContainer: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    height:hp(4)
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
    fontSize: getFontSize(12),
  },
  thumbStyle: {
    height: 15,
    width: 15,
    marginBottom: 2.5,
  },
  chatItemCommon: {
    borderRadius: 10,
  },
});

export default AudioPlayComponent;
