import Ionicons from "@expo/vector-icons/Ionicons";
import { TouchableOpacity } from "react-native";

type Props = {
  onPress: () => void;
  onLongPress: () => void;
  onPressOut: () => void;
  isRecording: boolean;
};

export default function ShutterButton({
  onPress,
  onLongPress,
  onPressOut,
  isRecording,
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      onPressOut={onPressOut}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      {isRecording ? (
        <Ionicons name="stop-circle-outline" size={88} color="white" />
      ) : (
        <Ionicons name="aperture-outline" size={88} color="white" />
      )}
    </TouchableOpacity>
  );
}
