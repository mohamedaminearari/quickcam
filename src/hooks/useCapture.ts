import { Asset } from "expo-media-library";
import { useRef, useState } from "react";

import {
  CommonResolutions,
  Recorder,
  usePhotoOutput,
  useVideoOutput,
} from "react-native-vision-camera";

type Props = {
  flash: string;
};

export default function useCapture({ flash }: Props) {
  const [assetId, setAssetId] = useState("");
  const isRecordingRef = useRef(false);
  const [isRecording, setIsRecording] = useState(false);

  const [isLocked, setIsLocked] = useState(false);

  const recorderRef = useRef<Recorder>(null);

  const photoOutput = usePhotoOutput({
    targetResolution: CommonResolutions.FHD_16_9,
  });
  const videoOutput = useVideoOutput({
    enableAudio: true,
    targetResolution: CommonResolutions.FHD_16_9,
  });

  function resetRecording() {
    isRecordingRef.current = false;
    setIsRecording(false);
    setIsLocked(false);
  }

  function lockRecording() {
    if (isRecordingRef.current) {
      setIsLocked(true);
    }
  }

  async function saveToGallery(path: string) {
    const asset = await Asset.create("file://" + path);
    setAssetId(asset.id);
  }

  const takePicture = async () => {
    try {
      const { filePath } = await photoOutput.capturePhotoToFile(
        { enableShutterSound: false, flashMode: flash === "on" ? "on" : "off" },
        {},
      );
      await saveToGallery(filePath);
    } catch (error) {
      alert("ERROR SAVING");
    }
  };

  const startRecording = async () => {
    isRecordingRef.current = true;
    setIsRecording(true);
    try {
      const recorder = await videoOutput.createRecorder({});
      if (!isRecordingRef.current) return;
      recorderRef.current = recorder;
      await recorder.startRecording(
        async (path) => {
          try {
            await await saveToGallery(path);
          } catch (error) {
            alert("saving the Recording failed");
          }
        },
        (error) => {
          alert("Recording failed");
          resetRecording();
        },
      );
    } catch (error) {
      alert("Recording failed");
      resetRecording();
    }
  };

  async function onPressOut() {
    if (isRecordingRef.current === true) {
      resetRecording();
      try {
        await recorderRef.current?.stopRecording();
      } catch (error) {}
    }
  }

  return {
    assetId,
    isLocked,
    isRecording,
    photoOutput,
    videoOutput,
    takePicture,
    startRecording,
    onPressOut,
    lockRecording,
  };
}
