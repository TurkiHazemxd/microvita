import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Dimensions,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { AuthedUser, getUser, signOut } from "../../../src/lib/auth";

const COLORS = {
  bg: "#f6f7f6",
  card: "#ffffff",
  primary: "#0b6e4f",
  primaryLight: "#dff2e6",
  secondary: "#F59E0B",
  muted: "#6b7280",
  border: "rgba(0,0,0,0.08)",
  danger: "#EF4444",
  text: "#1F2937",
};

const { width: W } = Dimensions.get("window");
const P = Math.min(20, W * 0.05);

type UserStats = {
  recipesCreated: number;
  recipesSaved: number;
  distributions: number;
};

export default function ProfileScreen() {
  const router = useRouter();
  const [user, setUser] = useState<AuthedUser | null>(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const currentUser = await getUser();
    setUser(currentUser);
  };

  // Get initials from name
  const getUserInitials = () => {
    if (!user?.name) return "U";
    const names = user.name.split(" ");
    if (names.length >= 2) {
      return (names[0][0] + names[1][0]).toUpperCase();
    }
    return user.name.substring(0, 2).toUpperCase();
  };

  const handleLogout = async () => {
    Alert.alert("Déconnexion", "Êtes-vous sûr de vouloir vous déconnecter ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Se déconnecter",
        style: "destructive",
        onPress: async () => {
          await signOut();
          router.replace("/login");
        },
      },
    ]);
  };

  const userStats: UserStats = {
    recipesCreated: 24,
    recipesSaved: 156,
    distributions: 12,
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{getUserInitials()}</Text>
              </View>
            </View>
            <Text style={styles.userName}>{user?.name || "Chargement..."}</Text>
            <Text style={styles.userEmail}>
              {user?.email || "Chargement..."}
            </Text>
          </View>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Ionicons
              name="restaurant-outline"
              size={24}
              color={COLORS.primary}
            />
            <Text style={styles.statNumber}>{userStats.recipesCreated}</Text>
            <Text style={styles.statLabel}>Recettes créées</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="heart-outline" size={24} color={COLORS.secondary} />
            <Text style={styles.statNumber}>{userStats.recipesSaved}</Text>
            <Text style={styles.statLabel}>Favoris</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons
              name="storefront-outline"
              size={24}
              color={COLORS.primary}
            />
            <Text style={styles.statNumber}>{userStats.distributions}</Text>
            <Text style={styles.statLabel}>Circuits</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>Mon Compte</Text>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Ionicons
                name="person-outline"
                size={22}
                color={COLORS.primary}
              />
              <Text style={styles.menuItemText}>Informations personnelles</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.muted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Ionicons name="heart-outline" size={22} color={COLORS.primary} />
              <Text style={styles.menuItemText}>Mes favoris</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.muted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Ionicons
                name="restaurant-outline"
                size={22}
                color={COLORS.primary}
              />
              <Text style={styles.menuItemText}>Mes recettes</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.muted} />
          </TouchableOpacity>
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>Paramètres</Text>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Ionicons
                name="notifications-outline"
                size={22}
                color={COLORS.primary}
              />
              <Text style={styles.menuItemText}>Notifications</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.muted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Ionicons
                name="language-outline"
                size={22}
                color={COLORS.primary}
              />
              <Text style={styles.menuItemText}>Langue</Text>
            </View>
            <Text style={styles.menuItemValue}>Français</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Ionicons name="moon-outline" size={22} color={COLORS.primary} />
              <Text style={styles.menuItemText}>Mode sombre</Text>
            </View>
            <Text style={styles.menuItemValue}>Désactivé</Text>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color={COLORS.danger} />
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 30,
    paddingBottom: 50,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    alignItems: "center",
  },
  avatarContainer: {
    marginBottom: 15,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  avatarText: {
    fontSize: 32,
    fontWeight: "700",
    color: COLORS.primary,
  },
  userName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: "#FFFFFF",
    opacity: 0.9,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: -25,
    marginHorizontal: P,
    marginBottom: 25,
  },
  statCard: {
    backgroundColor: COLORS.card,
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 5,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 2,
  },
  menuSection: {
    backgroundColor: COLORS.card,
    marginHorizontal: P,
    marginBottom: 15,
    borderRadius: 15,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  menuSectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 5,
    paddingHorizontal: 10,
    paddingTop: 5,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  menuItemText: {
    fontSize: 15,
    color: COLORS.text,
  },
  menuItemValue: {
    fontSize: 14,
    color: COLORS.muted,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.card,
    marginHorizontal: P,
    marginTop: 10,
    marginBottom: 20,
    padding: 15,
    borderRadius: 15,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.danger,
  },
  footer: {
    alignItems: "center",
    marginBottom: 20,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.muted,
  },
});
