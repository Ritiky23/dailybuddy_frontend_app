import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
  Dimensions,
  Keyboard,
} from "react-native";
import { Feather, MaterialIcons } from "@expo/vector-icons";

// --- Mock Data for our functional categories ---

const dailyPromptsData = [
  { id: "1", prompt: "What are three things you are grateful for today?" },
  { id: "2", prompt: "Describe a small act of kindness you witnessed or performed." },
  { id: "3", prompt: "What is a personal strength you are proud of?" },
];

const aiAdviceData = [
  { id: "1", topic: "Finding Motivation", description: "Get tips on how to stay motivated." },
  { id: "2", topic: "Practicing Mindfulness", description: "Learn techniques for being present." },
  { id: "3", topic: "Building Healthy Habits", description: "Advice on creating a better routine." },
];

// --- Functional Components for each Category ---

const DailyPromptsComponent = ({ prompts }) => (
  <View>
    <Text style={styles.sectionTitle}>Daily Prompts</Text>
    <FlatList
      data={prompts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.listItem}>
          <Feather name="edit-2" size={20} color="#0E4A86" />
          <Text style={styles.listItemText}>{item.prompt}</Text>
        </TouchableOpacity>
      )}
    />
  </View>
);

const AIAdviceComponent = ({ adviceTopics }) => (
  <View>
    <Text style={styles.sectionTitle}>AI Advice Topics</Text>
    <FlatList
      data={adviceTopics}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.listItem}>
          <Feather name="star" size={20} color="#0E4A86" />
          <View style={{ flex: 1 }}>
            <Text style={styles.listItemText}>{item.topic}</Text>
            <Text style={styles.listItemSubText}>{item.description}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  </View>
);

const QuickJournalComponent = ({ onSave, notes }) => {
  const [entry, setEntry] = useState("");
  const [title, setTitle] = useState("");

  const handleSave = () => {
    if (entry.trim() !== "" && title.trim() !== "") {
      onSave({ id: Date.now().toString(), title, content: entry });
      setEntry("");
      setTitle("");
      Keyboard.dismiss();
    }
  };

  return (
    <View>
      <Text style={styles.sectionTitle}>Quick Journal</Text>
      <TextInput
        style={styles.journalInput}
        placeholder="Title of your entry"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={[styles.journalInput, { height: 100 }]}
        placeholder="What's on your mind?"
        multiline
        value={entry}
        onChangeText={setEntry}
      />
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Journal Entry</Text>
      </TouchableOpacity>

      <MyNotesComponent notes={notes} />
    </View>
  );
};

const MyNotesComponent = ({ notes }) => (
  <View>
    <Text style={styles.sectionTitle}>My Notes</Text>
    {notes.length === 0 ? (
      <Text style={styles.noNotesText}>You have no saved notes yet.</Text>
    ) : (
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.noteItem}>
            <Text style={styles.noteTitle}>{item.title}</Text>
            <Text style={styles.noteContent}>{item.content}</Text>
          </View>
        )}
      />
    )}
  </View>
);

// --- Main HomeScreen Component ---

const categoriesData = [
  { icon: "message-circle", name: "Daily Prompts" },
  { icon: "star", name: "AI Advice" },
  { icon: "edit-2", name: "Quick Journal" },
  { icon: "book-open", name: "My Notes" },
];

export default function HomeScreen() {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [myNotes, setMyNotes] = useState([
    { id: '1', title: 'First Entry', content: 'This is a sample note.' }
  ]);

  const handleSaveNote = (newNote) => {
    setMyNotes([newNote, ...myNotes]);
  };

  const renderContent = () => {
    switch (selectedCategoryIndex) {
      case 0:
        return <DailyPromptsComponent prompts={dailyPromptsData} />;
      case 1:
        return <AIAdviceComponent adviceTopics={aiAdviceData} />;
      case 2:
        return <QuickJournalComponent onSave={handleSaveNote} notes={myNotes} />;
      case 3:
        return <MyNotesComponent notes={myNotes} />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 22 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Discover{"\n"}world with us!</Text>

        <View style={styles.searchBar}>
          <Feather
            name="search"
            size={18}
            color="#8C8C98"
            style={{ marginRight: 6, marginTop: 2 }}
          />
          <TextInput
            placeholder="Search your AI prompt, journal, advice..."
            style={styles.searchInput}
            placeholderTextColor="#8C8C98"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        <View style={styles.catRow}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categoriesData.map((cat, i) => {
              const selected = i === selectedCategoryIndex;
              return (
                <TouchableOpacity
                  key={cat.name}
                  style={[styles.catBtn, selected && styles.catBtnSelected]}
                  onPress={() => setSelectedCategoryIndex(i)}
                  activeOpacity={0.7}
                >
                  <Feather
                    name={cat.icon}
                    size={18}
                    color={selected ? "#F5F9FF" : "#0E4A86"}
                  />
                  <Text
                    style={[
                      styles.catText,
                      selected && { color: "#F5F9FF", fontWeight: "700" },
                    ]}
                  >
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* --- Dynamic Content Area --- */}
        <View style={styles.contentContainer}>{renderContent()}</View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F9FF",
        paddingHorizontal: 18,
      },
      heading: {
        fontSize: 28,
        fontFamily: "Playfair",
        color: "#24253D",
        marginBottom: 17,
        letterSpacing: 0.1,
        fontWeight: "700",
      },
      searchBar: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: 18,
        paddingHorizontal: 14,
        elevation: 2,
        shadowColor: "#2e74a5",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.09,
        shadowRadius: 8,
        height: 44,
        marginBottom: 18,
      },
      searchInput: {
        flex: 1,
        fontSize: 15,
        color: "#24253D",
        paddingVertical: 10,
      },
      catRow: {
        flexDirection: "row",
        marginBottom: 12,
      },
      catBtn: {
        backgroundColor: "#e8f0fa",
        paddingHorizontal: 13,
        paddingVertical: 9,
        borderRadius: 14,
        marginRight: 12,
        alignItems: "center",
        flexDirection: "row",
        gap: 5,
      },
      catBtnSelected: {
        backgroundColor: "#0E4A86",
      },
      catText: {
        fontSize: 13,
        color: "#0E4A86",
        fontWeight: "500",
      },
      sectionTitle: {
        fontSize: 18,
        color: "#24253D",
        fontWeight: "600",
        marginTop: 18,
        marginBottom: 12,
        letterSpacing: 0.2,
      },
      contentContainer: {
        marginTop: 10,
      },
      listItem: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 15,
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
        elevation: 1,
        shadowColor: "#91AACC",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
      },
      listItemText: {
        fontSize: 15,
        color: "#24253D",
        marginLeft: 15,
        flex: 1,
      },
      listItemSubText: {
        fontSize: 13,
        color: "#8C8C98",
        marginLeft: 15,
        flex: 1,
      },
      journalInput: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 15,
        fontSize: 15,
        color: "#24253D",
        marginBottom: 10,
        textAlignVertical: 'top',
      },
      saveButton: {
        backgroundColor: "#0E4A86",
        borderRadius: 12,
        padding: 15,
        alignItems: "center",
      },
      saveButtonText: {
        color: "#F5F9FF",
        fontSize: 16,
        fontWeight: "600",
      },
      noteItem: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 15,
        marginBottom: 10,
      },
      noteTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#0E4A86",
        marginBottom: 5,
      },
      noteContent: {
        fontSize: 14,
        color: "#24253D",
      },
      noNotesText: {
        textAlign: "center",
        marginTop: 20,
        color: "#8C8C98",
      }
});