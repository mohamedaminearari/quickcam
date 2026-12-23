import { StyleSheet, Text, TouchableOpacity } from "react-native";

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
      style={styles.button}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressOut={onPressOut}
    >
      <Text style={styles.text}>Take Picture</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    alignItems: "center",
    padding: 8,
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
});
