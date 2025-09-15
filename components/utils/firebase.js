import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyDVz-mgBV1uIU5vVB77Y4cTTtFIOVVAaOM",
  authDomain: "youme-24eca.firebaseapp.com",
  databaseURL: "https://youme-24eca-default-rtdb.firebaseio.com",
  projectId: "youme-24eca",
  storageBucket: "youme-24eca.appspot.com",
  messagingSenderId: "462807028801",
  appId: "1:462807028801:android:6cf0a66ebd3846859222c0",
  // measurementId optional
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
