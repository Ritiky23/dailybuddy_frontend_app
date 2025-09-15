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
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import Svg, { Path } from "react-native-svg";
import { Feather } from "@expo/vector-icons";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../utils/firebase"; // Adjust path to your firebaseConfig

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter email and password.");
      return;
    }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setLoading(false);
      router.replace("/whole");
    } catch (error: any) {
      setLoading(false);
      Alert.alert("Login Failed", error.message || "Unknown error occurred");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F9FF" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <View style={styles.container}>
          <TouchableOpacity
            style={styles.backBtn}
            hitSlop={10}
            onPress={() => router.back()}
          >
            <Feather name="arrow-left" size={22} color="#0E4A86" />
          </TouchableOpacity>

          <Text style={styles.heading}>Hello Again!{"\n"}Welcome back</Text>

          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor="#8C8C98"
              onChangeText={setEmail}
              value={email}
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!loading}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#8C8C98"
              secureTextEntry
              onChangeText={setPassword}
              value={password}
              editable={!loading}
            />
            <TouchableOpacity
              style={[styles.signInBtn, loading && styles.btnDisabled]}
              activeOpacity={0.85}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#F5F9FF" />
              ) : (
                <Text style={styles.signInText}>Sign In</Text>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.bottomRow}>
            <TouchableOpacity>
              <Text style={styles.linkText}>Forgot Your Password?</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/signup")}>
              <Text style={[styles.linkText, { fontWeight: "700" }]}>Signup</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.svgContainer}>
          <Svg width="100%" height={70} viewBox="0 0 360 70">
            <Path
              d="M0,35 Q90,70 180,35 T360,35 V70 H0 Z"
              fill="#0E4A86"
              opacity={0.14}
            />
            <Path
              d="M0,55 Q180,10 360,55 V70 H0 Z"
              fill="#0E4A86"
              opacity={0.25}
            />
          </Svg>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    padding: 28,
    paddingTop: 34,
    backgroundColor: "#F5F9FF",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    justifyContent: "center", // Vertically centers content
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
  },
  heading: {
    fontSize: 32,
    color: "#0E4A86",
    fontFamily: "Playfair",
    marginBottom: 36,
    fontWeight: "bold",
    lineHeight: 38,
    letterSpacing: 0.3,
  },
  form: {
    marginBottom: 20,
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
  signInBtn: {
    backgroundColor: "#0E4A86",
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: "center",
    marginTop: 5,
    marginBottom: 8,
    shadowColor: "#0E4A86",
    shadowOpacity: 0.21,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  btnDisabled: {
    backgroundColor: "#9BB7D3",
  },
  signInText: {
    color: "#F5F9FF",
    fontFamily: "Poppins",
    fontSize: 16,
    fontWeight: "600",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
    marginBottom: 3,
  },
  linkText: {
    color: "#8C8C98",
    fontFamily: "Poppins",
    fontSize: 13,
    fontWeight: "500",
  },
  svgContainer: {
    width: "100%",
    position: "absolute",
    bottom: 0,
    left: 0,
  },
});
