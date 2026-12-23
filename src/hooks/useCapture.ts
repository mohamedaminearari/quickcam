import { CameraMode, CameraView } from "expo-camera";
import { Asset } from "expo-media-library";
import { useRef, useState } from "react";

export default function useCapture() {
  const ref = useRef<CameraView>(null);
  const isRecordingRef = useRef(false);
  const [isRecording, setIsRecording] = useState(false);
  const [mode, setMode] = useState<CameraMode>("picture");

  const takePicture = async () => {
    try {
      const photo = await ref.current?.takePictureAsync();
      if (photo) {
        await Asset.create(photo.uri);
      }
    } catch (error) {
      alert("ERROR SAVING");
    }
  };

  const startRecording = async () => {
    isRecordingRef.current = true;
    setIsRecording(true);
    setMode("video");
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      if (!isRecordingRef.current) return;
      const video = await ref.current?.recordAsync();
      if (video) {
        await Asset.create(video.uri);
      }
    } catch (error) {
      alert("Recording failed");
    } finally {
      isRecordingRef.current = false;
      setIsRecording(false);
      setMode("picture");
    }
  };

  function onPressOut() {
    if (isRecordingRef.current === true) {
      isRecordingRef.current = false;
      setIsRecording(false);
      ref.current?.stopRecording();
    }
  }

  return { ref, mode, isRecording, takePicture, startRecording, onPressOut };
}
