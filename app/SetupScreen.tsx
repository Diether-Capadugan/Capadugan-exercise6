import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useTheme, useUser } from "../context/ThemeContext";

interface SetupFormData {
  firstName: string;
  lastName: string;
}

export default function SetupScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { user, setUser } = useUser();
  const [image, setImage] = useState<string | null>(null);
  const { control, handleSubmit, formState: { errors } } = useForm<SetupFormData>();

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const onSubmit = (data: SetupFormData) => {
    setUser({
      email: user?.email ?? "",
      firstName: data.firstName,
      lastName: data.lastName,
      photo: image,
    });
    router.replace("/HomeScreen");
  };

  return (
    <LinearGradient colors={theme.background} style={styles.background}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.kav}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <Text style={[styles.header, { color: theme.text }]}>Profile Setup</Text>
            <Text style={[styles.sub, { color: theme.subText }]}>Tell us about yourself</Text>

            <TouchableOpacity style={styles.photoPicker} onPress={pickImage}>
              {image ? (
                <Image source={{ uri: image }} style={styles.photo} />
              ) : (
                <View style={[styles.photoPlaceholder, { borderColor: theme.inputBorder }]}>
                  <Text style={{ color: theme.subText, fontSize: 12, textAlign: "center" }}>
                    Tap to add{"\n"}photo
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            <Controller
              control={control}
              name="firstName"
              rules={{
                required: "First name is required",
                minLength: { value: 2, message: "Must be at least 2 characters" },
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, { backgroundColor: theme.input, borderColor: errors.firstName ? "#FF4D4D" : theme.inputBorder, color: theme.text }]}
                  placeholder="First Name"
                  placeholderTextColor={theme.placeholderText}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.firstName && <Text style={styles.error}>{errors.firstName.message}</Text>}

            <Controller
              control={control}
              name="lastName"
              rules={{
                required: "Last name is required",
                minLength: { value: 2, message: "Must be at least 2 characters" },
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, { backgroundColor: theme.input, borderColor: errors.lastName ? "#FF4D4D" : theme.inputBorder, color: theme.text }]}
                  placeholder="Last Name"
                  placeholderTextColor={theme.placeholderText}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.lastName && <Text style={styles.error}>{errors.lastName.message}</Text>}

            <TouchableOpacity style={[styles.btn, { backgroundColor: theme.buttonBg }]} onPress={handleSubmit(onSubmit)}>
              <Text style={[styles.btnText, { color: theme.buttonText }]}>Complete Setup</Text>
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
  header: { fontSize: 28, fontWeight: "900", marginBottom: 4 },
  sub: { fontSize: 14, fontWeight: "300", marginBottom: 20 },
  input: { width: "100%", paddingHorizontal: 16, paddingVertical: 18, borderRadius: 10, marginBottom: 16, borderWidth: 1, fontSize: 15 },
  error: { alignSelf: "flex-start", color: "#FF4D4D", fontSize: 12, marginBottom: 16, marginLeft: 2 },
  btn: { width: "100%", paddingVertical: 18, borderRadius: 10, marginTop: 16, alignItems: "center" },
  btnText: { fontWeight: "bold", fontSize: 16 },
  photoPicker: { marginBottom: 20 },
  photoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(128,128,128,0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderStyle: "dashed",
  },
  photo: { width: 100, height: 100, borderRadius: 50 },
});
