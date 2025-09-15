import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  Animated,
  Easing,
  SafeAreaView,
  FlatList,
  Dimensions,
} from "react-native";
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path } from "react-native-svg";
import { ScreenWrapper } from "./ScreenWrapper";
import { ScrollView } from "react-native-gesture-handler";

const { width, height } = Dimensions.get("window");

const AnimatedMessage = ({ text }) => {
  const fadeIn = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeIn, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.message,
        {
          backgroundColor: "#0E4A86",
          alignSelf: "flex-end",
          opacity: fadeIn,
          transform: [{ translateY }],
        },
      ]}
    >
      <Text style={[styles.messageText, { color: "#F5F9FF" }]}>{text}</Text>
    </Animated.View>
  );
};

export default function ChatScreen() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [showShortTitle, setShowShortTitle] = useState(false);

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (messages.length === 1) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 350,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.7,
          duration: 350,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShowShortTitle(true);
        fadeAnim.setValue(0);
        scaleAnim.setValue(0.7);
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 350,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 350,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]).start();
      });
    }
  }, [messages.length]);

  const sendBtnScale = useRef(new Animated.Value(1)).current;

  const animateSendButton = () => {
    Animated.sequence([
      Animated.timing(sendBtnScale, {
        toValue: 0.85,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(sendBtnScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const sendMessage = () => {
    if (input.trim()) {
      setMessages((prev) => [...prev, input.trim()]);
      setInput("");
    }
  };

  const renderMessage = ({ item }) => <AnimatedMessage text={item} />;

  return (
    <ScreenWrapper>
      <SafeAreaView style={styles.safeArea}>
        <Svg
          style={styles.waveBackground}
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
        >
          <Path
            d={`M0 0 L0 200 Q${width / 2} 350 ${width} 200 L${width} 0 Z`}
            fill="#0E4A86"
            opacity={0.07}
          />
          <Path
            d={`M0 150 Q${width / 2} 300 ${width} 150 L${width} 0 L0 0 Z`}
            fill="#2076C1"
            opacity={0.05}
          />
        </Svg>

        <KeyboardAvoidingView
          style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "padding"}
  keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
        >
           <ScrollView
    keyboardShouldPersistTaps="handled"
    contentContainerStyle={{ flexGrow: 1 }}
  >
          <View style={styles.container}>
            <Animated.Text
              style={[
                styles.heading,
                {
                  opacity: fadeAnim,
                  transform: [{ scale: scaleAnim }],
                  position: "absolute",
                  top: 16,
                  left: 16,
                },
              ]}
            >
              {!showShortTitle ? "Hi I am Your Buddy!" : "Buddy!"}
            </Animated.Text>

            <View style={{ flex: 1, justifyContent: "space-between" }}>
              <FlatList
                data={messages}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderMessage}
                contentContainerStyle={styles.messagesList}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
              />

              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  placeholder="Ask me anything..."
                  value={input}
                  onChangeText={setInput}
                  placeholderTextColor="#8C8C98"
                  returnKeyType="send"
                  onSubmitEditing={() => {
                    animateSendButton();
                    sendMessage();
                  }}
                />
                <Animated.View style={{ transform: [{ scale: sendBtnScale }] }}>
                  <TouchableOpacity
                    style={styles.sendBtn}
                    activeOpacity={0.8}
                    onPress={() => {
                      animateSendButton();
                      sendMessage();
                    }}
                  >
                    <Ionicons name="send" size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                </Animated.View>
              </View>
            </View>
          </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F9FF",
  },
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 12,
    paddingTop: 20, // <-- reduced from 60
    justifyContent: "flex-end",
  },
  waveBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: -1, // <-- ensures background stays behind
  },
  heading: {
    fontSize: 24,
    fontFamily: "Playfair",
    fontWeight: "700",
    color: "#0E4A86",
    marginBottom: 12,
    zIndex: 10,
  },
  messagesList: {
    paddingVertical: 10,
  },
  message: {
    borderRadius: 16,
    paddingVertical: 3,
    paddingHorizontal: 16,
    marginBottom: 10,
    maxWidth: "80%",
    shadowColor: "#0E4A86",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  messageText: {
    fontSize: 12,
    marginTop: 2,
    fontFamily: "Poppins",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 4,
    shadowColor: "#0E4A86",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
    marginTop: 6,
  },
  input: {
    flex: 1,
    fontSize: 14,
    marginTop: 2,
    fontFamily: "Poppins",
    color: "#24253D",
  },
  sendBtn: {
    backgroundColor: "#0E4A86",
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginLeft: 12,
  },
});
