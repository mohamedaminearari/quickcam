import Ionicons from "@expo/vector-icons/Ionicons";
import { TouchableOpacity } from "react-native";

type Props = {
  flash: string;
  onPress: () => void;
};

export default function FlashButton({ flash, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      {flash === "on" ? (
        <Ionicons name="flash-outline" size={40} color="white" />
      ) : (
        <Ionicons name="flash-off-outline" size={40} color="white" />
      )}
    </TouchableOpacity>
  );
}
