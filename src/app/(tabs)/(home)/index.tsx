import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Colors from "../../../../constants/colors";
import OverviewSection from '../../../../component/OverviewSection';


export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <OverviewSection/>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});