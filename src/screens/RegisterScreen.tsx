// src/screens/RegisterScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../contexts/AuthContext';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/StackNavigator.tsx';

type RegisterNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Register'>;

interface Props {
  navigation: RegisterNavigationProp;
}

export default function RegisterScreen({ navigation }: Props) {
  const { login } = useAuth(); // Usamos login para simular registro

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    birthDate: '',
  });

  const handleRegister = () => {
    // Validaciones
    if (!form.fullName.trim()) return Alert.alert('Error', 'Nombre completo es requerido');
    if (!form.email.includes('@') || !form.email.endsWith('.edu')) return Alert.alert('Error', 'Debe ser correo .edu');
    if (form.password.length < 6) return Alert.alert('Error', 'Contraseña debe tener al menos 6 caracteres');
    if (form.password !== form.confirmPassword) return Alert.alert('Error', 'Las contraseñas no coinciden');
    if (!form.phone.trim()) return Alert.alert('Error', 'Teléfono es requerido');
    if (!form.birthDate.trim()) return Alert.alert('Error', 'Fecha de nacimiento es requerida');

    // Simular registro: usar login con email .edu
    const success = login(form.email);

    if (success) {
      Alert.alert('Éxito', 'Cuenta creada correctamente');
      navigation.replace('Tabs', { email: form.email });
    } else {
      Alert.alert('Error', 'Solo correos .edu permitidos');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Crear Cuenta</Text>

        <CustomInput
          type="text"
          placeholder="Nombre completo"
          value={form.fullName}
          onChange={(text) => setForm({ ...form, fullName: text })}
          required
        />

        <CustomInput
          type="email"
          placeholder="Correo (.edu)"
          value={form.email}
          onChange={(text) => setForm({ ...form, email: text })}
          required
        />

        <CustomInput
          type="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={(text) => setForm({ ...form, password: text })}
          required
        />

        <CustomInput
          type="password"
          placeholder="Confirmar contraseña"
          value={form.confirmPassword}
          onChange={(text) => setForm({ ...form, confirmPassword: text })}
          required
        />

        <CustomInput
          type="number"
          placeholder="Teléfono"
          value={form.phone}
          onChange={(text) => setForm({ ...form, phone: text })}
          required
        />

        <CustomInput
          type="text"
          placeholder="Fecha de nacimiento (DD/MM/AAAA)"
          value={form.birthDate}
          onChange={(text) => setForm({ ...form, birthDate: text })}
          required
        />

        <CustomButton title="Registrarse" onPress={handleRegister} />

        <CustomButton
          title="Volver al Login"
          variant="secondary"
          onPress={() => navigation.goBack()}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  scroll: { flexGrow: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 30, color: '#393434' },
});