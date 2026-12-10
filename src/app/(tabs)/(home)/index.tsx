import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from "react-native";
import Colors from "../../../../constants/colors";
import OverviewSection from "../../../../component/OverviewSection";
import MovieCard from "../../../../component/MovieCard";
import { movies } from "../../../../mock-data";

const SectionHeader = ({ title }: { title: string }) => {
  return (
    <View style={styles.sectionHeader}>
      <Text style={{ fontWeight: "600", fontSize: 16, color: Colors.text }}>
        {title}
      </Text>
      <TouchableOpacity activeOpacity={0.8} style={{ padding: 10 }}>
        <Text style={{ color: Colors.primary }}>See more</Text>
      </TouchableOpacity>
    </View>
  );
};
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <OverviewSection />
        <View style={{ flex: 1 }}>
          <View style={{ marginVertical: 20 }}>
            <SectionHeader title="Trending now 🔥" />
          <FlatList data={movies} renderItem={({ item }) => (
            <MovieCard 
              genre = {item.genre} 
              title={item.title} 
              image={item.image}
              />
            )}
            horizontal />
            </View>
        </View>
          <View style={{ marginVertical: 20 }}>
            <SectionHeader title="New Releases" />
            <FlatList data={movies} renderItem={({ item }) => (
            <MovieCard 
              genre = {item.genre} 
              title={item.title} 
              image={item.image}
              />
            )}
            horizontal />
          </View>
          <View style={{ marginVertical: 20 }}>
            <SectionHeader title="Popular Movies" />
            <FlatList data={movies} renderItem={({ item }) => (
            <MovieCard 
              genre = {item.genre} 
              title={item.title} 
              image={item.image}
              />
            )}
            horizontal />
          </View>
          <View style={{ marginVertical: 20 }}>
            <SectionHeader title="Upcoming movies" />
            <FlatList data={movies} renderItem={({ item }) => (
            <MovieCard 
              genre = {item.genre} 
              title={item.title} 
              image={item.image}
              />
            )}
            horizontal />
          </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
    paddingHorizontal: 14,
  },
});
