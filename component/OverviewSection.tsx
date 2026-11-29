import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function OverviewSection() {
  return (
    <View style={styles.overview}>
      <Text></Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overview: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});