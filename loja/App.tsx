import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const { width } = Dimensions.get('window');

const phoneDetails: Record<string, { name: string; brand: string; price: string; image: any; specs: string[] }> = {
  iPhone: {
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    price: 'R$ 9.499,00',
    image: require('./assets/iphone.png'),
    specs: ['Design em Titânio Aeroespacial', 'Chip A17 Pro de alto desempenho', 'Câmera Principal de 48 MP'],
  },
  Samsung: {
    name: 'Galaxy S24 Ultra',
    brand: 'Samsung',
    price: 'R$ 7.999,00',
    image: require('./assets/samsung.png'),
    specs: ['Construção em Armor Aluminum', 'Processador Snapdragon 8 Gen 3', 'Super Câmera de 200 MP'],
  },
  Xiaomi: {
    name: 'Xiaomi 14 Ultra',
    brand: 'Xiaomi',
    price: 'R$ 6.899,00',
    image: require('./assets/xiaomi.png'),
    specs: ['Lentes Leica de alta fidelidade', 'Carregamento Ultra-rápido', 'Sensor Principal de 1 polegada'],
  },
};

export default function App() {
  const [selectedPhone, setSelectedPhone] = useState<string>('iPhone');
  const activePhone = phoneDetails[selectedPhone];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      
      {/* Decorative top ambient orb */}
      <View style={styles.glowTop} />

      <View style={styles.container}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Tech Store</Text>
          <Text style={styles.headerSubtitle}>Os melhores smartphones à sua escolha</Text>
        </View>

        {/* Picker Card */}
        <View style={styles.pickerCard}>
          <Text style={styles.label}>Selecione um Smartphone</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={selectedPhone}
              onValueChange={(itemValue) => setSelectedPhone(itemValue)}
              style={styles.picker}
              dropdownIconColor="#10B981"
            >
              <Picker.Item label="iPhone" value="iPhone" color="#0F172A" />
              <Picker.Item label="Samsung" value="Samsung" color="#0F172A" />
              <Picker.Item label="Xiaomi" value="Xiaomi" color="#0F172A" />
            </Picker>
          </View>
        </View>

        {/* Product Details Display Card */}
        {activePhone && (
          <View style={styles.productCard}>
            {/* Product Image */}
            <View style={styles.imageWrapper}>
              <Image source={activePhone.image} style={styles.productImage} resizeMode="contain" />
            </View>

            {/* Product Meta */}
            <View style={styles.metaContainer}>
              <Text style={styles.brand}>{activePhone.brand}</Text>
              <Text style={styles.name}>{activePhone.name}</Text>
              <Text style={styles.price}>{activePhone.price}</Text>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Specifications */}
            <View style={styles.specsContainer}>
              {activePhone.specs.map((spec, index) => (
                <View key={index} style={styles.specRow}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.specText}>{spec}</Text>
                </View>
              ))}
            </View>

            {/* Buy Button */}
            <TouchableOpacity style={styles.buyButton} activeOpacity={0.85}>
              <Text style={styles.buyButtonText}>Comprar Agora</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#090D16', // Slate dark theme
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
    backgroundColor: 'rgba(16, 182, 129, 0.08)', // Soft Emerald Green glow
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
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
    marginTop: 4,
    textAlign: 'center',
  },
  pickerCard: {
    width: '100%',
    backgroundColor: '#111827',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#94A3B8',
    marginBottom: 10,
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
  productCard: {
    width: '100%',
    backgroundColor: '#111827',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(16, 182, 129, 0.2)', // Border highlighting the Emerald theme
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
  },
  imageWrapper: {
    width: '100%',
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  metaContainer: {
    alignItems: 'center',
  },
  brand: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10B981', // Emerald green brand highlights
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  price: {
    fontSize: 20,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginVertical: 16,
  },
  specsContainer: {
    width: '100%',
    marginBottom: 20,
  },
  specRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  bullet: {
    color: '#10B981',
    marginRight: 8,
    fontSize: 16,
    lineHeight: 18,
  },
  specText: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 18,
    flex: 1,
  },
  buyButton: {
    width: '100%',
    height: 50,
    borderRadius: 25,
    backgroundColor: '#10B981', // Solid Emerald Green
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});

