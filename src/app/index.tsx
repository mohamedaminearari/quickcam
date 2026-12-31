import { useRef, useState } from "react";
import { Linking, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ZOOM_STEP = 0.05;
const ZOOM_PER_PIXEL = 0.02;

import {
  Camera,
  CameraRef,
  TargetCameraPosition,
  TorchMode,
  useCameraDevice,
} from "react-native-vision-camera";

import FlashButton from "@/components/FlashButton";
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
    isLocked,
    isRecording,
    photoOutput,
    videoOutput,
    takePicture,
    startRecording,
    onPressOut,
    lockRecording,
  } = useCapture();
  const device = useCameraDevice(facing);
  const cameraRef = useRef<CameraRef>(null);
  const [torch, setTorch] = useState<TorchMode>("off");

  if (isLoading) {
    return <View style={{ flex: 1, backgroundColor: "#000" }} />;
  }

  if (!allGranted) {
    return <PermissionScreen onPress={requestAllPermissions} />;
  }

  async function toggleCameraTorch() {
    const next = torch === "off" ? "on" : "off";
    try {
      await cameraRef.current?.controller?.setTorchMode(next);
      setTorch(next);
    } catch (error) {}
  }

  function toggleCameraFacing() {
    if (isRecording) return;
    setFacing((current) => (current === "back" ? "front" : "back"));
    setTorch("off");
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

  if (!device) {
    return <View />;
  }

  const applyZoom = async (value: number) => {
    try {
      await cameraRef.current?.controller?.setZoom(value);
    } catch (error) {}
  };

  const handleDrag = (distanceUp: number) => {
    const wanted =
      Math.round((1 + distanceUp * ZOOM_PER_PIXEL) / ZOOM_STEP) * ZOOM_STEP;

    applyZoom(Math.min(Math.max(wanted, device.minZoom), device.maxZoom));
  };

  const handleRelease = () => {
    onPressOut();
    applyZoom(1);
  };

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <Camera
        style={StyleSheet.absoluteFill}
        isActive={true}
        device={device}
        outputs={[photoOutput, videoOutput]}
        constraints={[
          { fps: 60 },
          { resolutionBias: photoOutput },
          { resolutionBias: videoOutput },
        ]}
        resizeMode="cover"
        ref={cameraRef}

        // enableNativeZoomGesture={true}
        // enableSmoothAutoFocus={true}
        // enableNativeTapToFocusGesture={true}
      />
      <View style={[styles.topBar, { paddingTop: insets.top + 12 }]}>
        <View />
        <View />
        {device.hasTorch && (
          <FlashButton flash={torch} onPress={toggleCameraTorch} />
        )}
      </View>
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 24 }]}>
        <GalleryButton onPress={openGallery} />
        <ShutterButton
          onPress={takePicture}
          onLongPress={startRecording}
          onPressOut={handleRelease}
          onDrag={handleDrag}
          onLock={lockRecording}
          isLocked={isLocked}
          isRecording={isRecording}
        />
        <FlipButton onPress={toggleCameraFacing} />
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
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 24,
  },
});
