import { Button, StyleSheet, Text, View } from "react-native";

type Props = {
  onPress: () => void;
};

export default function PermissionScreen({ onPress }: Props) {
  return (
    <View style={styles.container}>
      <View />
      <Text style={styles.message}>
        We need camera, microphone and media access permissions
      </Text>
      <Button onPress={onPress} title="grant permission" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-around",
  },
  message: {
    fontSize: 20,
    textAlign: "center",
  },
});
