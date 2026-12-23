import { Button, StyleSheet, Text, View } from "react-native";

type Props = {
  onPress: () => void;
};

export default function PermissionScreen({ onPress }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.cell} />
      <View style={styles.cell}>
        <Text style={styles.message}>
          We need camera, microphone and media access permissions
        </Text>
      </View>
      <View style={styles.cell}>
        <Button onPress={onPress} title="grant permission" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
  },
  message: {
    fontSize: 20,
    textAlign: "center",
  },
  cell: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
