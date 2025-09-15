import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import Svg, { Path } from "react-native-svg";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase"; // adjust this import path

const { width } = Dimensions.get("window");

export default function OnBoardingScreen() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is already logged in
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User logged in, navigate to home
        router.replace("/whole");
      }
      // else stay on onboarding screen
    });

    return () => unsubscribe(); // Clean up listener on unmount
  }, [router]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topContainer}>
        <Text style={styles.heading}>
          Make{"\n"}Your{"\n"}Plan
        </Text>
        <Text style={styles.subtitle}>
          Use our free trip planner to get a personalized day by day itinerary for your vacation.
        </Text>
      </View>

      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        {/* Stylized Waves with SVG */}
        <Svg width={width} height={180} viewBox={`0 0 ${width} 180`}>
          <Path
            d={`
              M0,40
              Q${width / 2},180 ${width},40
              L${width},180
              L0,180 Z
            `}
            fill="#2076C1"
            opacity={0.7}
          />
          <Path
            d={`
              M0,80
              Q${width / 2},140 ${width},80
              L${width},180
              L0,180 Z
            `}
            fill="#0E4A86"
            opacity={1}
          />
        </Svg>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.signInBtn}
            onPress={() => router.push("/login")}
            activeOpacity={0.84}
          >
            <Text style={styles.signInText}>Sign In</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.createBtn}
            onPress={() => router.push("/signup")}
            activeOpacity={0.84}
          >
            <Text style={styles.createText}>Create an Account</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F9FF",
    justifyContent: "space-between",
  },
  topContainer: {
    paddingHorizontal: 28,
    paddingTop: 68,
    marginBottom: 0,
  },
  heading: {
    color: "#0E4A86",
    fontSize: 38,
    fontFamily: "Playfair",
    lineHeight: 45,
    fontWeight: "bold",
    marginBottom: 14,
    textAlign: "left",
  },
  subtitle: {
    color: "#8C8C98",
    fontSize: 16,
    fontFamily: "Poppins",
    marginBottom: 8,
    lineHeight: 23,
    fontWeight: "400",
    textAlign: "left",
  },
  buttonsContainer: {
    width: "100%",
    alignItems: "center",
    position: "absolute",
    bottom: 46,
    left: 0,
  },
  signInBtn: {
    width: "80%",
    backgroundColor: "#24253D",
    borderRadius: 48,
    paddingVertical: 16,
    marginBottom: 16,
    alignItems: "center",
    elevation: 2,
  },
  signInText: {
    color: "#F5F9FF",
    fontSize: 18,
    fontFamily: "Poppins",
    fontWeight: "600",
    letterSpacing: 1,
  },
  createBtn: {
    width: "80%",
    backgroundColor: "#0E4A86",
    borderRadius: 48,
    paddingVertical: 15,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#F5F9FF",
  },
  createText: {
    color: "#F5F9FF",
    fontSize: 17,
    fontFamily: "Poppins",
    fontWeight: "600",
    letterSpacing: 0.6,
  },
});
