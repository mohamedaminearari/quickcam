import Ionicons from "@expo/vector-icons/Ionicons";
import { useMemo, useRef, useState } from "react";
import { PanResponder, StyleSheet, View } from "react-native";

const HOLD_DELAY = 500;
const LOCK_DISTANCE = 60;

type Props = {
  onPress: () => void;
  onLongPress: () => void;
  onPressOut: () => void;
  onDrag: (distance: number) => void;
  onLock: () => void;
  isLocked: boolean;
  isRecording: boolean;
};

export default function ShutterButton({
  onPress,
  onLongPress,
  onPressOut,
  onDrag,
  onLock,
  isLocked,
  isRecording,
}: Props) {
  const handlers = useRef({
    onPress,
    onLongPress,
    onPressOut,
    onDrag,
    onLock,
    isLocked,
  });
  handlers.current = {
    onPress,
    onLongPress,
    onPressOut,
    onDrag,
    onLock,
    isLocked,
  };

  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const didHold = useRef(false);

  const startedLocked = useRef(false);
  const isOverLockRef = useRef(false);
  const [isOverLock, setIsOverLock] = useState(false);

  function updateOverLock(value: boolean) {
    if (isOverLockRef.current !== value) {
      isOverLockRef.current = value;
      setIsOverLock(value);
    }
  }

  function endTouch(isRelease: boolean) {
    if (holdTimer.current) clearTimeout(holdTimer.current);

    if (startedLocked.current) {
      if (isRelease) handlers.current.onPressOut();
    } else if (didHold.current) {
      if (isRelease && isOverLockRef.current) {
        handlers.current.onLock();
      } else {
        handlers.current.onPressOut();
      }
    } else if (isRelease) {
      handlers.current.onPress();
    }

    updateOverLock(false);
  }

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderTerminationRequest: () => false,

        onPanResponderGrant: () => {
          didHold.current = false;
          startedLocked.current = handlers.current.isLocked;
          if (startedLocked.current) return;

          holdTimer.current = setTimeout(() => {
            didHold.current = true;
            handlers.current.onLongPress();
          }, HOLD_DELAY);
        },

        onPanResponderMove: (_event, gesture) => {
          if (!didHold.current) return;
          handlers.current.onDrag(-gesture.dy);
          updateOverLock(gesture.dx > LOCK_DISTANCE);
        },

        onPanResponderRelease: () => endTouch(true),
        onPanResponderTerminate: () => endTouch(false),
      }),
    [],
  );

  return (
    <View
      {...panResponder.panHandlers}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      {isRecording ? (
        <Ionicons name="stop-circle-outline" size={88} color="white" />
      ) : (
        <Ionicons name="aperture-outline" size={88} color="white" />
      )}
      {isRecording && (
        <View style={styles.lock} pointerEvents="none">
          <Ionicons
            name={
              isLocked || isOverLock
                ? "lock-closed-outline"
                : "lock-open-outline"
            }
            size={32}
            color="white"
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  lock: {
    position: "absolute",
    left: 104,
    top: 28,
  },
});
