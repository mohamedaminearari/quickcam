import { CameraType, CameraView } from "expo-camera";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import FlipButton from "@/components/FlipButton";
import PermissionScreen from "@/components/PermissionScreen";
import ShutterButton from "@/components/ShutterButton";

import useAppPermissions from "@/hooks/useAppPermissions";
import useCapture from "@/hooks/useCapture";

export default function App() {
  const [facing, setFacing] = useState<CameraType>("back");
  const { isLoading, allGranted, requestAllPermissions } = useAppPermissions();
  const { ref, mode, takePicture, startRecording, onPressOut } = useCapture();

  if (isLoading) {
    return <View />;
  }

  if (!allGranted) {
    return <PermissionScreen onPress={requestAllPermissions} />;
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  return (
    <View style={styles.container}>
      <CameraView ref={ref} style={styles.camera} facing={facing} mode={mode} />
      <View style={styles.buttonContainer}>
        <ShutterButton
          onPress={takePicture}
          onLongPress={startRecording}
          onPressOut={onPressOut}
        />
        <FlipButton onPress={toggleCameraFacing} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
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
});
