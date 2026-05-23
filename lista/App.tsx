import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, FlatList, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface Student {
  id: string;
  name: string;
  course: string;
  color: string;
}

const students: Student[] = [
  { id: '1', name: 'Lucas Oliveira', course: 'ADS', color: '#6366F1' },
  { id: '2', name: 'Mariana Santos', course: 'Ciência da Computação', color: '#10B981' },
  { id: '3', name: 'Thiago Costa', course: 'Engenharia de Software', color: '#3B82F6' },
  { id: '4', name: 'Beatriz Lima', course: 'Sistemas de Informação', color: '#F59E0B' },
  { id: '5', name: 'Gabriel Souza', course: 'ADS', color: '#EC4899' },
  { id: '6', name: 'Ana Júlia', course: 'Ciência da Computação', color: '#8B5CF6' },
  { id: '7', name: 'Felipe Ribeiro', course: 'Engenharia de Software', color: '#06B6D4' },
  { id: '8', name: 'Larissa Rocha', course: 'Sistemas de Informação', color: '#EF4444' },
  { id: '9', name: 'Matheus Pereira', course: 'ADS', color: '#10B981' },
  { id: '10', name: 'Camila Alves', course: 'Ciência da Computação', color: '#6366F1' },
  { id: '11', name: 'Rodrigo Silva', course: 'Sistemas de Informação', color: '#3B82F6' },
  { id: '12', name: 'Amanda Ramos', course: 'Engenharia de Software', color: '#EC4899' },
];

// Helper to extract initials from name
const getInitials = (name: string) => {
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

export default function App() {
  const renderStudentItem = ({ item }: { item: Student }) => {
    const initials = getInitials(item.name);
    
    return (
      <View style={styles.card}>
        {/* Avatar Circle */}
        <View style={[styles.avatarCircle, { backgroundColor: item.color }]}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>

        {/* Info Area */}
        <View style={styles.infoArea}>
          <Text style={styles.studentName}>{item.name}</Text>
          <View style={styles.courseBadge}>
            <Text style={styles.courseBadgeText}>{item.course}</Text>
          </View>
        </View>

        {/* Right Arrow/Indicator */}
        <Text style={styles.arrowIndicator}>›</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      {/* Subtle top ambient orb */}
      <View style={styles.glowTop} />

      <View style={styles.container}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Text style={styles.headerTitle}>Matrículas</Text>
            <View style={styles.counterBadge}>
              <Text style={styles.counterText}>{students.length} Total</Text>
            </View>
          </View>
          <Text style={styles.headerSubtitle}>Diretório acadêmico de alunos ativos</Text>
        </View>

        {/* FlatList Component */}
        <FlatList
          data={students}
          keyExtractor={(item) => item.id}
          renderItem={renderStudentItem}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.listContent}
          style={styles.list}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#090D16', // Deep dark theme background
  },
  container: {
    flex: 1,
    zIndex: 1,
  },
  glowTop: {
    position: 'absolute',
    top: -150,
    left: -50,
    width: width * 1.5,
    height: 350,
    borderRadius: 175,
    backgroundColor: 'rgba(99, 102, 241, 0.08)', // Indigo glow
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  counterBadge: {
    backgroundColor: 'rgba(99, 102, 241, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
  },
  counterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#818CF8',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  separator: {
    height: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  infoArea: {
    flex: 1,
    justifyContent: 'center',
  },
  studentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  courseBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#1F2937',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  courseBadgeText: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '500',
  },
  arrowIndicator: {
    fontSize: 22,
    color: '#475569',
    fontWeight: '300',
    marginLeft: 8,
  },
});

