import { Ionicons } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import {
    FlatList,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

const COLORS = {
  bg: "#f6f7f6",
  card: "#ffffff",
  primary: "#0b6e4f",
  primaryLight: "#dff2e6",
  muted: "#6b7280",
  border: "rgba(0,0,0,0.08)",
  userMessage: "#0b6e4f",
  botMessage: "#e5e5e5",
  userText: "#ffffff",
  botText: "#1F2937",
  questionBg: "#f0f0f0",
};

type Message = {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
};

type Question = {
  id: string;
  text: string;
  answer: string;
};

// Predefined questions and answers
const QUESTIONS: Question[] = [
  {
    id: "1",
    text: "Qu'est-ce que les micro-pousses ?",
    answer:
      "Les micro-pousses sont de jeunes plants de légumes et d'herbes aromatiques, récoltés juste après l'apparition des premières feuilles. Elles sont très concentrées en nutriments et ajoutent une touche de saveur à vos plats !",
  },
  {
    id: "2",
    text: "Comment cultiver des micro-pousses ?",
    answer:
      "Pour cultiver des micro-pousses chez vous : 1) Choisissez des graines adaptées, 2) Utilisez un terreau léger, 3) Semez dense, 4) Arrosez régulièrement, 5) Récoltez après 7-14 jours quand les premières vraies feuilles apparaissent.",
  },
  {
    id: "3",
    text: "Quels sont les bienfaits des micro-pousses ?",
    answer:
      "Les micro-pousses sont riches en vitamines (A, C, K), minéraux et antioxydants. Elles peuvent contenir jusqu'à 40 fois plus de nutriments que les plantes adultes ! Elles boostent l'immunité et la vitalité.",
  },
  {
    id: "4",
    text: "Où acheter des micro-pousses ?",
    answer:
      "Vous pouvez trouver des micro-pousses dans les marchés locaux, les épiceries bio, les restaurants partenaires et les boutiques en ligne. Consultez l'onglet 'Distribution' de l'application pour voir les points de vente près de chez vous !",
  },
  {
    id: "5",
    text: "Quelles recettes avec des micro-pousses ?",
    answer:
      "Les micro-pousses sont délicieuses dans les salades, les smoothies verts, les tartines, les omelettes, les soupes et comme garniture sur presque tous les plats ! Découvrez nos recettes dans l'onglet 'Recettes'.",
  },
  {
    id: "6",
    text: "Combien de temps se conservent les micro-pousses ?",
    answer:
      "Les micro-pousses fraîches se conservent 5 à 7 jours au réfrigérateur, dans un contenant hermétique ou un sac en plastique avec un peu d'air. Lavez-les juste avant de les consommer.",
  },
  {
    id: "7",
    text: "Quelles variétés de micro-pousses existe-t-il ?",
    answer:
      "Il existe de nombreuses variétés : brocoli, radis, tournesol, roquette, pois, betterave, coriandre, basilic, moutarde, cresson, et bien d'autres ! Chacune a sa saveur unique.",
  },
  {
    id: "8",
    text: "Les micro-pousses sont-elles bio ?",
    answer:
      "Notre application référence des producteurs bio et conventionnels. Vous pouvez filtrer par certification 'Bio' dans l'onglet Distribution pour trouver des producteurs certifiés agriculture biologique.",
  },
];

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Bonjour ! Je suis votre assistant MicroVita. Choisissez une question ci-dessous pour en savoir plus sur les micro-pousses.",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [showQuestions, setShowQuestions] = useState(true);
  const flatListRef = useRef<FlatList>(null);

  const handleQuestionPress = (question: Question) => {
    // Add user question
    const userMessage: Message = {
      id: Date.now().toString(),
      text: question.text,
      sender: "user",
      timestamp: new Date(),
    };

    // Add bot answer
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: question.answer,
      sender: "bot",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setShowQuestions(false);
  };

  const handleNewQuestion = () => {
    setShowQuestions(true);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View
      style={[
        styles.messageContainer,
        item.sender === "user"
          ? styles.userMessageContainer
          : styles.botMessageContainer,
      ]}
    >
      <View
        style={[
          styles.messageBubble,
          item.sender === "user" ? styles.userBubble : styles.botBubble,
        ]}
      >
        <Text
          style={[
            styles.messageText,
            item.sender === "user"
              ? styles.userMessageText
              : styles.botMessageText,
          ]}
        >
          {item.text}
        </Text>
        <Text style={styles.timestamp}>{formatTime(item.timestamp)}</Text>
      </View>
    </View>
  );

  const renderQuestion = ({ item }: { item: Question }) => (
    <TouchableOpacity
      style={styles.questionCard}
      onPress={() => handleQuestionPress(item)}
    >
      <Text style={styles.questionText}>{item.text}</Text>
      <Ionicons name="chevron-forward" size={20} color={COLORS.primary} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Chat Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.botAvatar}>
            <Ionicons name="leaf" size={24} color={COLORS.primary} />
          </View>
          <View>
            <Text style={styles.headerTitle}>Assistant MicroVita</Text>
            <Text style={styles.headerSubtitle}>En ligne</Text>
          </View>
        </View>
      </View>

      {/* Messages List */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        ListFooterComponent={
          <>
            {showQuestions && messages.length > 0 && (
              <View style={styles.questionsContainer}>
                <Text style={styles.questionsTitle}>
                  Questions fréquentes :
                </Text>
                <FlatList
                  data={QUESTIONS}
                  renderItem={renderQuestion}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                />
              </View>
            )}

            {!showQuestions && (
              <TouchableOpacity
                style={styles.newQuestionButton}
                onPress={handleNewQuestion}
              >
                <Ionicons
                  name="add-circle-outline"
                  size={20}
                  color={COLORS.primary}
                />
                <Text style={styles.newQuestionText}>
                  Poser une autre question
                </Text>
              </TouchableOpacity>
            )}
          </>
        }
      />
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
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  botAvatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#FFFFFF",
    opacity: 0.9,
  },
  messagesList: {
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  messageContainer: {
    marginBottom: 15,
    flexDirection: "row",
  },
  userMessageContainer: {
    justifyContent: "flex-end",
  },
  botMessageContainer: {
    justifyContent: "flex-start",
  },
  messageBubble: {
    maxWidth: "80%",
    padding: 12,
    borderRadius: 18,
  },
  userBubble: {
    backgroundColor: COLORS.userMessage,
    alignSelf: "flex-end",
    borderBottomRightRadius: 4,
  },
  botBubble: {
    backgroundColor: COLORS.botMessage,
    alignSelf: "flex-start",
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  userMessageText: {
    color: COLORS.userText,
  },
  botMessageText: {
    color: COLORS.botText,
  },
  timestamp: {
    fontSize: 10,
    color: COLORS.muted,
    alignSelf: "flex-end",
    marginTop: 4,
  },
  questionsContainer: {
    marginTop: 20,
    backgroundColor: COLORS.card,
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  questionsTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 15,
  },
  questionCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.questionBg,
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  questionText: {
    fontSize: 14,
    color: COLORS.text,
    flex: 1,
    marginRight: 10,
  },
  newQuestionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primaryLight,
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
    gap: 8,
  },
  newQuestionText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
  },
});
