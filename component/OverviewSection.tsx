import React from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';

export default function OverviewSection() {
  return (
    <View style={styles.overview}>
      <Image style={styles.overviewImage} source={require("@/assets/images/overview.jpg")}/>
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
});