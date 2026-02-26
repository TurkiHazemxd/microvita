import { Ionicons } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const COLORS = {
  bg: "#f6f7f6",
  card: "#ffffff",
  primary: "#050706",
  primaryLight: "#dff2e6",
  muted: "#6b7280",
  border: "rgba(0,0,0,0.08)",
  favorite: "#f59e0b",
  time: "#10B981",
  difficulty: "#000000",
  text: "#000000",
};

const { width: W } = Dimensions.get("window");
const P = Math.min(16, W * 0.04);

// Recipe data
const RECIPES_DATA = [
  {
    id: "1",
    name: "Salade de micro-pousses",
    image: require("../../assets/images/tarte.png"),
    time: "15 min",
    difficulty: "Facile",
    calories: "245 kcal",
    author: "Chef Marie",
    rating: 4.8,
    ingredients: [
      "50g de roquette",
      "30g de micro-pousses de tournesol",
      "20g de micro-pousses de radis",
      "1 citron",
      "2 cuillères d'huile d'olive",
      "Sel et poivre",
    ],
    instructions: [
      "Laver soigneusement toutes les micro-pousses",
      "Les sécher délicatement avec du papier absorbant",
      "Presser le citron pour en extraire le jus",
      "Dans un bol, mélanger le jus de citron avec l'huile d'olive",
      "Ajouter le sel et le poivre selon votre goût",
      "Mélanger les micro-pousses avec la vinaigrette",
      "Servir immédiatement",
    ],
    isFavorite: false,
  },
  {
    id: "2",
    name: "Bol protéiné",
    image: require("../../assets/images/ac.png"),
    time: "20 min",
    difficulty: "Moyen",
    calories: "380 kcal",
    author: "Chef Thomas",
    rating: 4.5,
    ingredients: [
      "100g de quinoa",
      "50g de micro-pousses de pois",
      "1 avocat",
      "50g de feta",
      "Quelques feuilles de menthe",
      "Jus de citron",
    ],
    instructions: [
      "Cuire le quinoa selon les instructions du paquet",
      "Laisser refroidir",
      "Couper l'avocat en dés",
      "Émietter la feta",
      "Laver les micro-pousses de pois",
      "Mélanger tous les ingrédients dans un bol",
      "Ajouter le jus de citron et assaisonner",
    ],
    isFavorite: false,
  },
  {
    id: "3",
    name: "Tartine à l'avocat",
    image: require("../../assets/images/ae.png"),
    time: "10 min",
    difficulty: "Facile",
    calories: "280 kcal",
    author: "Chef Sophie",
    rating: 4.9,
    ingredients: [
      "2 tranches de pain complet",
      "1 avocat bien mûr",
      "30g de micro-pousses de radis",
      "Jus de citron",
      "Fleur de sel",
      "Huile d'olive",
    ],
    instructions: [
      "Faire griller les tranches de pain",
      "Écraser l'avocat à la fourchette",
      "Ajouter le jus de citron et la fleur de sel",
      "Tartiner l'avocat sur le pain grillé",
      "Disposer les micro-pousses de radis sur le dessus",
      "Arroser d'un filet d'huile d'olive",
    ],
    isFavorite: false,
  },
  {
    id: "4",
    name: "Smoothie vert",
    image: require("../../assets/images/tarte.png"),
    time: "8 min",
    difficulty: "Facile",
    calories: "180 kcal",
    author: "Chef Julie",
    rating: 4.6,
    ingredients: [
      "1 banane",
      "50g d'épinards",
      "20g de micro-pousses de pois",
      "1 pomme verte",
      "1 morceau de gingembre",
      "200ml d'eau de coco",
    ],
    instructions: [
      "Laver tous les ingrédients",
      "Éplucher la banane et la pomme",
      "Couper la pomme en morceaux",
      "Peler le gingembre",
      "Mettre tous les ingrédients dans un blender",
      "Mixer jusqu'à obtention d'une texture lisse",
      "Servir frais",
    ],
    isFavorite: false,
  },
  {
    id: "5",
    name: "Tarte aux micro-pousses",
    image: require("../../assets/images/tarte.png"),
    time: "35 min",
    difficulty: "Moyen",
    calories: "320 kcal",
    author: "Chef Pierre",
    rating: 4.7,
    ingredients: [
      "1 pâte brisée",
      "150g de micro-pousses (mélange)",
      "3 œufs",
      "20cl de crème fraîche",
      "50g de fromage râpé",
      "Sel, poivre, muscade",
    ],
    instructions: [
      "Préchauffer le four à 180°C",
      "Étaler la pâte dans un moule à tarte",
      "Piquer le fond avec une fourchette",
      "Laver et sécher les micro-pousses",
      "Dans un bol, battre les œufs avec la crème",
      "Ajouter le fromage, le sel, le poivre et la muscade",
      "Disposer les micro-pousses sur la pâte",
      "Verser l'appareil par-dessus",
      "Enfourner pour 30 minutes",
    ],
    isFavorite: false,
  },
  {
    id: "6",
    name: "Salade d'été",
    image: require("../../assets/images/ae.png"),
    time: "12 min",
    difficulty: "Facile",
    calories: "210 kcal",
    author: "Chef Emma",
    rating: 4.5,
    ingredients: [
      "Concombre",
      "Tomates cerises",
      "Micro-pousses de roquette",
      "Feta",
      "Olives noires",
      "Huile d'olive",
      "Vinaigre balsamique",
    ],
    instructions: [
      "Laver tous les légumes",
      "Couper le concombre en rondelles",
      "Couper les tomates cerises en deux",
      "Émietter la feta",
      "Mélanger tous les ingrédients dans un saladier",
      "Préparer une vinaigrette avec huile et vinaigre",
      "Assaisonner et servir",
    ],
    isFavorite: false,
  },
];

