import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

const motivationalQuotes = [
  "Believe you can and you're halfway there.",
  "Your limitation—it’s only your imagination.",
  "Push yourself, because no one else is going to do it for you.",
  "Sometimes later becomes never. Do it now.",
  "Great things never come from comfort zones.",
  "Dream it. Wish it. Do it.",
];

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Daily Motivation</Text>
      <ScrollView contentContainerStyle={styles.list}>
        {motivationalQuotes.map((quote, idx) => (
          <View key={idx} style={styles.quoteCard}>
            <Text style={styles.quoteText}>"{quote}"</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F9FF", padding: 16 },
  heading: {
    fontSize: 24,
    fontFamily: "Playfair",
    fontWeight: "700",
    color: "#0E4A86",
    marginBottom: 16,
  },
  list: {
    paddingBottom: 32,
  },
  quoteCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    shadowColor: "#91AACC",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
  },
  quoteText: {
    fontSize: 16,
    color: "#24253D",
    fontFamily: "Poppins",
    fontStyle: "italic",
  },
});
