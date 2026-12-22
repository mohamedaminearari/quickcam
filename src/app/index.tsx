import {
  CameraMode,
  CameraType,
  CameraView,
  useCameraPermissions,
  useMicrophonePermissions,
} from "expo-camera";
import { Asset, usePermissions } from "expo-media-library";
import { useRef, useState } from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  const ref = useRef<CameraView>(null);
  const isRecording = useRef(false);
  const [mode, setMode] = useState<CameraMode>("picture");
  const [facing, setFacing] = useState<CameraType>("back");
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [micPermission, requestMicPermission] = useMicrophonePermissions();
  const [mediaPermission, requestMediaPermission] = usePermissions({
    writeOnly: true,
    granularPermissions: ["photo"],
  });

  async function requestAllPermissions() {
    await requestCameraPermission();
    await requestMicPermission();
    await requestMediaPermission();
  }

  if (!cameraPermission || !micPermission || !mediaPermission) {
    // still loading.
    return <View />;
  }

  if (
    !cameraPermission.granted ||
    !micPermission.granted ||
    !mediaPermission.granted
  ) {
    // permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need camera, microphone and media access permissions
        </Text>
        <Button onPress={requestAllPermissions} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  const takePicture = async () => {
    try {
      const photo = await ref.current?.takePictureAsync();
      if (photo) {
        await Asset.create(photo.uri);
        alert("SAVED");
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
        alert("SAVED");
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

  return (
    <View style={styles.container}>
      <CameraView ref={ref} style={styles.camera} facing={facing} mode={mode} />
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={takePicture}
          onLongPress={startRecording}
          onPressOut={onPressOut}
        >
          <Text style={styles.text}>Take Picture</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
          <Text style={styles.text}>Flip Camera</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 64,
    flexDirection: "column",
    backgroundColor: "transparent",
    width: "100%",
    paddingVertical: 16,
  },
  button: {
    flex: 1,
    alignItems: "center",
    padding: 8,
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
});
