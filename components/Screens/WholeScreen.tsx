import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  Pressable,
  Modal,
} from "react-native";
import { createDrawerNavigator, DrawerContentScrollView } from "@react-navigation/drawer";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer, DrawerActions, useNavigation } from "@react-navigation/native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";

import HomeScreen from "./HomeScreen";
import ChatScreen from "./ChatScreen";
import JournalScreen from "./JournalScreen";
import MotivationScreen from "./MotivationScreen";
import SettingsScreen from "./SettingsScreen"; // create or import your Settings screen
import ToolBar from "./ToolBar";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { GestureHandlerRootView } from "react-native-gesture-handler";
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

// ToolBar Component


// Bottom Tabs Navigator
function BottomTabs() {
  const insets = useSafeAreaInsets();
  return (
        <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaProvider>
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        header: () => <ToolBar />, // Render ToolBar as header above every tab screen
        headerShown: true,
         tabBarShowLabel: false, 
        tabBarActiveTintColor: "#F5F9FF",
        tabBarInactiveTintColor: "#8C8C98",
        tabBarStyle: {
          backgroundColor: "#0E4A86",
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,

   
          position: "absolute",
          shadowColor: "#0E4A86",
          shadowOpacity: 0.16,
          shadowOffset: { width: 0, height: -8 },
          shadowRadius: 20,
          paddingTop:8,
          elevation: 15,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: "Poppins",
          fontWeight: "600",
        },
        tabBarIcon: ({ focused, color }) => {
          let iconName = "home-outline";
          if (route.name === "Home") iconName = "home-outline";
          else if (route.name === "Chat") iconName = "chatbubble";
          else if (route.name === "Journal") iconName = "create";
          else if (route.name === "Motivation") iconName = "flame";

          if (focused && iconName.endsWith("-outline")) {
            iconName = iconName.replace("-outline", "");
          }

          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={(props) => <HomeScreen {...props} />}
    
      />
      <Tab.Screen name="Chat" component={ChatScreen} />
      <Tab.Screen name="Journal" component={JournalScreen}  />
      <Tab.Screen name="Motivation" component={MotivationScreen}  />
    </Tab.Navigator>
    </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

// Custom drawer with Profile, Settings, Logout, and profile modal
function CustomDrawerContent(props) {
  const [modalVisible, setModalVisible] = useState(false);

   const navigation = useNavigation();

  const handleLogout = async () => {
     try {
      await signOut(auth); // 👈 logs out user
      console.log("User logged out");

      // Navigate to Onboarding screen (clear history so back won't work)
      navigation.reset({
        index: 0,
        routes: [{ name: "index" }],
      });
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to log out.");
    }
  };

  return (
      <SafeAreaProvider>
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContent}>
      {/* Profile section */}
      <TouchableOpacity style={styles.profileSection} onPress={() => setModalVisible(true)}>
        <Image
          source={{ uri: "https://randomuser.me/api/portraits/men/32.jpg" }}
          style={styles.profileAvatar}
        />
        <Text style={styles.profileName}>John Doe</Text>
      </TouchableOpacity>

      {/* Drawer Items */}
      <TouchableOpacity
        style={styles.drawerButton}
     
      >
        <Feather name="settings" size={20} color="#F5F9FF" style={styles.drawerButtonIcon} />
        <Text style={styles.drawerButtonText}>Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.drawerButton}
      onPress={handleLogout}
      >
        <Feather name="log-out" size={20} color="#F5F9FF" style={styles.drawerButtonIcon} />
        <Text style={styles.drawerButtonText}>Logout</Text>
      </TouchableOpacity>


    </DrawerContentScrollView>
    </SafeAreaProvider>
  );
}

export default function WholeScreen() {
  return (
    <SafeAreaProvider>
 
        <Drawer.Navigator
          screenOptions={{ headerShown: false }}
          drawerContent={(props) => <CustomDrawerContent {...props} />}
        >
          <Drawer.Screen name="Main" component={BottomTabs} />
          <Drawer.Screen name="Settings" component={SettingsScreen} />
          {/* Add more drawer screens if needed */}
        </Drawer.Navigator>
    
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: "#F5F9FF",
  },
  avatarWrap: {
    width: 38,
    height: 38,
    borderRadius: 22,
    backgroundColor: "#e5eefe",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#c1d7f2",
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
  },
  drawerContent: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
    backgroundColor: "#0E4A86",// F5F9FF
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 40,
  },
  profileAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginRight: 14,
    borderWidth: 2,
    borderColor: "#0E4A86",
  },
  profileName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0E4A86",
  },
  drawerButton: {
    flexDirection: "row",
    alignItems: "center",
 
    paddingHorizontal: 10,
    borderRadius: 14,

    borderBottomWidth:0.2,
    borderColor:'#c8c8c8',
  },
  drawerButtonIcon: {
    marginRight: 12,
  },
  drawerButtonText: {
    fontSize: 16,
       paddingVertical: 8,
    color: "#F5F9FF",
    
    fontWeight: "600",
  },

  screenCentered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
