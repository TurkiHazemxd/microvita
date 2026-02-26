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
  primary: "#000000",
  primaryLight: "#dff2e6",
  secondary: "#F59E0B",
  secondaryLight: "#FEF3C7",
  muted: "#6b7280",
  border: "rgba(0,0,0,0.08)",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  info: "#3B82F6",
  purple: "#8B5CF6",
  pink: "#EC4899",
  vitaminA: "#F97316",
  vitaminC: "#10B981",
  vitaminK: "#8B5CF6",
  iron: "#EC4899",
};

const { width: W } = Dimensions.get("window");
const P = Math.min(16, W * 0.04);

type DistributionChannel = {
  id: string;
  name: string;
  rating: number;
  image: any;
  description: string;
  products: string[];
  minOrder: string;
  deliveryTime: string;
  isFavorite: boolean;
  contact: {
    phone: string;
    email: string;
    website?: string;
  };
  openingHours: {
    day: string;
    hours: string;
  }[];
  certifications?: string[];
  additionalImages?: any[];
  scientificName?: string;
  benefits?: string[];
  taste?: string;
  dailyIntake?: {
    vitaminA?: string;
    vitaminC?: string;
    vitaminK?: string;
    iron?: string;
    calcium?: string;
  };
};

// Distribution channels data
const DISTRIBUTION_DATA: DistributionChannel[] = [
  {
    id: "1",
    name: "Chou Rouge",
    rating: 4.8,
    image: require("../../assets/images/chou1.png"),
    description:
      "Cress is a microgreen that has a rather tangy spicy flavor. Because of that, it has been commonly used as a natural seasoning for soups, salads or sandwiches. The taste is refreshing and easily distinguishable. To grow cress, you have to make sure to keep moisture at the minimum.",
    products: ["Micro-pousses", "Salades", "Fines herbes"],
    minOrder: "50 €",
    deliveryTime: "30-45 min",
    isFavorite: false,
    contact: {
      phone: "04 78 XX XX XX",
      email: "contact@jardinbio.fr",
      website: "www.jardinbio.fr",
    },
    openingHours: [
      { day: "Lundi - Vendredi", hours: "12h-14h30 | 19h-22h" },
      { day: "Samedi", hours: "19h-23h" },
      { day: "Dimanche", hours: "Fermé" },
    ],
    certifications: ["Bio", "Local"],
    additionalImages: [
      require("../../assets/images/chou2.png"),
      require("../../assets/images/chou3.png"),
    ],
    benefits: [
      "Riche en fer",
      "Détoxifiant",
      "Stimule l'énergie",
      "Antioxydant",
    ],
    taste: "Peppery, tangy",
    dailyIntake: {
      vitaminA: "45%",
      vitaminC: "30%",
      vitaminK: "200%",
      iron: "15%",
      calcium: "8%",
    },
  },
  {
    id: "2",
    name: "Oignon",
    rating: 4.6,
    image: require("../../assets/images/test.png"),
    description:
      "Les jeunes pousses d'oignon offrent une saveur douce et subtile. Riches en composés soufrés, elles soutiennent le système immunitaire et la vitalité.",
    products: ["Kits de culture", "Graines", "Micro-pousses fraîches"],
    minOrder: "25 €",
    deliveryTime: "15-30 min",
    isFavorite: true,
    contact: {
      phone: "04 72 XX XX XX",
      email: "contact@microgreenmarket.fr",
    },
    openingHours: [
      { day: "Lundi - Samedi", hours: "9h-20h" },
      { day: "Dimanche", hours: "10h-13h" },
    ],
    certifications: ["Bio"],
    additionalImages: [
      require("../../assets/images/onion.png"),
      require("../../assets/images/ion3.png"),
    ],
    scientificName: "Allium cepa",
    benefits: [
      "Immunostimulant",
      "Antibactérien",
      "Riche en quercétine",
      "Énergisant",
    ],
    taste: "Doux, subtil",
    dailyIntake: {
      vitaminA: "15%",
      vitaminC: "25%",
      vitaminK: "10%",
      iron: "5%",
      calcium: "6%",
    },
  },
  {
    id: "3",
    name: "Tournesol",
    rating: 4.5,
    image: require("../../assets/images/sun1.png"),
    description:
      "Les micro-pousses de tournesol ont un goût de noisette et une texture croquante. Excellente source de protéines végétales et de vitamine E.",
    products: ["Micro-pousses", "Légumes de saison", "Herbes aromatiques"],
    minOrder: "10 €",
    deliveryTime: "Sur place",
    isFavorite: false,
    contact: {
      phone: "06 XX XX XX XX",
      email: "producteurs@marchedessaveurs.fr",
    },
    openingHours: [
      { day: "Mercredi", hours: "7h-13h" },
      { day: "Samedi", hours: "7h-14h" },
    ],
    certifications: ["Agriculture Biologique", "Produit Local"],
    additionalImages: [
      require("../../assets/images/sun2.png"),
      require("../../assets/images/tourne.png"),
    ],
    scientificName: "Helianthus annuus",
    benefits: [
      "Protéines végétales",
      "Vitamine E",
      "Antioxydant",
      "Énergie durable",
    ],
    taste: "Noisette, croquant",
    dailyIntake: {
      vitaminA: "10%",
      vitaminC: "15%",
      vitaminK: "8%",
      iron: "12%",
      calcium: "7%",
    },
  },
  {
    id: "4",
    name: "Roquette",
    rating: 4.9,
    image: require("../../assets/images/argula.png"),
    description:
      "La roquette apporte une saveur poivrée et piquante. Riche en glucosinolates, elle stimule le métabolisme et renforce les défenses naturelles.",
    products: [
      "Micro-pousses premium",
      "Pousses de tournesol",
      "Mélanges exclusifs",
    ],
    minOrder: "15 €",
    deliveryTime: "24h",
    isFavorite: false,
    contact: {
      phone: "07 XX XX XX XX",
      email: "contact@fermeurbaine.com",
      website: "www.fermeurbaine.fr",
    },
    openingHours: [
      { day: "Mardi - Vendredi", hours: "14h-18h" },
      { day: "Samedi", hours: "10h-16h" },
    ],
    certifications: ["Hydroponie", "Zéro Pesticide"],
    additionalImages: [
      require("../../assets/images/argular2.png"),
      require("../../assets/images/argular3.png"),
    ],
    scientificName: "Eruca sativa",
    benefits: [
      "Stimule métabolisme",
      "Riche en calcium",
      "Antioxydant",
      "Détoxifiant",
    ],
    taste: "Poivré, piquant",
    dailyIntake: {
      vitaminA: "25%",
      vitaminC: "20%",
      vitaminK: "120%",
      iron: "10%",
      calcium: "16%",
    },
  },
  {
    id: "5",
    name: "Brocoli",
    rating: 4.7,
    image: require("../../assets/images/broc1.png"),
    description:
      "Les micro-pousses de brocoli sont concentrées en sulforaphane, un puissant antioxydant. Elles soutiennent la détoxification et l'immunité.",
    products: ["Plateaux repas", "Buffets", "Ateliers cuisine"],
    minOrder: "200 €",
    deliveryTime: "48h",
    isFavorite: true,
    contact: {
      phone: "04 82 XX XX XX",
      email: "contact@traiteurvegetal.fr",
      website: "www.traiteurvegetal.fr",
    },
    openingHours: [
      { day: "Lundi - Vendredi", hours: "9h-18h" },
      { day: "Samedi", hours: "Sur rendez-vous" },
    ],
    certifications: ["Traiteur Bio", "Éco-Responsable"],
    additionalImages: [
      require("../../assets/images/broc.png"),
      require("../../assets/images/boc2.png"),
    ],
    scientificName: "Brassica oleracea var. italica",
    benefits: [
      "Anti-inflammatoire",
      "Anti-diabétique",
      "Détoxifiant",
      "Immunostimulant",
    ],
    taste: "Doux, légèrement amer",
    dailyIntake: {
      vitaminA: "30%",
      vitaminC: "60%",
      vitaminK: "150%",
      iron: "8%",
      calcium: "7%",
    },
  },
  {
    id: "6",
    name: "Radis",
    rating: 4.6,
    image: require("../../assets/images/beet1.png"),
    description:
      "Les pousses de radis ont une saveur piquante et rafraîchissante. Elles stimulent la digestion et apportent une énergie rapide.",
    products: ["Micro-pousses", "Produits régionaux", "Paniers découverte"],
    minOrder: "20 €",
    deliveryTime: "1h",
    isFavorite: false,
    contact: {
      phone: "04 37 XX XX XX",
      email: "contact@epicerieparc.fr",
    },
    openingHours: [
      { day: "Mardi - Samedi", hours: "9h-20h" },
      { day: "Dimanche", hours: "9h-13h" },
    ],
    certifications: ["Commerce de Proximité"],
    additionalImages: [
      require("../../assets/images/beet2.png"),
      require("../../assets/images/beet3.png"),
    ],
    scientificName: "Raphanus sativus",
    benefits: ["Stimule digestion", "Riche en vitamine C"],
    taste: "Piquant, rafraîchissant",
    dailyIntake: {
      vitaminA: "12%",
      vitaminC: "35%",
      vitaminK: "15%",
      iron: "6%",
      calcium: "5%",
    },
  },
  {
    id: "7",
    name: "Chou Rouge",
    rating: 4.8,
    image: require("../../assets/images/chou1.png"),
    description:
      "Cress is a microgreen that has a rather tangy spicy flavor. Because of that, it has been commonly used as a natural seasoning for soups, salads or sandwiches. The taste is refreshing and easily distinguishable. To grow cress, you have to make sure to keep moisture at the minimum.",
    products: ["Micro-pousses", "Salades", "Fines herbes"],
    minOrder: "50 €",
    deliveryTime: "30-45 min",
    isFavorite: false,
    contact: {
      phone: "04 78 XX XX XX",
      email: "contact@jardinbio.fr",
      website: "www.jardinbio.fr",
    },
    openingHours: [
      { day: "Lundi - Vendredi", hours: "12h-14h30 | 19h-22h" },
      { day: "Samedi", hours: "19h-23h" },
      { day: "Dimanche", hours: "Fermé" },
    ],
    certifications: ["Bio", "Local"],
    additionalImages: [
      require("../../assets/images/chou2.png"),
      require("../../assets/images/chou3.png"),
    ],
    benefits: [
      "Riche en fer",
      "Détoxifiant",
      "Stimule l'énergie",
      "Antioxydant",
    ],
    taste: "Peppery, tangy",
    dailyIntake: {
      vitaminA: "45%",
      vitaminC: "30%",
      vitaminK: "200%",
      iron: "15%",
      calcium: "8%",
    },
  },
  {
    id: "8",
    name: "Roquette",
    rating: 4.9,
    image: require("../../assets/images/argula.png"),
    description:
      "La roquette apporte une saveur poivrée et piquante. Riche en glucosinolates, elle stimule le métabolisme et renforce les défenses naturelles.",
    products: [
      "Micro-pousses premium",
      "Pousses de tournesol",
      "Mélanges exclusifs",
    ],
    minOrder: "15 €",
    deliveryTime: "24h",
    isFavorite: false,
    contact: {
      phone: "07 XX XX XX XX",
      email: "contact@fermeurbaine.com",
      website: "www.fermeurbaine.fr",
    },
    openingHours: [
      { day: "Mardi - Vendredi", hours: "14h-18h" },
      { day: "Samedi", hours: "10h-16h" },
    ],
    certifications: ["Hydroponie", "Zéro Pesticide"],
    additionalImages: [
      require("../../assets/images/argular2.png"),
      require("../../assets/images/argular3.png"),
    ],
    scientificName: "Eruca sativa",
    benefits: [
      "Stimule métabolisme",
      "Riche en calcium",
      "Antioxydant",
      "Détoxifiant",
    ],
    taste: "Poivré, piquant",
    dailyIntake: {
      vitaminA: "25%",
      vitaminC: "20%",
      vitaminK: "120%",
      iron: "10%",
      calcium: "16%",
    },
  },
];

