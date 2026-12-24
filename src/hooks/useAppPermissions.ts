import { usePermissions } from "expo-media-library";
import {
  useCameraPermission,
  useMicrophonePermission,
} from "react-native-vision-camera";

export default function useAppPermissions() {
  const { hasPermission: hasCamera, requestPermission: requestCamera } =
    useCameraPermission();
  const { hasPermission: hasMicrophone, requestPermission: requestMicrophone } =
    useMicrophonePermission();
  const [mediaPermission, requestMediaPermission] = usePermissions({
    writeOnly: true,
    granularPermissions: ["photo"],
  });

  async function requestAllPermissions() {
    await requestCamera();
    await requestMicrophone();
    await requestMediaPermission();
  }

  const isLoading = !mediaPermission;

  let allGranted;
  if (isLoading) {
    allGranted = false;
  } else {
    allGranted = hasCamera && hasMicrophone && mediaPermission.granted;
  }

  return { isLoading, allGranted, requestAllPermissions };
}
