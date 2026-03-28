import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useTheme, useUser } from "../context/ThemeContext";

interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { setUser } = useUser();
  const { control, handleSubmit, watch, formState: { errors } } = useForm<RegisterFormData>();
  const pwd = watch("password");

  const onSubmit = (data: RegisterFormData) => {
    setUser({ email: data.email, firstName: "", lastName: "", photo: null });
    router.push("/SetupScreen");
  };

  return (
    <LinearGradient colors={theme.background} style={styles.background}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.kav}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Text style={[styles.header, { color: theme.text }]}>Create Account</Text>
            <Text style={[styles.sub, { color: theme.subText }]}>Join us today</Text>

            <Controller
              control={control}
              name="email"
              rules={{
                required: "Email is required",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" },
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, { backgroundColor: theme.input, borderColor: errors.email ? "#FF4D4D" : theme.inputBorder, color: theme.text }]}
                  placeholder="Email"
                  placeholderTextColor={theme.placeholderText}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}

            <Controller
              control={control}
              name="password"
              rules={{
                required: "Password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" },
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, { backgroundColor: theme.input, borderColor: errors.password ? "#FF4D4D" : theme.inputBorder, color: theme.text }]}
                  placeholder="Password"
                  placeholderTextColor={theme.placeholderText}
                  secureTextEntry
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.password && <Text style={styles.error}>{errors.password.message}</Text>}

            <Controller
              control={control}
              name="confirmPassword"
              rules={{
                required: "Please confirm your password",
                validate: (v) => v === pwd || "Passwords do not match",
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, { backgroundColor: theme.input, borderColor: errors.confirmPassword ? "#FF4D4D" : theme.inputBorder, color: theme.text }]}
                  placeholder="Confirm Password"
                  placeholderTextColor={theme.placeholderText}
                  secureTextEntry
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.confirmPassword && <Text style={styles.error}>{errors.confirmPassword.message}</Text>}

            <TouchableOpacity style={[styles.btn, { backgroundColor: theme.buttonBg }]} onPress={handleSubmit(onSubmit)}>
              <Text style={[styles.btnText, { color: theme.buttonText }]}>Register</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  kav: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  card: {
    width: "100%",
    maxWidth: 480,
    padding: "7%",
    borderRadius: 20,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 5,
  },
  header: { fontSize: 26, fontWeight: "800", textAlign: "center", letterSpacing: 1, marginBottom: 4 },
  sub: { fontSize: 14, textAlign: "center", marginBottom: 28, fontWeight: "300" },
  input: { width: "100%", paddingHorizontal: 16, paddingVertical: 18, borderRadius: 10, marginBottom: 16, fontSize: 15, borderWidth: 1 },
  error: { alignSelf: "flex-start", color: "#FF4D4D", fontSize: 12, marginBottom: 16, marginLeft: 2 },
  btn: { width: "100%", paddingVertical: 18, borderRadius: 10, marginTop: 16, alignItems: "center" },
  btnText: { fontWeight: "bold", fontSize: 16 },
});
