// src/components/CustomButton.tsx
import { Text, View, TouchableOpacity, StyleSheet } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
};

export default function CustomButton({
  title,
  onPress,
  variant = "primary",
}: Props) {
  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        style={[styles.button, variant === "secondary" && styles.secondary]}
        onPress={onPress}
      >
        <Text
          style={[
            styles.buttonTitle,
            variant === "secondary" && styles.buttonTitleSecondary,
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "90%",
    marginVertical: 8,
  },
  button: {
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    backgroundColor: "#1A1A33",
  },
  secondary: {
    backgroundColor: "#E8E6FA",
  },
  buttonTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  buttonTitleSecondary: {
    color: "#000",
  },
});