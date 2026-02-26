import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const COLORS = {
  bg: "#f6f7f6",
  card: "#ffffff",
  primary: "#0b6e4f",
  primaryLight: "#dff2e6",
  secondary: "#F59E0B",
  secondaryLight: "#FEF3C7",
  muted: "#6b7280",
  border: "rgba(0,0,0,0.08)",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  info: "#3B82F6",
};

interface Distributor {
  id: string;
  name: string;
  type: "Restaurant" | "Point de Vente" | "Fournisseur";
  city: string;
  phone: string;
  products: {
    name: string;
    image: any;
  }[];
  address?: string;
  openingHours?: string;
  deliveryAvailable?: boolean;
  minOrder?: string;
  paymentMethods?: string[];
  certifications?: string[];
}

const productImages = {
  brocoli: require("../../assets/images/broc1.png"),
  radis: require("../../assets/images/beet1.png"),
  lentille: require("../../assets/images/chou1.png"),
  tournesol: require("../../assets/images/sun1.png"),
  roquette: require("../../assets/images/argula.png"),
  ble: require("../../assets/images/broc1.png"),
  poisChiche: require("../../assets/images/beet1.png"),
};

const distributorsData: Distributor[] = [
  {
    id: "1",
    name: "GreenBite Restaurant",
    type: "Restaurant",
    city: "Tunis",
    phone: "+216 20 000 000",
    products: [
      { name: "Brocoli", image: productImages.brocoli },
      { name: "Radis", image: productImages.radis },
      { name: "Lentille", image: productImages.lentille },
    ],
    address: "15 Avenue Habib Bourguiba, Tunis",
    openingHours: "10h - 22h",
    deliveryAvailable: true,
    minOrder: "50 DT",
    paymentMethods: ["Espèces", "Carte"],
    certifications: ["Bio"],
  },
  {
    id: "2",
    name: "BioMarket Centre",
    type: "Point de Vente",
    city: "Sfax",
    phone: "+216 55 111 111",
    products: [
      { name: "Tournesol", image: productImages.tournesol },
      { name: "Roquette", image: productImages.roquette },
    ],
    address: "8 Rue de la Liberté, Sfax",
    openingHours: "9h - 20h",
    deliveryAvailable: false,
    minOrder: "20 DT",
    paymentMethods: ["Espèces", "Carte", "Mobile Money"],
    certifications: ["Local"],
  },
  {
    id: "3",
    name: "FreshGrow Supplier",
    type: "Fournisseur",
    city: "Nabeul",
    phone: "+216 99 222 222",
    products: [
      { name: "Blé", image: productImages.ble },
      { name: "Pois chiche", image: productImages.poisChiche },
      { name: "Tournesol", image: productImages.tournesol },
    ],
    address: "Zone Industrielle, Nabeul",
    openingHours: "8h - 18h",
    deliveryAvailable: true,
    minOrder: "100 DT",
    paymentMethods: ["Virement", "Chèque"],
    certifications: ["Agriculture Biologique", "Commerce Équitable"],
  },
];

