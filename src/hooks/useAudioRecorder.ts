import { useState, useEffect } from "react"
import { PermissionsAndroid, Platform } from "react-native"
import AudioRecorderPlayer, {
  AudioEncoderAndroidType,
  AudioSourceAndroidType,
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
  OutputFormatAndroidType,
  RecordBackType
} from "react-native-audio-recorder-player"
import RNFetchBlob from "react-native-blob-util"

const useAudioRecorder = () => {
  const [audioRecorderPlayer] = useState(() => new AudioRecorderPlayer())
  const [isRecording, setIsRecording] = useState<boolean>(false)
  const [recordTime, setRecordTime] = useState<string>("00:00:00")
  const [audioPath, setAudioPath] = useState<string>("")

  useEffect(() => {
    return () => {
      // Cleanup when component unmounts
      audioRecorderPlayer.removeRecordBackListener()
    }
  }, [audioRecorderPlayer])

  const startRecording = async (): Promise<void> => {
    try {
      const audioSet = {
        AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
        AudioSourceAndroid: AudioSourceAndroidType.MIC,
        AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.high,
        AVNumberOfChannelsKeyIOS: 2,
        AVFormatIDKeyIOS: AVEncodingOption.aac,
        OutputFormatAndroid: OutputFormatAndroidType.AAC_ADTS
      }

      const path = generateFilePath()
      const uri = await audioRecorderPlayer.startRecorder(path, audioSet)

      audioRecorderPlayer.addRecordBackListener((e: RecordBackType) => {
        setRecordTime(audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)))
      })

      setAudioPath(uri ?? "")
      setIsRecording(true)
    } catch (error: any) {
      console.error("Error in startRecording:", error.message)
    }
  }

  const stopRecording = async (): Promise<string | undefined> => {
    const result = await audioRecorderPlayer.stopRecorder()
    audioRecorderPlayer.removeRecordBackListener()
    setIsRecording(false)
    setRecordTime("00:00:00")

    return result
  }

  const generateFilePath = (): string | undefined => {
    const currentDate = new Date()
    const formattedDate = `${currentDate.getDate().toString().padStart(2, "0")}_${currentDate
      .getHours()
      .toString()
      .padStart(2, "0")}${currentDate.getMinutes().toString().padStart(2, "0")}${currentDate
      .getSeconds()
      .toString()
      .padStart(2, "0")}`
    const fileName = `recording_${formattedDate}.wav`

    return Platform.select<string | undefined>({
      ios: undefined,
      android: `${RNFetchBlob.fs.dirs.DownloadDir}/${fileName}`
    })
  }

  return {
    isRecording,
    recordTime,
    audioPath,
    startRecording,
    stopRecording
  }
}

export default useAudioRecorder
