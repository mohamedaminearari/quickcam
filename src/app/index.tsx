import { useState } from "react";
import { Linking, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Camera, TargetCameraPosition } from "react-native-vision-camera";

import FlipButton from "@/components/FlipButton";
import GalleryButton from "@/components/GalleryButton";
import PermissionScreen from "@/components/PermissionScreen";
import ShutterButton from "@/components/ShutterButton";

import useAppPermissions from "@/hooks/useAppPermissions";
import useCapture from "@/hooks/useCapture";

export default function App() {
  const insets = useSafeAreaInsets();
  const [facing, setFacing] = useState<TargetCameraPosition>("back");
  const { isLoading, allGranted, requestAllPermissions } = useAppPermissions();
  const {
    assetId,
    isRecording,
    photoOutput,
    videoOutput,
    takePicture,
    startRecording,
    onPressOut,
  } = useCapture();

  if (isLoading) {
    return <View style={{ flex: 1, backgroundColor: "#000" }} />;
  }

  if (!allGranted) {
    return <PermissionScreen onPress={requestAllPermissions} />;
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  async function openGallery() {
    try {
      await Linking.openURL(
        assetId ? assetId : "content://media/external/images/media",
      );
    } catch (error) {
      alert("couldnt open gallery");
    }
  }

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <View style={styles.topBar} />
      <Camera
        style={styles.camera}
        isActive={true}
        device={facing}
        outputs={[photoOutput, videoOutput]}
      />
      <View style={styles.buttonContainer}>
        <View style={styles.cell}>
          <GalleryButton onPress={openGallery} />
        </View>
        <View style={styles.cell}>
          <ShutterButton
            onPress={takePicture}
            onLongPress={startRecording}
            onPressOut={onPressOut}
            isRecording={isRecording}
          />
        </View>
        <View style={styles.cell}>
          <FlipButton onPress={toggleCameraFacing} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  topBar: {
    flex: 1,
  },
  camera: {
    width: "100%",
    aspectRatio: 3 / 4,
  },
  buttonContainer: {
    flex: 3,
    flexDirection: "row",
  },
  cell: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
