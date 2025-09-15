import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from "react-native";
import { useNavigation } from '@react-navigation/native'; // Import navigation hook
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from "react-native-safe-area-context";
// --- Data for Courses ---
const courses = [
  {
    id: '1',
    title: 'The 30-Day Gratitude Challenge',
    description: 'A guided journey to cultivate lasting happiness and well-being in just one month.',
    image: 'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=800&q=80',
    price: 500,
    chapters: [
      { id: 'c1', title: 'Week 1: The Foundation of Gratitude' },
      { id: 'c2', title: 'Week 2: Appreciating People' },
      { id: 'c3', title: 'Week 3: Finding Joy in the Small Things' },
      { id: 'c4', title: 'Week 4: Gratitude in Action' },
      { id: 'c5', title: 'Bonus: Sustaining Your Practice' },
    ]
  },
  {
    id: '2',
    title: 'Mindful Gratitude: A Journey Within',
    description: 'Combine the power of mindfulness and gratitude to reduce stress and find inner peace.',
    image: 'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=800&q=80',
    price: 500,
    chapters: [
      { id: 'c1', title: 'Chapter 1: What is Mindful Gratitude?' },
      { id: 'c2', title: 'Chapter 2: Mindful Breathing Techniques' },
      { id: 'c3', title: 'Chapter 3: The Gratitude Meditation' },
      { id: 'c4', title: 'Chapter 4: Integrating into Daily Life' },
      { id: 'c5', title: 'Conclusion: The Path Forward' },
    ]
  },
];

const motivationalQuotes = [
  "Believe you can and you're halfway there.",
  "Your limitation—it’s only your imagination.",
  "Push yourself, because no one else is going to do it for you.",
];

export default function MotivationScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.container}>
      <ScrollView  contentContainerStyle={{ paddingBottom: insets.bottom + 24 }} showsVerticalScrollIndicator={false}>

        <Text style={[styles.heading, { marginTop: 24 }]}>Gratitude Courses</Text>
        {courses.map(course => (
          <TouchableOpacity
  key={course.id}
  style={styles.courseCard}
  onPress={() => {
    router.push({
      pathname: '/CourseDetail',
      params: { course: JSON.stringify(course) },
    });
  }}
>

            <Image source={{ uri: course.image }} style={styles.courseImage} />
            <View style={styles.courseInfo}>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.courseDescription}>{course.description}</Text>
              <View style={styles.viewButton}>
                <Text style={styles.viewButtonText}>View Course</Text>
                <Feather name="arrow-right-circle" size={18} color="#F5F9FF" />
              </View>
            </View>
          </TouchableOpacity>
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
  quoteCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#91AACC",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  quoteText: {
    fontSize: 16,
    color: "#24253D",
    fontFamily: "Poppins",
    fontStyle: "italic",
    textAlign: 'center',
  },
  courseCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#91AACC',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 15,
    elevation: 8,
    overflow: 'hidden',
  },
  courseImage: {
    width: '100%',
    height: 160,
  },
  courseInfo: {
    padding: 16,
  },
  courseTitle: {
    fontSize: 18,
    fontFamily: 'Poppins',
    fontWeight: '600',
    color: '#0E4A86',
    marginBottom: 6,
  },
  courseDescription: {
    fontSize: 14,
    fontFamily: 'Poppins',
    color: '#5a6a78',
    marginBottom: 16,
    lineHeight: 20,
  },
  viewButton: {
    backgroundColor: '#0E4A86',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  viewButtonText: {
    color: '#F5F9FF',
    fontWeight: '600',
    fontSize: 14,
    marginRight: 8,
  }
});