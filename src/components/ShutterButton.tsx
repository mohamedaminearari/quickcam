import { StyleSheet, TouchableOpacity, View } from "react-native";

type Props = {
  onPress: () => void;
  onLongPress: () => void;
  onPressOut: () => void;
};

export default function ShutterButton({
  onPress,
  onLongPress,
  onPressOut,
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      onPressOut={onPressOut}
    >
      <View style={styles.circle} />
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
});
