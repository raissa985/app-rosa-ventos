import React, { useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert, Dimensions, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { projectsData, Project } from '../src/data/projects';
import { FontAwesome } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const IMAGE_WIDTH = width * 0.7; // Largura da imagem na galeria

export default function ProjectDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const project = projectsData.find(p => p.id === id);
  const scrollViewRef = useRef<ScrollView>(null);
  let scrollX = 0; // Variável para armazenar a posição atual do scroll

  const handleVolunteerPress = () => {
    Alert.alert('Voluntariar', `Você se voluntariou para o ${project?.title}!`);
    // Lógica futura para adicionar o usuário como voluntário
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    scrollX = event.nativeEvent.contentOffset.x;
  };

  const scrollLeft = () => {
    if (scrollViewRef.current) {
      const newScrollX = Math.max(0, scrollX - IMAGE_WIDTH);
      scrollViewRef.current.scrollTo({ x: newScrollX, animated: true });
    }
  };

  const scrollRight = () => {
    if (scrollViewRef.current && project?.gallery) {
      const maxScrollX = (project.gallery.length * IMAGE_WIDTH) - (width - 30); // 30 é o padding total (15 de cada lado)
      const newScrollX = Math.min(maxScrollX, scrollX + IMAGE_WIDTH);
      scrollViewRef.current.scrollTo({ x: newScrollX, animated: true });
    }
  };

  const navigateToGalleryGrid = () => {
    if (project?.gallery) {
      router.push({ pathname: '/gallery-grid', params: { images: JSON.stringify(project.gallery) } });
    }
  };

  if (!project) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Projeto não encontrado.</Text>
      </View>
    );
  }

  const statusColor = project.status === 'Concluído' ? '#28a745' : '#ffc107';

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>{project.title}</Text>
        <View style={[styles.statusContainer, { backgroundColor: statusColor }]}>
          <Text style={styles.statusText}>{project.status}</Text>
        </View>
      </View>
      <Text style={styles.description}>{project.description}</Text>

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Objetivo</Text>
        <Text style={styles.infoText}>{project.objective}</Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Localização</Text>
        <Text style={styles.infoText}>{project.location}</Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Cronograma</Text>
        <Text style={styles.infoText}>{project.schedule}</Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Voluntários</Text>
        {Array.isArray(project.volunteers) ? (
          project.volunteers.map((name, index) => (
            <Text key={index} style={styles.infoText}>
                {name}
              </Text>
            ))
          ) : (
            <Text style={styles.infoText}>{project.volunteers}</Text>
          )}
        </View>

      <TouchableOpacity style={styles.infoContainer} onPress={navigateToGalleryGrid}>
        <Text style={styles.infoTitle}>Galeria de Fotos</Text>
        <View style={styles.galleryWrapper}>
          <TouchableOpacity onPress={scrollLeft} style={styles.arrowButton}>
            <FontAwesome name="chevron-left" size={24} color="#007AFF" />
          </TouchableOpacity>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalGallery}
            contentContainerStyle={styles.horizontalGalleryContent}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          >
            {project.gallery.map((imageUri, index) => (
              <Image key={index} source={typeof imageUri === 'string' ? { uri: imageUri } : imageUri} style={styles.galleryImage} />
            ))}
          </ScrollView>
          <TouchableOpacity onPress={scrollRight} style={styles.arrowButton}>
            <FontAwesome name="chevron-right" size={24} color="#007AFF" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>

      {project.status === 'Em andamento' && (
        <TouchableOpacity style={styles.volunteerButton} onPress={handleVolunteerPress}>
          <Text style={styles.volunteerButtonText}>Quero ser voluntário</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    padding: 15,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    flexShrink: 1,
    marginRight: 10,
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 22,
  },
  infoContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 5,
  },
  infoText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 22,
  },
  galleryWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  horizontalGallery: {
    flexGrow: 1,
  },
  horizontalGalleryContent: {
    alignItems: 'center',
  },
  galleryImage: {
    width: IMAGE_WIDTH,
    height: 200,
    borderRadius: 5,
    marginHorizontal: 5,
    resizeMode: 'cover',
  },
  arrowButton: {
    padding: 10,
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    marginTop: 50,
  },
  volunteerButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  volunteerButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusContainer: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

