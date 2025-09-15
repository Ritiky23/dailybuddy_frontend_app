import React, { useRef, useMemo, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";

export default function TestSheet() {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["25%", "60%","90"], []);

  useEffect(() => {
    setTimeout(() => {
      bottomSheetRef.current?.snapToIndex(0);
    }, 300); // give it a little more time on first mount
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "#eee" }}>
      {/* 👇 Container ensures BottomSheet can measure properly */}
    <BottomSheet
// 👈 open immediately at snapPoints[0]
  snapPoints={snapPoints}

>
   <BottomSheetView style={styles.sheetBackground}>
      <Text style={styles.contentSheetHeadline}>heelllooo</Text>
        
    </BottomSheetView>
</BottomSheet>

    </View>
  );
}

const styles = StyleSheet.create({
  sheetBackground: {
    backgroundColor: "#1d68d7ff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding:100,
    height:100,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
