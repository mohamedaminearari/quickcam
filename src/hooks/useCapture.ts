import { CameraMode, CameraView } from "expo-camera";
import { Asset } from "expo-media-library";
import { useRef, useState } from "react";

export default function useCapture() {
  const ref = useRef<CameraView>(null);
  const isRecording = useRef(false);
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
    isRecording.current = true;
    setMode("video");
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      if (!isRecording.current) return;
      const video = await ref.current?.recordAsync();
      if (video) {
        await Asset.create(video.uri);
      }
    } catch (error) {
      alert("Recording failed");
    } finally {
      setMode("picture");
    }
  };

  function onPressOut() {
    if (isRecording.current === true) {
      isRecording.current = false;
      ref.current?.stopRecording();
    }
  }

  return { ref, mode, takePicture, startRecording, onPressOut };
}
