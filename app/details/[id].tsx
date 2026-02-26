import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { DATA } from "../(tabs)/microgreens"; // re-use the same DATA

const COLORS = {
  bg: "#f6f7f6",
  card: "#ffffff",
  primary: "#0b6e4f",
  headline: "#1a4d2e",
  muted: "#6b7280",
  border: "rgba(0,0,0,0.10)",
  chipBg: "#e8f5e9",
};

export default function MicrogreenDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const item = useMemo(() => DATA.find((x) => x.id === id), [id]);

  if (!item) {
    return (
      <View
        style={[
          styles.screen,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Text style={{ color: COLORS.muted, fontWeight: "900" }}>
          Micro-pousse introuvable
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ marginTop: 12 }}
        >
          <Text style={{ color: COLORS.primary, fontWeight: "900" }}>
            Retour
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingBottom: 24 }}
    >
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)/microgreens")}
          style={styles.backBtn}
        >
          <Ionicons name="chevron-back" size={18} color={COLORS.headline} />
        </TouchableOpacity>
        <Text style={styles.topTitle}>Détails</Text>
        <View style={{ width: 36 }} />
      </View>

      {/* Image */}
      <View style={styles.hero}>
        {item.image ? (
          <Image
            source={item.image}
            style={styles.heroImg}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.heroPlaceholder}>
            <Ionicons name="leaf" size={40} color={COLORS.primary} />
          </View>
        )}
      </View>

      {/* Content */}
      <View style={styles.card}>
        <Text style={styles.name}>{item.name}</Text>
        {!!item.latin && <Text style={styles.latin}>{item.latin}</Text>}

        <View style={styles.kcalRow}>
          <Ionicons name="flash" size={16} color={COLORS.primary} />
          <Text style={styles.kcalText}>{item.kcalPer100g} kcal / 100g</Text>
        </View>

        {/* Benefits */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bénéfices</Text>
          <View style={styles.chipsRow}>
            {item.benefits.map((b) => (
              <View key={b} style={styles.chip}>
                <Text style={styles.chipText}>{b}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.desc}>{item.description}</Text>
        </View>

        {/* Tips */}
        {!!item.tips?.length && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Conseils d’utilisation</Text>
            {item.tips.map((t, idx) => (
              <View key={`${t}-${idx}`} style={styles.tipRow}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.tipText}>{t}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg },

  topBar: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  topTitle: { fontSize: 16, fontWeight: "900", color: COLORS.headline },

  hero: {
    marginHorizontal: 16,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.chipBg,
    height: 220,
  },
  heroImg: { width: "100%", height: "100%" },
  heroPlaceholder: { flex: 1, alignItems: "center", justifyContent: "center" },

  card: {
    marginTop: 12,
    marginHorizontal: 16,
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },

  name: { fontSize: 22, fontWeight: "900", color: COLORS.headline },
  latin: { marginTop: 4, color: COLORS.muted, fontWeight: "700" },

  kcalRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
  },
  kcalText: { color: COLORS.primary, fontWeight: "900" },

  section: { marginTop: 16 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: COLORS.headline,
    marginBottom: 10,
  },

  chipsRow: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  chip: {
    backgroundColor: COLORS.chipBg,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  chipText: { color: COLORS.primary, fontWeight: "900", fontSize: 12 },

  desc: { color: COLORS.muted, fontWeight: "600", lineHeight: 20 },

  tipRow: { flexDirection: "row", gap: 8, marginTop: 6 },
  bullet: { color: COLORS.primary, fontWeight: "900" },
  tipText: { color: COLORS.muted, fontWeight: "700", flex: 1 },
});
