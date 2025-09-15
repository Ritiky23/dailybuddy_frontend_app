import React, { useState, useMemo, useRef ,useEffect} from "react";
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";
import server from "../config/server"
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, DrawerActions } from "@react-navigation/native";
import {
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import {auth} from "../utils/firebase";

const AVATAR = "https://randomuser.me/api/portraits/men/32.jpg";

export default function ToolBar({ avatarUri }) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const topPadding = insets.top;

  const [name, setName] = useState("John Doe");
  const [phone, setPhone] = useState("+1 123 456 7890");
  const [avatar, setAvatar] = useState(avatarUri || AVATAR);

  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ["60%", "75%","100%"], []);

const openSheet = async () => {
  bottomSheetModalRef.current?.present();

  if (email) {
    const data = await getUserDetails(email);
    console.log('User data on openSheet:', data);
    if (data) {
      setName(data.name);
      setPhone(data.phone);
      setAvatar(data.avatar || avatarUri || AVATAR);
    }
  }
};


  const closeSheet = () => {
    bottomSheetModalRef.current?.dismiss();
  };

  const changeImage = () => alert("Image picker functionality to be added");


  const getUserDetails = async (email) => {
  try {
    console.log('Url--',`${server.chrysos.baseUrl}profile/${encodeURIComponent(email)}`);
    const response = await fetch(`${server.chrysos.baseUrl}profile/${email}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    console.log('Response--',response);
    if (!response.ok) {
      throw new Error('Failed to fetch user details');
    }

    const data = await response.json();
    console.log('User detai:', data);
    // Set state or use data as needed
    return data;
  } catch (error) {
    console.error('Error fetching user details:', error.response);
    return null;
  }
};

  const saveUserProfile = async () => {
  try {
    const response = await fetch('http://192.168.1.68:8000/profile', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email:'ritikyadav2325@gmail.com', phone }), // add email or avatarUri if needed
    });

      console.log('Response--',response);
    if (!response.ok) {
      throw new Error('Failed to save profile');
    }

    const data = await response.json();
    console.log('Profile saved:', data);
    closeSheet(); // close the bottom sheet on successful save
  } catch (error) {
    console.error('Error saving profile:', error);
    // Optionally show error message to user with Toast/Alert
  }
};

  const [email, setEmail] = useState(null);

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setEmail(user.email);
      // fetch user details with this email
      console.log('email',user.email);
      getUserDetails(user.email).then(data => {
        console.log('Data here--',data);
        if (data) {
          setName(data.name);
          setPhone(data.phone);
          setAvatar(data.avatar || avatarUri || AVATAR);
        }
      });
    }
  }, []);

  return (
    <>
      {/* Toolbar */}
      <View style={[styles.header, { paddingTop: topPadding + 12 }]}>
        <TouchableOpacity
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          hitSlop={10}
        >
          <Feather name="menu" size={26} color="#0E4A86" />
        </TouchableOpacity>

        <TouchableOpacity onPress={openSheet} activeOpacity={0.8}>
          <View style={styles.avatarWrap}>
            <Image
              source={{ uri: avatar }}
              style={styles.avatar}
              resizeMode="cover"
            />
          </View>
        </TouchableOpacity>
      </View>

      {/* Modal BottomSheet */}
      <BottomSheetModal
        ref={bottomSheetModalRef}
        snapPoints={snapPoints}
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.handleIndicator}
      >
        <BottomSheetView style={styles.contentContainer}>
          <View style={styles.avatarEditWrap}>
            <Image source={{ uri: avatar }} style={styles.avatarEdit} />
            <TouchableOpacity style={styles.changeImageBtn} onPress={changeImage}>
              <Feather name="camera" size={20} color="#fff" />
              <Text style={styles.changeImageText}>Change</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              placeholderTextColor="#8C8C98"
            />
            <Text style={[styles.label, { marginTop: 16 }]}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter your phone number"
              placeholderTextColor="#8C8C98"
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.btnRow}>
            <TouchableOpacity
              style={[styles.modalBtn, { backgroundColor: "#0E4A86" }]}
               onPress={saveUserProfile} 
            >
              <Text style={styles.modalBtnText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalBtn, { backgroundColor: "#ccc" }]}
              onPress={closeSheet}
            >
              <Text style={[styles.modalBtnText, { color: "#24253D" }]}>
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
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
  bottomSheetBackground: {
    backgroundColor: "#e3ebf6ff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation:10,
  },

  handleIndicator: {
    backgroundColor: "#ccc",
    width: 40,
    height: 5,
    borderRadius: 3,
    alignSelf: "center",
    marginVertical: 8,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  avatarEditWrap: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatarEdit: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: "#0E4A86",
    marginBottom: 12,
  },
  changeImageBtn: {
    flexDirection: "row",
    backgroundColor: "#0E4A86",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: "center",
  },
  changeImageText: {
    color: "#F5F9FF",
    fontWeight: "600",
    fontSize: 14,
    marginLeft: 8,
  },
  form: {
    alignSelf: "stretch",
  },
  label: {
    fontSize: 14,
    color: "#0E4A86",
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    color: "#24253D",
    borderWidth: 1,
    borderColor: "#aacceed3",
  },
  btnRow: {
    marginTop: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "stretch",
  },
  modalBtn: {
    flex: 1,
    marginHorizontal: 6,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
  },
  modalBtnText: {
    color: "#F5F9FF",
    fontWeight: "700",
    fontSize: 16,
  },
});
