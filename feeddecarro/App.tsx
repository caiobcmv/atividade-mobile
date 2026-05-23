import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, FlatList, Image, TouchableOpacity, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface CarPost {
  id: string;
  user: string;
  avatar: string;
  name: string;
  image: any;
  description: string;
  baseLikes: number;
}

const CAR_POSTS: CarPost[] = [
  {
    id: '1',
    user: 'porsche_fanatic',
    avatar: '🟢',
    name: 'Porsche 911 GT3 RS',
    image: require('./assets/porsche.png'),
    description: 'Máquina de pista homologada para as ruas. O aerofólio ativo e os 525 cv de potência entregam uma experiência de pilotagem pura e visceral nas curvas.',
    baseLikes: 1248,
  },
  {
    id: '2',
    user: 'dark_rider',
    avatar: '⚫',
    name: 'Audi R8 V10 Decennium',
    image: require('./assets/audi.png'),
    description: 'Edição limitada celebrando uma década do motor V10 aspirado. O rugido de 620 cv ecoa pelas ruas sob a capa em preto fosco premium.',
    baseLikes: 984,
  },
  {
    id: '3',
    user: 'future_velocity',
    avatar: '🔴',
    name: 'Tesla Model S Plaid',
    image: require('./assets/tesla.png'),
    description: 'Aceleração de 0 a 100 km/h em 2,1 segundos. Três motores elétricos de alto torque redefinem o significado de superesportivo elétrico.',
    baseLikes: 1532,
  },
];

export default function App() {
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string) => {
    setLikedPosts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderPost = ({ item }: { item: CarPost }) => {
    const isLiked = !!likedPosts[item.id];
    const displayLikes = item.baseLikes + (isLiked ? 1 : 0);

    return (
      <View style={styles.postCard}>
        {/* Post Header */}
        <View style={styles.postHeader}>
          <View style={styles.userInfo}>
            <Text style={styles.avatarSymbol}>{item.avatar}</Text>
            <Text style={styles.username}>@{item.user}</Text>
          </View>
          <Text style={styles.moreOptions}>•••</Text>
        </View>

        {/* Post Image */}
        <Image source={item.image} style={styles.postImage} resizeMode="cover" />

        {/* Action Bar */}
        <View style={styles.actionBar}>
          <TouchableOpacity 
            style={[styles.actionButton, isLiked && styles.actionButtonLiked]} 
            onPress={() => toggleLike(item.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.actionIcon}>{isLiked ? '❤️' : '🤍'}</Text>
            <Text style={[styles.actionText, isLiked && styles.actionTextLiked]}>
              {isLiked ? 'Curtido' : 'Curtir'}
            </Text>
          </TouchableOpacity>

          <View style={styles.likesBadge}>
            <Text style={styles.likesText}>{displayLikes.toLocaleString('pt-BR')} curtidas</Text>
          </View>
        </View>

        {/* Post Details (Name & Caption) */}
        <View style={styles.postContent}>
          <Text style={styles.carName}>{item.name}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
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
          <Text style={styles.headerTitle}>AutoClub</Text>
          <Text style={styles.headerSubtitle}>Explore o mundo dos superesportivos</Text>
        </View>

        {/* Car Feed List */}
        <FlatList
          data={CAR_POSTS}
          keyExtractor={(item) => item.id}
          renderItem={renderPost}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.feedContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          style={styles.feedList}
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
    right: -100,
    width: width * 1.5,
    height: 350,
    borderRadius: 175,
    backgroundColor: 'rgba(99, 102, 241, 0.06)', // Soft indigo glow
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  feedList: {
    flex: 1,
  },
  feedContent: {
    padding: 20,
    paddingBottom: 32,
  },
  separator: {
    height: 24,
  },
  postCard: {
    backgroundColor: '#111827',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarSymbol: {
    fontSize: 20,
    marginRight: 10,
  },
  username: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  moreOptions: {
    fontSize: 14,
    color: '#475569',
    letterSpacing: 1,
  },
  postImage: {
    width: '100%',
    height: 250,
  },
  actionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  actionButtonLiked: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: 'rgba(239, 68, 68, 0.2)',
  },
  actionIcon: {
    fontSize: 16,
    marginRight: 6,
    lineHeight: 18,
  },
  actionText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
  },
  actionTextLiked: {
    color: '#EF4444',
  },
  likesBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  likesText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500',
  },
  postContent: {
    padding: 16,
  },
  carName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  description: {
    fontSize: 13,
    color: '#94A3B8',
    lineHeight: 18,
  },
});