// Detail Modal Component - FROM MICROGREENS.TSX
function DistributionDetailModal({
  visible,
  channel,
  onClose,
  onToggleFavorite,
}: {
  visible: boolean;
  channel: DistributionChannel | null;
  onClose: () => void;
  onToggleFavorite: (channel: DistributionChannel) => void;
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!channel) return null;

  const handleThumbnailPress = (index: number) => {
    setCurrentImageIndex(index);
  };

  const allImages = [channel.image, ...(channel.additionalImages || [])];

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
          <Text style={styles.detailHeaderTitle}>Détails</Text>
          <TouchableOpacity
            onPress={() => onToggleFavorite(channel)}
            style={styles.detailFavoriteButton}
          >
            <Ionicons
              name={channel.isFavorite ? "heart" : "heart-outline"}
              size={24}
              color={channel.isFavorite ? COLORS.favorite : COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Main Image */}
          <View style={styles.detailImageContainer}>
            <Image
              source={allImages[currentImageIndex]}
              style={styles.detailImage}
              resizeMode="cover"
            />
          </View>

          {/* Additional Images - Thumbnails */}
          <View style={styles.detailThumbnailsContainer}>
            {allImages.map((img, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.detailThumbnailItem,
                  currentImageIndex === index &&
                    styles.detailThumbnailItemActive,
                ]}
                onPress={() => handleThumbnailPress(index)}
              >
                <Image
                  source={img}
                  style={styles.detailThumbnailImage}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </View>

          {/* Content Section */}
          <View style={styles.detailInfo}>
            {/* Scientific Name */}
            <Text style={styles.detailScientificName}>
              {channel.scientificName || channel.type}
            </Text>

            {/* Name and rating */}
            <View style={styles.detailNameRow}>
              <Text style={styles.detailName}>{channel.name}</Text>
              <View style={styles.detailRating}>
                <Ionicons name="star" size={16} color={COLORS.secondary} />
                <Text style={styles.detailRatingText}>{channel.rating}</Text>
              </View>
            </View>

            {/* Description */}
            <Text style={styles.detailDescription}>{channel.description}</Text>

            {/* Taste Section */}
            {channel.taste && (
              <View style={styles.detailTasteSection}>
                <Text style={styles.detailSectionTitle}>Taste</Text>
                <Text style={styles.detailTasteText}>{channel.taste}</Text>
              </View>
            )}

            {/* Benefits */}
            {channel.benefits && (
              <>
                <Text style={styles.detailSectionTitle}>Benefits</Text>
                <View style={styles.detailBenefitsGrid}>
                  {channel.benefits.map((benefit, index) => (
                    <View key={index} style={styles.detailBenefitChip}>
                      <Ionicons
                        name="checkmark-circle"
                        size={16}
                        color={COLORS.primary}
                      />
                      <Text style={styles.detailBenefitText}>{benefit}</Text>
                    </View>
                  ))}
                </View>
              </>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

// Main Component
export default function ChatScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [channels, setChannels] = useState(DISTRIBUTION_DATA);
  const [selectedChannel, setSelectedChannel] =
    useState<DistributionChannel | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const filteredChannels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return channels.filter((channel) => {
      const matchesSearch = !q || channel.name.toLowerCase().includes(q);

      return matchesSearch;
    });
  }, [searchQuery, channels]);

  const handleToggleFavorite = (channel: DistributionChannel) => {
    setChannels((prev) =>
      prev.map((c) =>
        c.id === channel.id ? { ...c, isFavorite: !c.isFavorite } : c,
      ),
    );
  };

  const handleChannelPress = (channel: DistributionChannel) => {
    setSelectedChannel(channel);
    setModalVisible(true);
  };

  const renderChannelCard = ({ item }: { item: DistributionChannel }) => (
    <TouchableOpacity
      style={styles.channelCard}
      activeOpacity={0.9}
      onPress={() => handleChannelPress(item)}
    >
      <Image source={item.image} style={styles.channelImage} />

      <View style={styles.channelContent}>
        <Text style={styles.channelName} numberOfLines={1}>
          {item.name}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.muted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher un point de vente..."
          placeholderTextColor={COLORS.muted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery !== "" && (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <Ionicons name="close-circle" size={18} color={COLORS.muted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Channels Grid */}
      <FlatList
        data={filteredChannels}
        renderItem={renderChannelCard}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.channelsList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="storefront-outline"
              size={60}
              color={COLORS.border}
            />
            <Text style={styles.emptyText}>Aucun point de vente trouvé</Text>
          </View>
        }
      />

      {/* Detail Modal */}
      <DistributionDetailModal
        visible={modalVisible}
        channel={selectedChannel}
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
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  headerPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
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
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  resultsContainer: {
    paddingHorizontal: P,
    marginBottom: 10,
  },
  resultsText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.muted,
  },
  channelsList: {
    paddingHorizontal: P,
    paddingBottom: 20,
  },
  columnWrapper: {
    gap: 12,
    marginBottom: 12,
  },
  channelCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  channelImage: {
    width: "100%",
    height: 120,
    backgroundColor: COLORS.primaryLight,
  },
  channelContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },
  channelName: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 4,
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

  // Detail Modal Styles - FROM MICROGREENS.TSX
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
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  detailImage: {
    width: "100%",
    height: "100%",
  },
  detailThumbnailsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    paddingHorizontal: 20,
    marginTop: 15,
    marginBottom: 10,
  },
  detailThumbnailItem: {
    width: 70,
    height: 70,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "transparent",
    overflow: "hidden",
    backgroundColor: COLORS.card,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  detailThumbnailItemActive: {
    borderColor: COLORS.primary,
  },
  detailThumbnailImage: {
    width: "100%",
    height: "100%",
  },
  detailInfo: {
    padding: 20,
  },
  detailScientificName: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: "500",
    fontStyle: "italic",
    marginBottom: 5,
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
  detailRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.secondaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  detailRatingText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.secondary,
  },
  detailDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.text,
    marginBottom: 20,
  },
  detailTasteSection: {
    marginBottom: 20,
  },
  detailSectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 10,
  },
  detailTasteText: {
    fontSize: 15,
    color: COLORS.text,
    fontStyle: "italic",
  },
  detailBenefitsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 20,
  },
  detailBenefitChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 25,
    gap: 6,
  },
  detailBenefitText: {
    fontSize: 13,
    fontWeight: "500",
    color: COLORS.primary,
  },
});
