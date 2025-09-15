import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Keyboard,
  Alert,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import server from "../config/server";

// --- Mock Data & Helpers (Mood etc.) ---

const MOODS = [
  { mood: "happy", icon: "emoticon-happy-outline", color: "#4CAF50" },
  { mood: "neutral", icon: "emoticon-neutral-outline", color: "#FFC107" },
  { mood: "sad", icon: "emoticon-sad-outline", color: "#F44336" },
];

const PROMPTS = [
  "What was the best part of your day?",
  "Describe something that made you laugh recently.",
  "What is a personal goal you are working towards?",
  "Write about a challenge you overcame.",
  "What are three things you are grateful for right now?",
];

// --- Your API base URL and possibly email identifier ---


// (Make sure this matches your backend host + port + network setup)

const USER_EMAIL = "ritikyadav2325@gmail.com"; 

export default function JournalScreen() {
 const [refreshing, setRefreshing] = useState(false); 
  // State
  const [entries, setEntries] = useState([]);
  const [title, setTitle] = useState("");
  const [entryText, setEntryText] = useState("");
  const [ideaText, setIdeaText] = useState("");
  const [selectedMood, setSelectedMood] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load existing entries on mount
  useEffect(() => {
    fetchEntries();
  }, []);
  console.log("useEffect running - fetching entries");
   const fetchEntries = async () => {
    setLoading(true);
    try {
      const resp = await fetch(`${server.chrysos.baseUrl}journal/${USER_EMAIL}`);
      if (!resp.ok) {
        const errText = await resp.text();
        throw new Error(`Fetch entries failed: ${resp.status} ${errText}`);
      }
      const data = await resp.json();
      setEntries(data);
    } catch (error) {
      console.error("Error fetching journal entries:", error);
      Alert.alert("Error", "Could not load journal entries.");
    } finally {
      setLoading(false);
      setRefreshing(false);  // <-- Reset refreshing when done
    }
  };

  // Handler for pull-to-refresh
  const onRefresh = () => {
    setRefreshing(true);
    fetchEntries();
  };


  const saveEntry = async () => {
    if (!title.trim() || !entryText.trim()) {
      Alert.alert("Missing Info", "Please add a title and some text to your entry.");
      return;
    }
    if (!selectedMood) {
      Alert.alert("Missing Mood", "Please select a mood for your entry.");
      return;
    }

    // Build payload
    const payload = {
      email: USER_EMAIL,
      title: title.trim(),
      content: entryText.trim(),
      mood: selectedMood,
    };

    setLoading(true);
    try {
      const resp = await fetch(`${server.chrysos.baseUrl}journal`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!resp.ok) {
        const errText = await resp.text();
        throw new Error(`Save entry failed: ${resp.status} ${errText}`);
      }
      const saved = await resp.json();
      // Add to local state
      setEntries([saved, ...entries]);
      setTitle("");
      setEntryText("");
      setSelectedMood(null);
      Keyboard.dismiss();
    } catch (error) {
      console.error("Error saving journal entry:", error.response);
      Alert.alert("Error", "Could not save journal entry.");
    } finally {
      setLoading(false);
    }
  };

  const deleteEntry = async (journalId) => {
    Alert.alert(
      "Delete Entry",
      "Are you sure you want to delete this journal entry?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          onPress: async () => {
            setLoading(true);
            try {
              const resp = await fetch(
                `${server.chrysos.baseUrl}journal/${encodeURIComponent(USER_EMAIL)}/${journalId}`,
                { method: "DELETE" }
              );
              if (!resp.ok) {
                const errText = await resp.text();
                throw new Error(`Delete entry failed: ${resp.status} ${errText}`);
              }
              // If success, remove from state
              setEntries(entries.filter((e) => e._id !== journalId && e.id !== journalId));
            } catch (error) {
              console.error("Error deleting journal entry:", error);
              Alert.alert("Error", "Could not delete journal entry.");
            } finally {
              setLoading(false);
            }
          },
          style: "destructive",
        },
      ]
    );
  };

  const getRandomPrompt = () => {
    const randomIndex = Math.floor(Math.random() * PROMPTS.length);
    setIdeaText(PROMPTS[randomIndex]);
  };

  const formatDate = (isoString) => {
  if (!isoString) return "";
  const date = new Date(isoString);
  // Format: Month Day, Year - e.g., September 15, 2025
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

  const renderMoodSelector = () => (
    <View style={styles.moodSelector}>
      {MOODS.map(({ mood, icon, color }) => (
        <TouchableOpacity
          key={mood}
          onPress={() => setSelectedMood(mood)}
          style={[
            styles.moodIconWrapper,
            selectedMood === mood && { backgroundColor: color, borderColor: color },
          ]}
        >
          <MaterialCommunityIcons
            name={icon}
            size={30}
            color={selectedMood === mood ? "#fff" : color}
          />
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Feather name="book-open" size={60} color="#BDC8DB" />
      <Text style={styles.emptyText}>Your journal is empty.</Text>
      <Text style={styles.emptySubText}>Start by writing your first entry above!</Text>
    </View>
  );

  return (
    <View style={[styles.container, { paddingBottom: 20 }]}>
      {loading && (
        <View style={styles.loaderOverlay}>
          <ActivityIndicator size="large" color="#0E4A86" />
        </View>
      )}

      <FlatList
        data={entries}
        keyExtractor={(item) => item?._id ?? item?.id?.toString()}
         refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#0E4A86" />
        }
        ListHeaderComponent={
          <>
            {/* --- New Entry Form --- */}
            <Text style={styles.heading}>New Entry</Text>
            <View style={styles.card}>
              <TextInput
                style={styles.inputTitle}
                placeholder="Title of your entry"
                placeholderTextColor="#8C8C98"
                value={title}
                onChangeText={setTitle}
              />
              <Text style={styles.moodLabel}>How are you feeling?</Text>
              {renderMoodSelector()}
              <TextInput
                style={styles.textArea}
                multiline
                placeholder={ideaText || "Write your thoughts here..."}
                placeholderTextColor="#8C8C98"
                value={entryText}
                onChangeText={setEntryText}
              />
              <TouchableOpacity style={styles.promptButton} onPress={getRandomPrompt}>
                <Feather name="edit-3" size={16} color="#0E4A86" />
                <Text style={styles.promptButtonText}>Need an idea?</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={saveEntry} disabled={loading}>
                <Text style={styles.saveBtnText}>
                  {loading ? "Saving..." : "Save Entry"}
                </Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.subHeading}>Past Entries</Text>
          </>
        }
        renderItem={({ item }) => {
          console.log('item--',item);
          const moodInfo = MOODS.find((m) => m.mood === item.mood) || {};
          return (
            <View style={styles.entryCard}>
              <View style={styles.entryHeader}>
                <View style={styles.entryTitleWrapper}>
                  <MaterialCommunityIcons name={moodInfo.icon} size={24} color={moodInfo.color} />
                  <Text style={styles.entryTitle}>{item.title}</Text>
                </View>
                <TouchableOpacity onPress={() => deleteEntry(item._id ?? item.id)}>
                  <Feather name="trash-2" size={20} color="#F44336" />
                </TouchableOpacity>
              </View>
              <Text style={styles.entryDate}>{formatDate(item.created_at) ?? item.date}</Text>
              <Text style={styles.entryText}>{item.content ?? item.text}</Text>
            </View>
          );
        }}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={{ paddingBottom:  80 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F9FF",
    paddingHorizontal: 16,
  },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  heading: {
    fontSize: 26,
    fontFamily: "Playfair",
    fontWeight: "bold",
    color: "#0E4A86",
    marginTop: 20,
    marginBottom: 10,
  },
  subHeading: {
    fontSize: 22,
    fontFamily: "Playfair",
    fontWeight: "bold",
    color: "#24253D",
    marginTop: 24,
    marginBottom: 8,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#91AACC",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  inputTitle: {
    fontSize: 18,
    fontFamily: "Poppins",
    color: "#24253D",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E5F0",
    paddingBottom: 8,
    marginBottom: 16,
  },
  moodLabel: {
    fontSize: 15,
    fontFamily: "Poppins",
    color: "#8C8C98",
    marginBottom: 10,
    fontWeight: "500",
  },
  moodSelector: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
  },
  moodIconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E0E5F0",
    backgroundColor: "#F5F9FF",
  },
  textArea: {
    backgroundColor: "#F5F9FF",
    borderRadius: 12,
    minHeight: 120,
    textAlignVertical: "top",
    padding: 14,
    color: "#24253D",
    fontSize: 16,
    fontFamily: "Poppins",
    lineHeight: 24,
  },
  promptButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    marginTop: 12,
    backgroundColor: "#E8F0FA",
    borderRadius: 20,
    alignSelf: "center",
  },
  promptButtonText: {
    color: "#0E4A86",
    marginLeft: 8,
    fontWeight: "600",
    fontFamily: "Poppins",
  },
  saveBtn: {
    marginTop: 16,
    backgroundColor: "#0E4A86",
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
    shadowColor: "#0E4A86",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 4,
  },
  saveBtnText: {
    color: "#F5F9FF",
    fontWeight: "600",
    fontSize: 18,
    fontFamily: "Poppins",
  },
  entryCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderColor: "#BDC8DB", // Default border color
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  entryTitleWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  entryTitle: {
    fontSize: 17,
    fontFamily: "Poppins",
    fontWeight: "600",
    color: "#24253D",
    marginLeft: 8,
  },
  entryDate: {
    fontSize: 12,
    fontFamily: "Poppins",
    color: "#8C8C98",
    marginBottom: 8,
  },
  entryText: {
    fontSize: 15,
    fontFamily: "Poppins",
    color: "#333",
    lineHeight: 22,
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 40,
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontFamily: "Poppins",
    fontWeight: "600",
    color: "#8C8C98",
    marginTop: 16,
  },
  emptySubText: {
    fontSize: 14,
    fontFamily: "Poppins",
    color: "#BDC8DB",
    marginTop: 4,
    textAlign: "center",
  },
});
