import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Dimensions,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { getUser } from "../src/lib/auth";
import {
    defaultProfile,
    loadProfile,
    saveProfile,
    UserProfile,
} from "../src/lib/profileStore";

const COLORS = {
  bg: "#EAF6EE",
  green: "#0A8F3C",
  greenDark: "#067232",
  card: "#FFFFFF",
  text: "#12301F",
  muted: "#6B7280",
  border: "rgba(0,0,0,0.10)",
};

const { width: W } = Dimensions.get("window");
const scale = W / 375;
const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(n, max));
const H_PADDING = Math.min(22, W * 0.06);

function TogglePill({
  label,
  value,
  onPress,
}: {
  label: string;
  value: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[
        styles.pill,
        value
          ? {
              backgroundColor: "rgba(10,143,60,0.12)",
              borderColor: "rgba(10,143,60,0.22)",
            }
          : { backgroundColor: "#F3F4F6", borderColor: "rgba(0,0,0,0.06)" },
      ]}
    >
      <Ionicons
        name={value ? "checkmark-circle" : "ellipse-outline"}
        size={clamp(16 * scale, 16, 18)}
        color={value ? COLORS.green : "rgba(0,0,0,0.25)"}
      />
      <Text style={[styles.pillText, !value && { color: "rgba(0,0,0,0.45)" }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default function EditProfile() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    (async () => {
      const u = await getUser();
      if (!u) {
        router.replace("/login");
        return;
      }
      const fallback = defaultProfile(u.name, u.email);
      const p = await loadProfile(fallback);
      setProfile(p);
    })();
  }, [router]);

  const setField = (patch: Partial<UserProfile>) => {
    setProfile((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const save = async () => {
    if (!profile) return;
    const saved = await saveProfile(profile);
    setProfile(saved);
    Alert.alert("Profil", "Enregistré ✅");
    router.back();
  };

  if (!profile) {
    return (
      <SafeAreaView
        style={[
          styles.safe,
          { alignItems: "center", justifyContent: "center" },
        ]}
      >
        <Text style={{ color: COLORS.muted, fontWeight: "800" }}>
          Chargement...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.85}
        >
          <Ionicons name="chevron-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Modifier profil</Text>
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={save}
          activeOpacity={0.85}
        >
          <Text style={styles.saveText}>Sauver</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Habitudes */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Habitudes alimentaires</Text>

          <Text style={styles.label}>Nom complet</Text>
          <TextInput
            style={styles.input}
            value={profile.fullName}
            onChangeText={(t) => setField({ fullName: t })}
            placeholder="Votre nom"
            placeholderTextColor="rgba(0,0,0,0.35)"
          />

          <Text style={styles.label}>Type d’alimentation</Text>
          <View style={styles.pillsRow}>
            {(
              [
                "Omnivore",
                "Végétarien",
                "Vegan",
                "Pescétarien",
                "Autre",
              ] as const
            ).map((t) => (
              <TouchableOpacity
                key={t}
                activeOpacity={0.9}
                onPress={() => setField({ dietType: t })}
                style={[
                  styles.choice,
                  profile.dietType === t && {
                    borderColor: "rgba(10,143,60,0.35)",
                    backgroundColor: "rgba(10,143,60,0.10)",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.choiceText,
                    profile.dietType === t && { color: COLORS.greenDark },
                  ]}
                >
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Repas / jour (1-5)</Text>
          <TextInput
            style={styles.input}
            value={String(profile.mealsPerDay)}
            onChangeText={(t) => {
              const n = Math.max(1, Math.min(5, Number(t) || 3)) as
                | 1
                | 2
                | 3
                | 4
                | 5;
              setField({ mealsPerDay: n });
            }}
            keyboardType="number-pad"
          />

          <Text style={styles.label}>Eau / jour (L)</Text>
          <TextInput
            style={styles.input}
            value={String(profile.waterPerDayL)}
            onChangeText={(t) =>
              setField({ waterPerDayL: Math.max(0, Number(t) || 0) })
            }
            keyboardType="decimal-pad"
          />

          <Text style={styles.label}>Niveau d’activité</Text>
          <View style={styles.pillsRow}>
            {(["Faible", "Modéré", "Élevé"] as const).map((t) => (
              <TouchableOpacity
                key={t}
                activeOpacity={0.9}
                onPress={() => setField({ activityLevel: t })}
                style={[
                  styles.choice,
                  profile.activityLevel === t && {
                    borderColor: "rgba(10,143,60,0.35)",
                    backgroundColor: "rgba(10,143,60,0.10)",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.choiceText,
                    profile.activityLevel === t && { color: COLORS.greenDark },
                  ]}
                >
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Goals */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Objectifs nutritionnels</Text>
          <View style={styles.pillsRow}>
            <TogglePill
              label="Énergie"
              value={profile.goals.energie}
              onPress={() =>
                setField({
                  goals: { ...profile.goals, energie: !profile.goals.energie },
                })
              }
            />
            <TogglePill
              label="Immunité"
              value={profile.goals.immunite}
              onPress={() =>
                setField({
                  goals: {
                    ...profile.goals,
                    immunite: !profile.goals.immunite,
                  },
                })
              }
            />
            <TogglePill
              label="Détox"
              value={profile.goals.detox}
              onPress={() =>
                setField({
                  goals: { ...profile.goals, detox: !profile.goals.detox },
                })
              }
            />
            <TogglePill
              label="Perte poids"
              value={profile.goals.pertePoids}
              onPress={() =>
                setField({
                  goals: {
                    ...profile.goals,
                    pertePoids: !profile.goals.pertePoids,
                  },
                })
              }
            />
            <TogglePill
              label="Prise masse"
              value={profile.goals.priseMasse}
              onPress={() =>
                setField({
                  goals: {
                    ...profile.goals,
                    priseMasse: !profile.goals.priseMasse,
                  },
                })
              }
            />
          </View>
        </View>

        {/* Restrictions */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Restrictions</Text>
          <View style={styles.pillsRow}>
            <TogglePill
              label="Sans gluten"
              value={profile.restrictions.sansGluten}
              onPress={() =>
                setField({
                  restrictions: {
                    ...profile.restrictions,
                    sansGluten: !profile.restrictions.sansGluten,
                  },
                })
              }
            />
            <TogglePill
              label="Sans lactose"
              value={profile.restrictions.sansLactose}
              onPress={() =>
                setField({
                  restrictions: {
                    ...profile.restrictions,
                    sansLactose: !profile.restrictions.sansLactose,
                  },
                })
              }
            />
            <TogglePill
              label="Sans sucre"
              value={profile.restrictions.sansSucre}
              onPress={() =>
                setField({
                  restrictions: {
                    ...profile.restrictions,
                    sansSucre: !profile.restrictions.sansSucre,
                  },
                })
              }
            />
            <TogglePill
              label="Halal"
              value={profile.restrictions.halal}
              onPress={() =>
                setField({
                  restrictions: {
                    ...profile.restrictions,
                    halal: !profile.restrictions.halal,
                  },
                })
              }
            />
          </View>
        </View>

        {/* Medical */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Antécédents médicaux</Text>

          <View style={styles.pillsRow}>
            <TogglePill
              label="Diabète"
              value={profile.medical.diabetes}
              onPress={() =>
                setField({
                  medical: {
                    ...profile.medical,
                    diabetes: !profile.medical.diabetes,
                  },
                })
              }
            />
            <TogglePill
              label="Hypertension"
              value={profile.medical.hypertension}
              onPress={() =>
                setField({
                  medical: {
                    ...profile.medical,
                    hypertension: !profile.medical.hypertension,
                  },
                })
              }
            />
            <TogglePill
              label="Cholestérol"
              value={profile.medical.cholesterol}
              onPress={() =>
                setField({
                  medical: {
                    ...profile.medical,
                    cholesterol: !profile.medical.cholesterol,
                  },
                })
              }
            />
          </View>

          <Text style={styles.label}>Allergies</Text>
          <TextInput
            style={styles.input}
            value={profile.medical.allergies}
            onChangeText={(t) =>
              setField({ medical: { ...profile.medical, allergies: t } })
            }
            placeholder="Ex: arachides, lait, pollen..."
            placeholderTextColor="rgba(0,0,0,0.35)"
          />

          <Text style={styles.label}>Notes médicales</Text>
          <TextInput
            style={[styles.input, { height: 90, textAlignVertical: "top" }]}
            multiline
            value={profile.medical.notes}
            onChangeText={(t) =>
              setField({ medical: { ...profile.medical, notes: t } })
            }
            placeholder="Ex: traitement, recommandations, autres..."
            placeholderTextColor="rgba(0,0,0,0.35)"
          />
        </View>

        <View style={{ height: 18 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },

  header: {
    backgroundColor: COLORS.green,
    paddingHorizontal: H_PADDING,
    paddingTop: 10,
    paddingBottom: 12,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    color: "#fff",
    fontWeight: "900",
    fontSize: clamp(16 * scale, 15, 18),
  },
  saveBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  saveText: { color: "#fff", fontWeight: "900" },

  scroll: { paddingHorizontal: H_PADDING, paddingBottom: 18, paddingTop: 12 },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 12,
  },

  sectionTitle: {
    fontWeight: "900",
    color: COLORS.greenDark,
    fontSize: clamp(14 * scale, 13, 16),
  },
  label: {
    marginTop: 12,
    color: COLORS.muted,
    fontWeight: "800",
    fontSize: clamp(12 * scale, 11, 13),
  },

  input: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    borderRadius: 14,
    padding: 12,
    backgroundColor: "#fff",
    fontWeight: "700",
    color: COLORS.text,
  },

  pillsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 10 },

  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
  },
  pillText: {
    fontWeight: "800",
    color: COLORS.greenDark,
    fontSize: clamp(12 * scale, 11, 13),
  },

  choice: {
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    backgroundColor: "#fff",
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  choiceText: {
    fontWeight: "800",
    color: "rgba(0,0,0,0.55)",
    fontSize: clamp(12 * scale, 11, 13),
  },
});
