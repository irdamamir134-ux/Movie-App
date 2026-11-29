import React from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';

export default function OverviewSection() {
  return (
    <View style={styles.overview}>
      <Image style={styles.overviewImage} source={require("@/assets/images/overview.jpg")}/>
    <View style={styles.cover}>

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
});