// Recipe Detail Modal Component
function RecipeDetailModal({
  visible,
  recipe,
  onClose,
  onToggleFavorite,
}: {
  visible: boolean;
  recipe: (typeof RECIPES_DATA)[0] | null;
  onClose: () => void;
  onToggleFavorite: (recipe: (typeof RECIPES_DATA)[0]) => void;
}) {
  if (!recipe) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.detailContainer}>
        {/* Header with back button */}
        <View style={styles.detailHeader}>
          <TouchableOpacity onPress={onClose} style={styles.detailBackButton}>
            <Ionicons name="chevron-back" size={28} color={COLORS.primary} />
          </TouchableOpacity>
          <Text style={styles.detailHeaderTitle}>Recette</Text>
          <TouchableOpacity
            onPress={() => onToggleFavorite(recipe)}
            style={styles.detailFavoriteButton}
          >
            <Ionicons
              name={recipe.isFavorite ? "heart" : "heart-outline"}
              size={24}
              color={recipe.isFavorite ? COLORS.favorite : COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Recipe Image */}
          <View style={styles.detailImageContainer}>
            <Image
              source={recipe.image}
              style={styles.detailImage}
              resizeMode="cover"
            />
          </View>

          {/* Recipe Info */}
          <View style={styles.detailInfo}>
            <View style={styles.detailNameRow}>
              <Text style={styles.detailName}>{recipe.name}</Text>
              <View style={styles.detailTimeBadge}>
                <Ionicons name="time" size={16} color={COLORS.time} />
                <Text style={styles.detailTimeText}>{recipe.time}</Text>
              </View>
            </View>

            <Text style={styles.detailAuthor}> {recipe.author}</Text>

            {/* Ingredients Section */}
            <Text style={styles.detailSectionTitle}>Ingrédients</Text>
            <View style={styles.detailIngredients}>
              {recipe.ingredients.map((ingredient, index) => (
                <View key={index} style={styles.detailIngredientItem}>
                  <Ionicons name="leaf" size={16} color={COLORS.primary} />
                  <Text style={styles.detailIngredientText}>{ingredient}</Text>
                </View>
              ))}
            </View>

            {/* Instructions Section */}
            <Text style={styles.detailSectionTitle}>Instructions</Text>
            <View style={styles.detailInstructions}>
              {recipe.instructions.map((step, index) => (
                <View key={index} style={styles.detailInstructionItem}>
                  <View style={styles.detailInstructionNumber}>
                    <Text style={styles.detailInstructionNumberText}>
                      {index + 1}
                    </Text>
                  </View>
                  <Text style={styles.detailInstructionText}>{step}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

// Main Recipe Screen Component
export default function RecettesScreen({ navigation }: any) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState<
    (typeof RECIPES_DATA)[0] | null
  >(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [recipes, setRecipes] = useState(RECIPES_DATA);

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return recipes.filter((recipe) => recipe.name.toLowerCase().includes(q));
  }, [searchQuery, recipes]);

  const handleRecipePress = (recipe: (typeof RECIPES_DATA)[0]) => {
    setSelectedRecipe(recipe);
    setModalVisible(true);
  };

  const handleToggleFavorite = (recipe: (typeof RECIPES_DATA)[0]) => {
    setRecipes((prev) =>
      prev.map((r) =>
        r.id === recipe.id ? { ...r, isFavorite: !r.isFavorite } : r,
      ),
    );
  };

  const renderRecipeCard = ({ item }: { item: (typeof RECIPES_DATA)[0] }) => (
    <TouchableOpacity
      style={styles.recipeCard}
      activeOpacity={0.9}
      onPress={() => handleRecipePress(item)}
    >
      <Image source={item.image} style={styles.recipeCardImage} />

      <TouchableOpacity
        style={styles.recipeCardFavorite}
        onPress={() => handleToggleFavorite(item)}
      >
        <Ionicons
          name={item.isFavorite ? "heart" : "heart-outline"}
          size={20}
          color={item.isFavorite ? COLORS.favorite : "#FFFFFF"}
        />
      </TouchableOpacity>

      <View style={styles.recipeCardContent}>
        <Text style={styles.recipeCardTitle} numberOfLines={1}>
          {item.name}
        </Text>

        <View style={styles.recipeCardMeta}>
          <View style={styles.recipeCardMetaItem}>
            <Ionicons name="time" size={12} color={COLORS.time} />
            <Text style={styles.recipeCardMetaText}>{item.time}</Text>
          </View>
          <View style={styles.recipeCardMetaItem}>
            <Ionicons name="star" size={12} color={COLORS.favorite} />
            <Text style={styles.recipeCardMetaText}>{item.rating}</Text>
          </View>
        </View>

        <Text style={styles.recipeCardAuthor}>par {item.author}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={20}
          color={COLORS.muted}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher une recette..."
          placeholderTextColor={COLORS.muted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery !== "" && (
          <TouchableOpacity
            onPress={() => setSearchQuery("")}
            style={styles.searchClear}
          >
            <Ionicons name="close-circle" size={18} color={COLORS.muted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Recipes Grid */}
      <FlatList
        key="one-column-list"
        data={filteredRecipes}
        renderItem={renderRecipeCard}
        keyExtractor={(item) => item.id}
        numColumns={1}
        contentContainerStyle={styles.recipesList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="restaurant-outline"
              size={60}
              color={COLORS.border}
            />
            <Text style={styles.emptyText}>Aucune recette trouvée</Text>
          </View>
        }
      />

      {/* Recipe Detail Modal */}
      <RecipeDetailModal
        visible={modalVisible}
        recipe={selectedRecipe}
        onClose={() => setModalVisible(false)}
        onToggleFavorite={handleToggleFavorite}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerBack: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  headerPlaceholder: {
    width: 40,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    marginHorizontal: P,
    marginTop: 15,
    marginBottom: 10,
    paddingHorizontal: 15,
    height: 45,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  searchClear: {
    padding: 5,
  },
  recipesList: {
    paddingHorizontal: P,
    paddingTop: 10,
    paddingLeft: 10,
    paddingRight: 10,
    paddingBottom: 20,
  },
  recipeCard: {
    width: "100%",
    backgroundColor: COLORS.card,
    borderRadius: 20,
    marginBottom: 15,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  recipeCardImage: {
    width: "100%",
    height: 200,
    backgroundColor: COLORS.primaryLight,
  },
  recipeCardFavorite: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(0,0,0,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  recipeCardContent: {
    padding: 12,
  },
  recipeCardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 6,
  },
  recipeCardMeta: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 6,
  },
  recipeCardMetaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  recipeCardMetaText: {
    fontSize: 11,
    color: COLORS.muted,
    fontWeight: "500",
  },
  recipeCardAuthor: {
    fontSize: 10,
    color: COLORS.primary,
    fontWeight: "600",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 50,
  },
  emptyText: {
    marginTop: 10,
    fontSize: 14,
    color: COLORS.muted,
    fontWeight: "600",
  },

  // Detail Modal Styles - UPDATED
  detailContainer: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  detailHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: COLORS.bg,
  },
  detailBackButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  detailHeaderTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.primary,
  },
  detailFavoriteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  detailImageContainer: {
    width: "100%",
    height: 250,
    position: "relative",
  },
  detailImage: {
    width: "100%",
    height: "100%",
  },
  detailInfo: {
    padding: 20,
  },
  detailNameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  detailName: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.primary,
    flex: 1,
    marginRight: 12,
  },
  detailTimeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  detailTimeText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.time,
  },
  detailAuthor: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "500",
    marginBottom: 24,
    fontStyle: "italic",
  },
  detailSectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.primary,
    marginTop: 20,
    marginBottom: 15,
  },
  detailIngredients: {
    gap: 10,
  },
  detailIngredientItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  detailIngredientText: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
    flex: 1,
  },
  detailInstructions: {
    gap: 15,
  },
  detailInstructionItem: {
    flexDirection: "row",
    gap: 12,
  },
  detailInstructionNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  detailInstructionNumberText: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.primary,
  },
  detailInstructionText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.text,
    fontWeight: "700",
  },
});
