import AsyncStorage from "@react-native-async-storage/async-storage";

export type UserProfile = {
  fullName: string;
  email: string;

  // Habitudes alimentaires
  dietType: "Omnivore" | "Végétarien" | "Vegan" | "Pescétarien" | "Autre";
  mealsPerDay: 1 | 2 | 3 | 4 | 5;
  waterPerDayL: number; // e.g. 1.5
  activityLevel: "Faible" | "Modéré" | "Élevé";

  // Restrictions & préférences
  goals: {
    energie: boolean;
    immunite: boolean;
    detox: boolean;
    pertePoids: boolean;
    priseMasse: boolean;
  };
  restrictions: {
    sansGluten: boolean;
    sansLactose: boolean;
    sansSucre: boolean;
    halal: boolean;
  };

  // Antécédents médicaux (sensitive)
  medical: {
    diabetes: boolean;
    hypertension: boolean;
    cholesterol: boolean;
    allergies: string; // free text
    notes: string; // free text
  };

  updatedAt: string; // ISO
};

const KEY = "microvita:userProfile:v1";

export function defaultProfile(name: string, email: string): UserProfile {
  return {
    fullName: name || "Utilisateur",
    email: email || "—",

    dietType: "Omnivore",
    mealsPerDay: 3,
    waterPerDayL: 1.5,
    activityLevel: "Modéré",

    goals: {
      energie: true,
      immunite: true,
      detox: false,
      pertePoids: false,
      priseMasse: false,
    },
    restrictions: {
      sansGluten: false,
      sansLactose: false,
      sansSucre: false,
      halal: false,
    },

    medical: {
      diabetes: false,
      hypertension: false,
      cholesterol: false,
      allergies: "",
      notes: "",
    },

    updatedAt: new Date().toISOString(),
  };
}

export async function loadProfile(fallback: UserProfile): Promise<UserProfile> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as UserProfile;
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}

export async function saveProfile(profile: UserProfile) {
  const payload: UserProfile = {
    ...profile,
    updatedAt: new Date().toISOString(),
  };
  await AsyncStorage.setItem(KEY, JSON.stringify(payload));
  return payload;
}
