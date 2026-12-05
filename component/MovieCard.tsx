import React from 'react';
import { ImageSourcePropType, Image, View, Text, StyleSheet, TouchableHighlight, TouchableOpacity } from 'react-native';
import {hs, vs, ms} from "../screen_dimensions";
import Colors from "../constants/colors";

interface MovieCardProps {
    image?: ImageSourcePropType | undefined;
    title: string
    genre: string
}
export default function MovieCard({genre, title, image}:MovieCardProps) {
  return (
    <TouchableOpacity activeOpacity={0.8} style={styles.container}>
        <Image style={styles.image} source={image}/>
        <View>
            <Text numberOfLines={1} 
            style={{color: Colors.text, fontWeight: "600", fontSize: ms(14)}}>{title}</Text>
            <Text numberOfLines={1}
            style={{color: Colors.gray, fontSize: ms(10)}}>
                {genre}
            </Text>
        </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: hs(110),
    marginHorizontal: 8,
    marginVertical: 14,
  },
  image: {
    height: vs(150),
    width: "100%",
    borderRadius: 10,
  }
});