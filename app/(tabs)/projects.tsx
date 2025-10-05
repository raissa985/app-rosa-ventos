import React from 'react';
import { FlatList, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { projectsData, Project } from '../../src/data/projects'; // Ajustado o caminho para src/data

type ProjectItemProps = {
  id: string;
  title: string;
  description: string;
  status: string; // Adicionado o campo status
};

const ProjectItem = ({ id, title, description, status }: ProjectItemProps) => {
  const router = useRouter();
  const statusColor = status === 'Concluído' ? '#28a745' : '#ffc107'; // Cores para o status

  return (
    <TouchableOpacity onPress={() => router.push({ pathname: '/project-details', params: { id } })} style={styles.projectCard}>
      <View style={styles.projectHeader}>
        <Text style={styles.projectTitle}>{title}</Text>
        <View style={[styles.statusContainer, { backgroundColor: statusColor }]}>
          <Text style={styles.statusText}>{status}</Text>
        </View>
      </View>
      <Text style={styles.projectDescription}>{description}</Text>
    </TouchableOpacity>
  );
};

export default function ProjectsScreen() {
  return (
    <FlatList
      style={styles.container}
      data={projectsData}
      renderItem={({ item }) => <ProjectItem id={item.id} title={item.title} description={item.description} status={item.status} />}
      keyExtractor={item => item.id}
      ListHeaderComponent={
        <Text style={styles.header}>Nossos Principais Projetos</Text>
      }
      contentContainerStyle={{ padding: 10 }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  projectCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  projectTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
    flexShrink: 1, // Permite que o título encolha para dar espaço ao status
    marginRight: 10,
  },
  projectDescription: {
    fontSize: 16,
    marginTop: 0, // Removido o marginTop para evitar espaçamento extra
    lineHeight: 22,
    color: '#555',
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

