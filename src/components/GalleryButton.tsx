import Ionicons from "@expo/vector-icons/Ionicons";
import { TouchableOpacity } from "react-native";

type Props = {
  onPress: () => void;
};

export default function GalleryButton({ onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <Ionicons name="image-outline" size={40} color="white" />
    </TouchableOpacity>
  );
}
