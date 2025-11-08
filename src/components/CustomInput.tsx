// src/components/CustomInput.tsx
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardTypeOptions,
} from "react-native";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";

type Props = {
  required?: boolean;
  type?: "text" | "email" | "password" | "number";
  value: string;
  placeholder: string;
  onChange: (text: string) => void;
};

export default function CustomInput({
  type = "text",
  required,
  value,
  placeholder,
  onChange,
}: Props) {
  const [isSecureText, setIsSecureText] = useState(type === "password");
  const isPasswordField = type === "password";

  const icon = type === "email" ? "email" : type === "password" ? "lock" : "text";

  const keyboardType: KeyboardTypeOptions =
    type === "email"
      ? "email-address"
      : type === "number"
      ? "numeric"
      : "default";

  // Validación
  const getError = (): string | null => {
    if (required && !value) return "Este campo es obligatorio";
    if (type === "email" && value && !value.includes("@")) return "Correo inválido";
    if (type === "password" && value && value.length < 6)
      return "Mínimo 6 caracteres";
    return null;
  };

  const error = getError();

  return (
    <View style={styles.wrapper}>
      <View style={[styles.inputContainer, error && styles.inputError]}>
        <MaterialIcons name={icon as any} size={20} color="#666" />

        <TextInput
          placeholder={placeholder}
          value={value}
          onChangeText={onChange}
          secureTextEntry={isSecureText}
          keyboardType={keyboardType}
          style={styles.input}
          autoCapitalize={type === "email" ? "none" : "sentences"}
        />

        {isPasswordField && (
          <TouchableOpacity
            onPress={() => setIsSecureText(!isSecureText)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name={isSecureText ? "eye-off" : "eye"}
              size={22}
              color="#666"
            />
          </TouchableOpacity>
        )}
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 13,
    backgroundColor: "#f9f9f9",
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  inputError: {
    borderColor: "#e74c3c",
  },
  errorText: {
    color: "#e74c3c",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});