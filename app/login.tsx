import { useRouter } from "expo-router";
import React, { useState } from "react";

import {
  Alert,
  Dimensions,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { DEMO_ACCOUNT, signIn } from "../src/lib/auth"; // ✅ added

const COLORS = {
  bg: "#e2f3e5",
  primary: "#008000",
  headline: "#1a4d2e",
  sub: "#4f6f52",
  white: "#ffffff",
  muted: "#6b7280",
  border: "rgba(0,0,0,0.12)",
};

const { width: W, height: H } = Dimensions.get("window");
const H_PADDING = Math.min(24, W * 0.06);

export default function Login() {
  const router = useRouter();

  // Prefilled demo account
  const [email, setEmail] = useState(DEMO_ACCOUNT.email);
  const [password, setPassword] = useState(DEMO_ACCOUNT.password);
  const [loading, setLoading] = useState(false);

  const onLogin = async () => {
    if (loading) return;

    setLoading(true);
    try {
      const res = await signIn(email, password);

      if (!res.ok) {
        Alert.alert("Connexion", res.message);
        return;
      }

      router.replace("/(tabs)/home");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        {/* Image header */}
        <View style={styles.imageHeader}>
          <Image
            source={require("../assets/images/bav.png")}
            style={styles.headerImage}
            resizeMode="cover"
          />
        </View>

        {/* Content */}
        <View style={styles.contentCard}>
          {/* Floating logo */}
          <View style={styles.logoPill}>
            <Text style={styles.logoText}>🌿 MicroVita</Text>
          </View>

          <Text style={styles.headline}>Bon retour</Text>

          <TextInput
            placeholder="Email"
            placeholderTextColor={COLORS.muted}
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            placeholder="Mot de passe"
            placeholderTextColor={COLORS.muted}
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={onLogin} // ✅ changed
          >
            <Text style={styles.primaryText}>
              {loading ? "..." : "SE CONNECTER"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.replace("/register")}>
            <Text style={styles.link}>Pas de compte ? Créer un compte</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f0f0f0" },
  container: { flex: 1, backgroundColor: COLORS.bg },

  imageHeader: {
    height: H * 0.45,
    width: "100%",
  },
  headerImage: {
    width: "100%",
    height: "100%",
  },

  contentCard: {
    flex: 1,
    paddingHorizontal: H_PADDING,
    paddingTop: 50,
    alignItems: "center",
  },

  logoPill: {
    position: "absolute",
    top: -20,
    alignSelf: "center",
    backgroundColor: COLORS.white,
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 25,
    elevation: 3,
  },

  logoText: {
    color: COLORS.primary,
    fontWeight: "800",
    fontSize: 16,
  },

  headline: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.headline,
    marginBottom: 20,
  },

  input: {
    width: "100%",
    maxWidth: 320,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    backgroundColor: COLORS.white,
  },

  primaryBtn: {
    width: "100%",
    maxWidth: 320,
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
  },

  primaryText: {
    color: COLORS.white,
    fontWeight: "700",
  },

  link: {
    marginTop: 14,
    color: COLORS.primary,
    fontWeight: "600",
  },
});
