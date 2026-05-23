import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, Dimensions } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const { width } = Dimensions.get('window');

// Course details for premium visualization
const courseDetails: Record<string, { duration: string; focus: string; icon: string }> = {
  ADS: {
    duration: '2.5 Anos (Tecnólogo)',
    focus: 'Desenvolvimento ágil, engenharia de requisitos, programação e banco de dados.',
    icon: '💻',
  },
  Engenharia: {
    duration: '5 Anos (Bacharelado)',
    focus: 'Construção, arquitetura, testes, manutenção e infraestrutura de sistemas complexos.',
    icon: '⚙️',
  },
  Sistemas: {
    duration: '4 Anos (Bacharelado)',
    focus: 'Alinhamento de tecnologia aos negócios, redes, governança de TI e sistemas integrados.',
    icon: '📊',
  },
  'Ciência da Computação': {
    duration: '4 Anos (Bacharelado)',
    focus: 'Fundamentos matemáticos, algoritmos avançados, inteligência artificial e computação científica.',
    icon: '🔬',
  },
};

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState<string>('ADS');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      
      {/* Background Glow */}
      <View style={styles.glowTop} />

      <View style={styles.container}>
        {/* Header Title */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Portal Acadêmico</Text>
          <Text style={styles.headerSubtitle}>Selecione seu curso de preferência</Text>
        </View>

        {/* Picker Card Container */}
        <View style={styles.card}>
          <Text style={styles.label}>Escolha um Curso</Text>
          
          {/* Picker Wrapper for styling */}
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={selectedCourse}
              onValueChange={(itemValue) => setSelectedCourse(itemValue)}
              style={styles.picker}
              dropdownIconColor="#6366F1"
            >
              <Picker.Item label="ADS" value="ADS" color="#0F172A" />
              <Picker.Item label="Engenharia" value="Engenharia" color="#0F172A" />
              <Picker.Item label="Sistemas" value="Sistemas" color="#0F172A" />
              <Picker.Item label="Ciência da Computação" value="Ciência da Computação" color="#0F172A" />
            </Picker>
          </View>
        </View>

        {/* Display Selected Course and Details */}
        <View style={styles.detailsCard}>
          <View style={styles.detailsHeader}>
            <Text style={styles.detailsIcon}>{courseDetails[selectedCourse]?.icon}</Text>
            <View>
              <Text style={styles.selectedTitleText}>Curso selecionado:</Text>
              <Text style={styles.selectedCourseText}>{selectedCourse}</Text>
            </View>
          </View>
          
          <View style={styles.divider} />
          
          <Text style={styles.infoLabel}>DURAÇÃO</Text>
          <Text style={styles.infoValue}>{courseDetails[selectedCourse]?.duration}</Text>
          
          <Text style={[styles.infoLabel, { marginTop: 16 }]}>FOCO DE ESTUDO</Text>
          <Text style={styles.infoValue}>{courseDetails[selectedCourse]?.focus}</Text>
        </View>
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    zIndex: 1,
  },
  glowTop: {
    position: 'absolute',
    top: -150,
    width: width * 1.5,
    height: 350,
    borderRadius: 175,
    backgroundColor: 'rgba(99, 102, 241, 0.1)', // Subtle indigo glow
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#111827',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 8,
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 12,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  pickerWrapper: {
    backgroundColor: '#1F2937',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  picker: {
    width: '100%',
    height: 55,
    color: '#FFFFFF',
  },
  detailsCard: {
    width: '100%',
    backgroundColor: '#111827',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)', // Border highlighted with theme color
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  detailsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailsIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  selectedTitleText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  selectedCourseText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#6366F1', // Primary highlight color
    marginTop: 2,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginVertical: 16,
  },
  infoLabel: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '700',
    letterSpacing: 1,
  },
  infoValue: {
    fontSize: 14,
    color: '#E2E8F0',
    marginTop: 4,
    lineHeight: 20,
  },
});

