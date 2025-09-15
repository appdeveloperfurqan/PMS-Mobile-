import { useState, useEffect } from "react"
import { Platform } from "react-native"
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
  const [audioSize, setAudioSize] = useState<number>(0)

  useEffect(() => {
    return () => {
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
      setAudioSize(0)
      setIsRecording(true)
    } catch (error: any) {
      console.error("Error in startRecording:", error.message)
    }
  }

  /**
   * Stops the recording and returns the latest path + size immediately
   */
  const stopRecording = async (): Promise<{ path: string; size: number } | undefined> => {
    const result = await audioRecorderPlayer.stopRecorder()
    audioRecorderPlayer.removeRecordBackListener()
    setIsRecording(false)
    setRecordTime("00:00:00")

    if (result) {
      try {
        const cleanPath = result.replace("file://", "")

        const exists = await RNFetchBlob.fs.exists(cleanPath)
        if (!exists) {
          console.warn("Audio file does not exist at:", cleanPath)
          return { path: result, size: 0 }
        }

        const stat = await RNFetchBlob.fs.stat(cleanPath)
        const sizeInBytes = Number(stat.size)

        // ✅ Update state for UI
        setAudioSize(sizeInBytes)
        setAudioPath(result)

        return { path: result, size: sizeInBytes } // ✅ Return fresh values
      } catch (err) {
        console.error("Error getting audio file size:", err)
        return { path: result, size: 0 }
      }
    }

    return undefined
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
    const fileName = `recording_${formattedDate}.m4a`

    return Platform.select<string | undefined>({
      ios: undefined, // let iOS handle default path
      android: `${RNFetchBlob.fs.dirs.CacheDir}/${fileName}`
    })
  }

  return {
    isRecording,
    recordTime,
    audioPath,
    audioSize,
    startRecording,
    stopRecording
  }
}

export default useAudioRecorder