const DistributionScreen = () => {
  const [selectedType, setSelectedType] = useState<string>("All");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDistributor, setSelectedDistributor] =
    useState<Distributor | null>(null);

  const filteredData =
    selectedType === "All"
      ? distributorsData
      : distributorsData.filter((item) => item.type === selectedType);

  const handleVoirPlus = (item: Distributor) => {
    setSelectedDistributor(item);
    setModalVisible(true);
  };

  const renderItem = ({ item }: { item: Distributor }) => (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.badge}>{item.type}</Text>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="location-outline" size={18} color={COLORS.primary} />
        <Text style={styles.infoText}>{item.city}</Text>
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="call-outline" size={18} color={COLORS.primary} />
        <Text style={styles.infoText}>{item.phone}</Text>
      </View>

      <Text style={styles.productsTitle}>Micro-pousses disponibles :</Text>
      <Text style={styles.products}>
        {item.products.map((p) => p.name).join(", ")}
      </Text>

      <TouchableOpacity
        style={styles.contactButton}
        onPress={() => handleVoirPlus(item)}
      >
        <Text style={styles.contactText}>Voir plus</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        {["All", "Restaurant", "Point de Vente", "Fournisseur"].map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.filterButton,
              selectedType === type && styles.activeFilter,
            ]}
            onPress={() => setSelectedType(type)}
          >
            <Text
              style={[
                styles.filterText,
                selectedType === type
                  ? styles.activeFilterText
                  : styles.inactiveFilterText,
              ]}
            >
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 10 }}
      />

      {/* Detail Modal - Full screen with black primary color */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView style={styles.detailContainer}>
          {/* Header with back button */}
          <View style={styles.detailHeader}>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.detailBackButton}
            >
              <Ionicons name="chevron-back" size={28} color="#000000" />
            </TouchableOpacity>
            <Text style={[styles.detailHeaderTitle, { color: "#000000" }]}>
              Détails
            </Text>
            <View style={styles.detailPlaceholder} />
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {selectedDistributor && (
              <View style={styles.detailInfo}>
                {/* Name and Type */}
                <View style={styles.detailNameRow}>
                  <Text style={[styles.detailName, { color: "#000000" }]}>
                    {selectedDistributor.name}
                  </Text>
                  <Text
                    style={[
                      styles.detailBadge,
                      { color: "#000000", backgroundColor: "#E0E0E0" },
                    ]}
                  >
                    {selectedDistributor.type}
                  </Text>
                </View>

                {/* Location and Phone */}
                <View style={styles.detailLocationRow}>
                  <View style={styles.detailLocationItem}>
                    <Ionicons name="location" size={14} color={COLORS.muted} />
                    <Text style={styles.detailLocationText}>
                      {selectedDistributor.city}
                    </Text>
                  </View>
                  <View style={styles.detailDistanceItem}>
                    <Ionicons name="call" size={14} color="#000000" />
                    <Text
                      style={[styles.detailDistanceText, { color: "#000000" }]}
                    >
                      {selectedDistributor.phone}
                    </Text>
                  </View>
                </View>

                {/* Products Section with Images */}
                <View style={styles.detailSection}>
                  <Text
                    style={[styles.detailSectionTitle, { color: "#000000" }]}
                  >
                    Micro-pousses disponibles
                  </Text>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.productsScrollView}
                  >
                    <View style={styles.productsRow}>
                      {selectedDistributor.products.map((product, index) => (
                        <View key={index} style={styles.productCard}>
                          <Image
                            source={product.image}
                            style={styles.productImage}
                          />
                          <Text
                            style={[styles.productName, { color: "#000000" }]}
                          >
                            {product.name}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </ScrollView>
                </View>

                {/* Address */}
                <View style={styles.detailSection}>
                  <Text
                    style={[styles.detailSectionTitle, { color: "#000000" }]}
                  >
                    Adresse
                  </Text>
                  <View style={styles.detailInfoRow}>
                    <Ionicons name="location" size={16} color="#000000" />
                    <Text style={[styles.detailInfoText, { color: "#000000" }]}>
                      {selectedDistributor.address || selectedDistributor.city}
                    </Text>
                  </View>
                </View>

                {/* Opening Hours */}
                {selectedDistributor.openingHours && (
                  <View style={styles.detailSection}>
                    <Text
                      style={[styles.detailSectionTitle, { color: "#000000" }]}
                    >
                      Horaires d'ouverture
                    </Text>
                    <View style={styles.detailInfoRow}>
                      <Ionicons name="time" size={16} color="#000000" />
                      <Text
                        style={[styles.detailInfoText, { color: "#000000" }]}
                      >
                        {selectedDistributor.openingHours}
                      </Text>
                    </View>
                  </View>
                )}

                {/* Order Info */}
                <View style={styles.detailSection}>
                  <Text
                    style={[styles.detailSectionTitle, { color: "#000000" }]}
                  >
                    Informations de commande
                  </Text>

                  {/* Minimum Order */}
                  <View style={styles.detailInfoRow}>
                    <Ionicons name="cart" size={16} color="#000000" />
                    <Text style={[styles.detailInfoText, { color: "#000000" }]}>
                      Commande minimale:{" "}
                      {selectedDistributor.minOrder || "Non spécifié"}
                    </Text>
                  </View>

                  {/* Delivery Availability */}
                  <View style={styles.detailInfoRow}>
                    <Ionicons
                      name={
                        selectedDistributor.deliveryAvailable
                          ? "checkmark-circle"
                          : "close-circle"
                      }
                      size={16}
                      color={
                        selectedDistributor.deliveryAvailable
                          ? COLORS.success
                          : COLORS.danger
                      }
                    />
                    <Text style={[styles.detailInfoText, { color: "#000000" }]}>
                      Livraison:{" "}
                      {selectedDistributor.deliveryAvailable
                        ? "Disponible"
                        : "Non disponible"}
                    </Text>
                  </View>

                  {/* Payment Methods */}
                  {selectedDistributor.paymentMethods && (
                    <View style={styles.paymentContainer}>
                      <Text style={[styles.paymentLabel, { color: "#000000" }]}>
                        Moyens de paiement:
                      </Text>
                      <View style={styles.paymentMethods}>
                        {selectedDistributor.paymentMethods.map(
                          (method, index) => (
                            <View
                              key={index}
                              style={[
                                styles.paymentChip,
                                { backgroundColor: "#E0E0E0" },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.paymentText,
                                  { color: "#000000" },
                                ]}
                              >
                                {method}
                              </Text>
                            </View>
                          ),
                        )}
                      </View>
                    </View>
                  )}
                </View>

                {/* Certifications */}
                {selectedDistributor.certifications && (
                  <View style={styles.detailSection}>
                    <Text
                      style={[styles.detailSectionTitle, { color: "#000000" }]}
                    >
                      Certifications
                    </Text>
                    <View style={styles.certificationsContainer}>
                      {selectedDistributor.certifications.map((cert, index) => (
                        <View
                          key={index}
                          style={[
                            styles.certificationChip,
                            { backgroundColor: "#E0E0E0" },
                          ]}
                        >
                          <Ionicons
                            name="checkmark-circle"
                            size={14}
                            color={COLORS.success}
                          />
                          <Text
                            style={[
                              styles.certificationText,
                              { color: "#000000" },
                            ]}
                          >
                            {cert}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
              </View>
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </View>
  );
};

export default DistributionScreen;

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
  filterContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginVertical: 15,
    paddingHorizontal: 10,
  },
  filterButton: {
    backgroundColor: COLORS.card,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    margin: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeFilter: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  filterText: {
    fontWeight: "600",
    fontSize: 12,
  },
  activeFilterText: {
    color: COLORS.primary,
  },
  inactiveFilterText: {
    color: COLORS.muted,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
  },
  badge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.primary,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 3,
    gap: 6,
  },
  infoText: {
    marginLeft: 2,
    color: COLORS.muted,
    fontSize: 13,
  },
  productsTitle: {
    marginTop: 10,
    fontWeight: "600",
    color: COLORS.primary,
    fontSize: 13,
  },
  products: {
    color: COLORS.text,
    marginBottom: 10,
    fontSize: 12,
  },
  contactButton: {
    backgroundColor: COLORS.primary,
    padding: 10,
    borderRadius: 20,
    alignItems: "center",
  },
  contactText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },

  // Detail Modal Styles - with black primary color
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
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  detailHeaderTitle: {
    fontSize: 18,
    fontWeight: "700",
    // color is set inline in the component
  },
  detailPlaceholder: {
    width: 40,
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
    fontSize: 22,
    fontWeight: "800",
    flex: 1,
    marginRight: 12,
  },
  detailBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    fontSize: 12,
    fontWeight: "600",
  },
  detailLocationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 20,
  },
  detailLocationItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  detailLocationText: {
    fontSize: 13,
    color: COLORS.muted,
  },
  detailDistanceItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  detailDistanceText: {
    fontSize: 13,
    fontWeight: "600",
  },
  detailSection: {
    marginBottom: 25,
  },
  detailSectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },
  productsScrollView: {
    marginBottom: 5,
  },
  productsRow: {
    flexDirection: "row",
    justifyContent: "center", // This centers the items horizontally
    gap: 15,
    paddingHorizontal: 50,
  },
  productCard: {
    alignItems: "center",
    width: 80,
  },
  productImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.primaryLight,
    marginBottom: 5,
  },
  productName: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  detailInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    gap: 10,
  },
  detailInfoText: {
    fontSize: 14,
    flex: 1,
  },
  paymentContainer: {
    marginTop: 5,
  },
  paymentLabel: {
    fontSize: 13,
    fontWeight: "500",
    marginBottom: 8,
  },
  paymentMethods: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  paymentChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  paymentText: {
    fontSize: 11,
    fontWeight: "500",
  },
  certificationsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  certificationChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    gap: 4,
  },
  certificationText: {
    fontSize: 11,
    fontWeight: "500",
  },
});
