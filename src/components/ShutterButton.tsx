import { StyleSheet, TouchableOpacity, View } from "react-native";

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
    >
      <View style={[styles.circle, isRecording && styles.circleRecording]} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 80,
    height: 80,
    borderWidth: 5,
    borderRadius: 40,
    borderColor: "#fff",
  },
  circleRecording: {
    borderColor: "red",
  },
});
