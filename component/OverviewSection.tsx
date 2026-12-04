import React from 'react';
import { Image, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "../constants/colors";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient"
import { FontAwesome } from "@expo/vector-icons";

export default function OverviewSection() {
  return (
    <View style={styles.overview}>
      <Image style={styles.overviewImage} source={require("@/assets/images/overview.png")}/>
    <View style={styles.cover}>
      <SafeAreaView style={{flex: 1}}>
        <View style={styles.header}>
          <View style={{flexDirection: "row", alignItems: "center"}}>
            <View style={{marginLeft: 8}}>
              <Text style={{color: Colors.text, fontSize: 22, fontWeight: "600"}}>Welcome Irdam!</Text>
            </View>
          </View>
          <TouchableOpacity 
          style={styles.searchWrapper}
          activeOpacity={0.8}>
            <Feather name="search" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
      <LinearGradient style={styles.blur} colors={["transparent", Colors.background]}>
        <View 
        style={{flexDirection: "row", alignItems:"center", justifyContent:"space-between"}}>
          <Text numberOfLines={1}
          style={{fontSize: 26, fontWeight: "600", color: Colors.text}}>
            Above the Below </Text>
          <TouchableOpacity activeOpacity={0.8} style={styles.playbutton}>
            <FontAwesome name="play" size={24} color= {Colors.text} style={{marginLeft: 3}} />
          </TouchableOpacity>
        </View>
        <Text style={{color: Colors.gray}}>2026 ‧ Thriller/Action ‧</Text>
      </LinearGradient>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overview: {
    height: 400,
    position: "relative",
  },
  overviewImage: {
    height: "100%",
    width: "100%",
    objectFit: "cover",
  },
  cover: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.8)"
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
  },
  searchWrapper: {
    height: 50,
    width: 50,
    backgroundColor: "#535456",
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center"
  },
  blur: {
    height: 150,
    width: "100%",
    padding: 14,
    justifyContent: "flex-end",
  },
  playbutton: {
    height: 60,
    width: 60,
    borderRadius: "50%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.surface
  },
});