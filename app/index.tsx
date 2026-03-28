import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useTheme, useUser } from "../context/ThemeContext";

interface LoginFormData {
  email: string;
  password: string;
}

export default function LoginScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { setUser } = useUser();
  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>();

  const onSubmit = (data: LoginFormData) => {
    setUser({ email: data.email, firstName: "", lastName: "", photo: null });
    router.replace("/HomeScreen");
  };

  return (
    <LinearGradient colors={theme.background} style={styles.background}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.kav}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Text style={[styles.header, { color: theme.text }]}>Welcome</Text>
            <Text style={[styles.sub, { color: theme.subText }]}>Log in to your account</Text>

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
              rules={{ required: "Password is required" }}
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

            <TouchableOpacity style={[styles.btn, { backgroundColor: theme.buttonBg }]} onPress={handleSubmit(onSubmit)}>
              <Text style={[styles.btnText, { color: theme.buttonText }]}>Sign In</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/RegisterScreen")}>
              <Text style={[styles.link, { color: theme.subText }]}>
                New here?{" "}
                <Text style={{ color: theme.accent, fontWeight: "bold" }}>Create Account</Text>
              </Text>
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
    borderRadius: 28,
    borderWidth: 1,
    alignItems: "center",
  },
  header: { fontSize: 30, fontWeight: "900", marginBottom: 6 },
  sub: { fontSize: 14, textAlign: "center", marginBottom: 24, fontWeight: "300" },
  input: { width: "100%", paddingHorizontal: 16, paddingVertical: 18, borderRadius: 10, marginBottom: 16, borderWidth: 1, fontSize: 15 },
  error: { alignSelf: "flex-start", color: "#FF4D4D", fontSize: 12, marginBottom: 16, marginLeft: 2 },
  btn: { width: "100%", paddingVertical: 18, borderRadius: 10, marginTop: 16, alignItems: "center" },
  btnText: { fontWeight: "bold", fontSize: 16 },
  link: { marginTop: 20, fontSize: 14 },
});
