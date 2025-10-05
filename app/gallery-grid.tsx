import React from 'react';
import { View, Image, StyleSheet, FlatList, Dimensions } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

const { width } = Dimensions.get('window');
const numColumns = 3; // Número de colunas na grade
const imageSize = width / numColumns; // Tamanho de cada imagem na grade

export default function GalleryGridScreen() {
  const { images } = useLocalSearchParams();
  const galleryImages: string[] = images ? JSON.parse(images as string) : [];

  const renderItem = ({ item }: { item: string }) => (
    <View style={styles.imageContainer}>
      <Image source={typeof item === 'string' ? { uri: item } : item} style={styles.image} />
    </View>
  );

  return (
    <FlatList
      data={galleryImages}
      renderItem={renderItem}
      keyExtractor={(item, index) => index.toString()}
      numColumns={numColumns}
      contentContainerStyle={styles.gridContainer}
    />
  );
}

const styles = StyleSheet.create({
  gridContainer: {
    padding: 5,
    backgroundColor: '#f0f4f8',
  },
  imageContainer: {
    width: imageSize,
    height: imageSize,
    padding: 5,
  },
  image: {
    flex: 1,
    width: '100%',
    height: '100%',
    borderRadius: 5,
    resizeMode: 'cover',
  },
});

