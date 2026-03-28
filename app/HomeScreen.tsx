import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTheme, useUser } from "../context/ThemeContext";

export default function HomeScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { user, clearUser } = useUser();

  const initials =
    user?.firstName && user?.lastName
      ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
      : user?.email?.[0]?.toUpperCase() ?? "?";

  const handleSignOut = () => {
    clearUser();
    router.replace("/");
  };

  return (
    <LinearGradient colors={theme.background} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.background}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>

          {/* Avatar */}
          <View style={styles.avatarWrapper}>
            {user?.photo ? (
              <Image source={{ uri: user.photo }} style={styles.avatar} />
            ) : (
              <LinearGradient colors={["#007AFF", "#0055CC"]} style={styles.avatarFallback}>
                <Text style={styles.initials}>{initials}</Text>
              </LinearGradient>
            )}
            <View style={[styles.onlineDot, { borderColor: theme.background[0] }]} />
          </View>

          {/* Name & Email */}
          {user?.firstName ? (
            <Text style={[styles.fullName, { color: theme.text }]}>
              {user.firstName} {user.lastName}
            </Text>
          ) : (
            <Text style={[styles.fullName, { color: theme.text }]}>Welcome!</Text>
          )}
          <Text style={[styles.email, { color: theme.subText }]}>{user?.email ?? ""}</Text>

          {/* Divider */}
          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

          {/* Info Rows */}
          <View style={styles.infoGrid}>
            <InfoRow icon="person-outline" label="First Name" value={user?.firstName || "—"} theme={theme} />
            <InfoRow icon="person-outline" label="Last Name" value={user?.lastName || "—"} theme={theme} />
            <InfoRow icon="mail-outline" label="Email" value={user?.email || "—"} theme={theme} />
            <InfoRow icon="shield-checkmark-outline" label="Account Status" value="Active" theme={theme} accent />
          </View>
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={[styles.signOutBtn, { borderColor: theme.cardBorder }]} onPress={handleSignOut}>
          <Ionicons name="log-out-outline" size={18} color="#FF4D4D" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

      </ScrollView>
    </LinearGradient>
  );
}

function InfoRow({ icon, label, value, theme, accent }: {
  icon: any; label: string; value: string; theme: any; accent?: boolean;
}) {
  return (
    <View style={[styles.infoRow, { borderBottomColor: theme.cardBorder }]}>
      <View style={styles.infoLeft}>
        <Ionicons name={icon} size={16} color={theme.subText} style={{ marginRight: 8 }} />
        <Text style={[styles.infoLabel, { color: theme.subText }]}>{label}</Text>
      </View>
      <Text style={[styles.infoValue, { color: accent ? "#34C759" : theme.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  scroll: { flexGrow: 1, alignItems: "center", padding: 24, paddingBottom: 40 },

  profileCard: {
    width: "100%",
    maxWidth: 480,
    borderRadius: 28,
    borderWidth: 1,
    padding: "7%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 10,
  },

  avatarWrapper: { position: "relative", marginBottom: 16 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  avatarFallback: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  initials: { fontSize: 36, fontWeight: "800", color: "#fff" },
  onlineDot: {
    position: "absolute",
    bottom: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#34C759",
    borderWidth: 2,
  },

  fullName: { fontSize: 24, fontWeight: "800", marginBottom: 4, textAlign: "center" },
  email: { fontSize: 14, marginBottom: 20, textAlign: "center" },

  divider: { width: "100%", height: 1, marginBottom: 16 },

  infoGrid: { width: "100%" },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  infoLeft: { flexDirection: "row", alignItems: "center" },
  infoLabel: { fontSize: 14 },
  infoValue: { fontSize: 14, fontWeight: "600", flexShrink: 1, textAlign: "right", marginLeft: 8 },

  signOutBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 24,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 14,
    borderWidth: 1,
  },
  signOutText: { color: "#FF4D4D", fontWeight: "600", fontSize: 15 },
});
