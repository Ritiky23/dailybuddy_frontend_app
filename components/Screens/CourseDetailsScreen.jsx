import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { ScreenWrapper } from "./ScreenWrapper";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CourseDetailScreen({ route }) {
  const params = useLocalSearchParams();
  const course = params.course ? JSON.parse(params.course) : null;

  const handlePayment = () => {
    Alert.alert(
      "Unlock Course",
      `Proceed to pay ₹${course.price} to unlock "${course.title}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Pay Now",
          onPress: () => {
            // Here you would integrate a payment gateway like Stripe or Razorpay
            Alert.alert("Success!", "Payment complete. Your course is unlocked!");
          }
        },
      ]
    );
  };

  return (
    
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <Image source={{ uri: course.image }} style={styles.headerImage} />
        <View style={styles.content}>
          <Text style={styles.title}>{course.title}</Text>
          <Text style={styles.description}>{course.description}</Text>

          <View style={styles.divider} />

          <Text style={styles.subheading}>Course Roadmap</Text>
          {course.chapters.map((chapter, index) => (
            <View key={chapter.id} style={styles.chapterRow}>
              <View style={styles.chapterIcon}>
                <Feather name="lock" size={20} color="#0E4A86" />
              </View>
              <Text style={styles.chapterText}>{chapter.title}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* --- Payment Footer --- */}
    <SafeAreaView style={styles.footer} edges={[]}>
  <Text style={styles.price}>Price: ₹{course.price}</Text>
  <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
    <Text style={styles.payButtonText}>Pay Now</Text>
  </TouchableOpacity>
</SafeAreaView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F9FF' },
  headerImage: {
    width: '100%',
    height: 220,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Playfair',
    fontWeight: '700',
    color: '#0E4A86',
    marginBottom: 8,
    lineHeight: 32,
  },
  description: {
    fontSize: 16,
    fontFamily: 'Poppins',
    color: '#5a6a78',
    lineHeight: 24,
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e7ef',
    marginVertical: 16,
  },
  subheading: {
    fontSize: 20,
    fontFamily: 'Poppins',
    fontWeight: '600',
    color: '#24253D',
    marginBottom: 16,
  },
  chapterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  chapterIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e8f0fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  chapterText: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Poppins',
    color: '#24253D',
  },
   footer: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 12,
    paddingBottom:0,
 
    borderTopWidth: 1,
    borderColor: '#d0dbe8',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#0E4A86',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,

  },
  price: {
    fontSize: 18,
    fontFamily: 'Poppins',
    fontWeight: '600',
    color: '#0E4A86',
  },
  payButton: {
    backgroundColor: '#0E4A86',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    shadowColor: "#0E4A86",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
 
  },

  payButtonText: {
    color: '#F5F9FF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins',
  },
});