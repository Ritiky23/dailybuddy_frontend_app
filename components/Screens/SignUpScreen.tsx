import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../utils/firebase"; // Adjust path as per your project structure

export default function SignupScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      // Update user display name
      await updateProfile(userCredential.user, { displayName: name });
      setLoading(false);
      router.replace("/home"); // Navigate to home on success
    } catch (error: any) {
      setLoading(false);
      Alert.alert("Signup Error", error.message);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F9FF" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <TouchableOpacity
            style={styles.backBtn}
            hitSlop={10}
            onPress={() => router.back()}
          >
            <Feather name="arrow-left" size={22} color="#0E4A86" />
          </TouchableOpacity>

          <Text style={styles.heading}>Create Account</Text>

          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor="#8C8C98"
              onChangeText={setName}
              value={name}
              autoCapitalize="words"
            />
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor="#8C8C98"
              onChangeText={setEmail}
              value={email}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#8C8C98"
              secureTextEntry
              onChangeText={setPassword}
              value={password}
            />
            <TouchableOpacity
              style={styles.signUpBtn}
              activeOpacity={0.85}
              onPress={handleSignUp}
              disabled={loading}
            >
              <Text style={styles.signUpText}>
                {loading ? "Creating..." : "Create Account"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.bottomRow}>
            <Text style={styles.noteText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => router.replace("/login")}>
              <Text style={[styles.linkText, { fontWeight: "700" }]}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // (keep the same styles as before)
  flex: { flex: 1 },
  container: {
    flexGrow: 1,
    padding: 28,
    paddingTop: 34,
    backgroundColor: "#F5F9FF",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    justifyContent: "center",
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#F5F9FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
    elevation: 2,
    shadowColor: "#D8E5FA",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    alignSelf: "flex-start",
  },
  heading: {
    fontSize: 32,
    color: "#0E4A86",
    fontFamily: "Playfair", // Load Playfair Display Bold
    marginBottom: 40,
    fontWeight: "bold",
    lineHeight: 38,
    letterSpacing: 0.3,
    textAlign: "left",
  },
  form: {
    marginBottom: 20,
    width: "100%",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 20,
    fontSize: 15,
    color: "#24253D",
    fontFamily: "Poppins",
    marginBottom: 17,
    shadowColor: "#E0E8F1",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 7,
    elevation: 2,
  },
  signUpBtn: {
    backgroundColor: "#0E4A86",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 5,
    marginBottom: 8,
    shadowColor: "#0E4A86",
    shadowOpacity: 0.21,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  signUpText: {
    color: "#F5F9FF",
    fontFamily: "Poppins",
    fontSize: 16,
    fontWeight: "600",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 14,
    marginBottom: 3,
  },
  noteText: {
    fontFamily: "Poppins",
    fontSize: 14,
    color: "#8C8C98",
    marginRight: 6,
  },
  linkText: {
    color: "#0E4A86",
    fontFamily: "Poppins",
    fontSize: 14,
  },
});
