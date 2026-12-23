import { useCameraPermissions, useMicrophonePermissions } from "expo-camera";
import { usePermissions } from "expo-media-library";

export default function useAppPermissions() {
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

  const isLoading = !cameraPermission || !micPermission || !mediaPermission;

  let allGranted;
  if (isLoading) {
    allGranted = false;
  } else {
    allGranted =
      cameraPermission.granted &&
      micPermission.granted &&
      mediaPermission.granted;
  }

  return { isLoading, allGranted, requestAllPermissions };
}
