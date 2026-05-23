import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, Image, TouchableOpacity, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      
      {/* Background Decorative Elements */}
      <View style={styles.glowTop} />
      
      <View style={styles.container}>
        {/* Header/Title */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Perfil</Text>
        </View>

        {/* Profile Card Container */}
        <View style={styles.profileCard}>
          {/* Avatar Container */}
          <View style={styles.avatarContainer}>
            <Image 
              source={require('./assets/avatar.png')} 
              style={styles.avatar} 
            />
            <View style={styles.statusDot} />
          </View>

          {/* Name & Title */}
          <Text style={styles.name}>Lucas Oliveira</Text>
          <Text style={styles.role}>Mobile Developer & Designer</Text>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.bio}>
            Criando experiências mobile modernas, focadas em design de alta fidelidade e performance. Apaixonado por React Native e animações fluidas.
          </Text>

          {/* Profile Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>34</Text>
              <Text style={styles.statLabel}>Projetos</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>1.2k</Text>
              <Text style={styles.statLabel}>Seguidores</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>512</Text>
              <Text style={styles.statLabel}>Seguindo</Text>
            </View>
          </View>

          {/* Edit Profile Button */}
          <TouchableOpacity style={styles.editButton} activeOpacity={0.8}>
            <Text style={styles.editButtonText}>Editar Perfil</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#090D16', // Deep dark blue background
  },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    justifyContent: 'center',
    zIndex: 1,
  },
  glowTop: {
    position: 'absolute',
    top: -150,
    width: width * 1.5,
    height: 350,
    borderRadius: 175,
    backgroundColor: 'rgba(6, 182, 212, 0.1)', // Subtle Teal/Cyan glow
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#94A3B8',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  profileCard: {
    width: '100%',
    backgroundColor: '#111827', // Dark Gray background for the card
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#06B6D4', // Vibrant Cyan border
  },
  statusDot: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#10B981', // Online green indicator
    borderWidth: 3,
    borderColor: '#111827',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  role: {
    fontSize: 14,
    fontWeight: '500',
    color: '#06B6D4', // Cyan color for role
    marginBottom: 16,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: 16,
  },
  bio: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 28,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  editButton: {
    width: '100%',
    height: 50,
    borderRadius: 25,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#06B6D4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButtonText: {
    color: '#06B6D4',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});

