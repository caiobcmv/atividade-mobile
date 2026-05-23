import React, { useState, useMemo } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  Image, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  Dimensions, 
  StatusBar as RNStatusBar,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2; // Two columns grid calculating margins

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  imageUrl: string;
  rating: number;
}

const PRODUCTS_DATA: Product[] = [
  {
    id: '1',
    name: 'Fone Bluetooth ANC',
    category: 'Áudio',
    price: 1249.00,
    description: 'Fone premium com cancelamento de ruído ativo e bateria de 40 horas.',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80',
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Smartwatch Ultra Sport',
    category: 'Wearables',
    price: 2499.00,
    description: 'Caixa de titânio, GPS integrado e monitoramento avançado de saúde.',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80',
    rating: 4.9,
  },
  {
    id: '3',
    name: 'Teclado Mecânico RGB',
    category: 'Periféricos',
    price: 689.90,
    description: 'Switches hot-swappable e iluminação RGB customizável por software.',
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=400&q=80',
    rating: 4.7,
  },
  {
    id: '4',
    name: 'Mouse Gamer Wireless',
    category: 'Periféricos',
    price: 429.00,
    description: 'Sensor óptico de 26k DPI, peso de 63g e bateria recarregável USB-C.',
    imageUrl: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=400&q=80',
    rating: 4.9,
  },
  {
    id: '5',
    name: 'Carregador Magnético',
    category: 'Acessórios',
    price: 249.00,
    description: 'Carregamento rápido sem fio Qi2 de 15W com base de alumínio.',
    imageUrl: 'https://images.unsplash.com/photo-1622445262465-2481c4574875?auto=format&fit=crop&w=400&q=80',
    rating: 4.5,
  },
  {
    id: '6',
    name: 'Lâmpada Inteligente',
    category: 'Smart Home',
    price: 99.00,
    description: 'Controle de voz compatível com Alexa e Google, 16 milhões de cores.',
    imageUrl: 'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=400&q=80',
    rating: 4.6,
  },
  {
    id: '7',
    name: 'Caixa de Som Bluetooth',
    category: 'Áudio',
    price: 799.00,
    description: 'Som 360° imersivo, proteção à prova d\'água IPX7 e 12h de música.',
    imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=400&q=80',
    rating: 4.8,
  },
  {
    id: '8',
    name: 'SSD M.2 NVMe 2TB',
    category: 'Hardware',
    price: 989.00,
    description: 'Velocidade de leitura de 7400 MB/s ideal para PS5 e PC.',
    imageUrl: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=400&q=80',
    rating: 4.9,
  },
  {
    id: '9',
    name: 'Câmera Segurança 2K',
    category: 'Smart Home',
    price: 349.00,
    description: 'Rotação horizontal e vertical, visão noturna e alertas via app.',
    imageUrl: 'https://images.unsplash.com/photo-1557862921-37829c790f19?auto=format&fit=crop&w=400&q=80',
    rating: 4.4,
  },
  {
    id: '10',
    name: 'Headset Gamer Pro',
    category: 'Áudio',
    price: 549.00,
    description: 'Som surround 7.1, almofadas memory foam e microfone com filtro de ruído.',
    imageUrl: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=400&q=80',
    rating: 4.7,
  },
  {
    id: '11',
    name: 'Smartband Active',
    category: 'Wearables',
    price: 319.90,
    description: 'Tela AMOLED de 1.62", oxímetro e mais de 100 modos de exercícios.',
    imageUrl: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=400&q=80',
    rating: 4.6,
  },
  {
    id: '12',
    name: 'Microfone Condensador',
    category: 'Áudio',
    price: 459.00,
    description: 'Conexão plug-and-play USB ideal para streaming, lives e podcast.',
    imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=400&q=80',
    rating: 4.8,
  },
  {
    id: '13',
    name: 'Suporte de Monitor',
    category: 'Acessórios',
    price: 189.00,
    description: 'Pistão a gás articulado para ajuste de altura e rotação da tela.',
    imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&q=80',
    rating: 4.5,
  },
  {
    id: '14',
    name: 'Hub USB-C 8 em 1',
    category: 'Acessórios',
    price: 299.00,
    description: 'Saídas HDMI 4K, portas USB 3.0 e leitores de cartão SD.',
    imageUrl: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=400&q=80',
    rating: 4.7,
  },
  {
    id: '15',
    name: 'Smart Hub com Tela',
    category: 'Smart Home',
    price: 489.00,
    description: 'Tela integrada de 7" para gerenciar automações residenciais.',
    imageUrl: 'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=400&q=80',
    rating: 4.7,
  }
];

const CATEGORIES = ['Todos', 'Áudio', 'Wearables', 'Periféricos', 'Smart Home', 'Acessórios', 'Hardware'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);

  // Filter products by category and search text
  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter(product => {
      const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleAddToCart = (productName: string) => {
    setCartCount(prev => prev + 1);
    // Simple native alert feedback
    Alert.alert('Sucesso!', `${productName} foi adicionado ao carrinho.`);
  };

  const handleClearCart = () => {
    if (cartCount > 0) {
      setCartCount(0);
      Alert.alert('Carrinho limpo', 'Todos os itens foram removidos.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      
      {/* Top Header Bar */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Gadget<Text style={styles.headerTitleHighlight}>Sphere</Text></Text>
          <Text style={styles.headerSubtitle}>Os melhores eletrônicos e periféricos</Text>
        </View>
        <TouchableOpacity style={styles.cartButton} onPress={handleClearCart}>
          <Text style={styles.cartIcon}>🛒</Text>
          {cartCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Search and Filters */}
      <View style={styles.filterSection}>
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar produtos..."
            placeholderTextColor="#64748b"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery !== '' && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={styles.clearSearchText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Categories Scrollable Tabs */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={styles.categoryScrollContent}
        >
          {CATEGORIES.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryTab,
                selectedCategory === category && styles.categoryTabActive
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryTabText,
                selectedCategory === category && styles.categoryTabTextActive
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Product List ScrollView */}
      <ScrollView 
        style={styles.productList}
        contentContainerStyle={styles.productListContent}
        showsVerticalScrollIndicator={true}
      >
        {filteredProducts.length > 0 ? (
          <View style={styles.grid}>
            {filteredProducts.map(product => (
              <View key={product.id} style={styles.card}>
                {/* Image Container */}
                <View style={styles.cardImageContainer}>
                  <Image
                    source={{ uri: product.imageUrl }}
                    style={styles.cardImage}
                    resizeMode="cover"
                  />
                  <View style={styles.ratingBadge}>
                    <Text style={styles.ratingBadgeText}>⭐ {product.rating}</Text>
                  </View>
                  <View style={styles.cardCategoryBadge}>
                    <Text style={styles.cardCategoryBadgeText}>{product.category}</Text>
                  </View>
                </View>

                {/* Details Container */}
                <View style={styles.cardDetails}>
                  <Text style={styles.cardTitle} numberOfLines={1}>{product.name}</Text>
                  <Text style={styles.cardDescription} numberOfLines={2}>{product.description}</Text>
                  
                  <View style={styles.priceContainer}>
                    <Text style={styles.cardPrice}>
                      {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </Text>
                  </View>

                  <TouchableOpacity 
                    style={styles.addButton}
                    onPress={() => handleAddToCart(product.name)}
                  >
                    <Text style={styles.addButtonText}>Adicionar 🛒</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📦</Text>
            <Text style={styles.emptyTitle}>Nenhum produto encontrado</Text>
            <Text style={styles.emptySubtitle}>Tente mudar de categoria ou buscar outro termo.</Text>
            <TouchableOpacity 
              style={styles.resetButton}
              onPress={() => {
                setSelectedCategory('Todos');
                setSearchQuery('');
              }}
            >
              <Text style={styles.resetButtonText}>Limpar Filtros</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#080c14', // Elegant deep dark background
    paddingTop: RNStatusBar.currentHeight || 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
    backgroundColor: '#0a0f1d',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#f8fafc',
    letterSpacing: 0.5,
  },
  headerTitleHighlight: {
    color: '#8b5cf6', // Violet color accent
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  cartButton: {
    width: 48,
    height: 48,
    backgroundColor: '#1e293b',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#334155',
  },
  cartIcon: {
    fontSize: 20,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#8b5cf6',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#080c14',
  },
  cartBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  filterSection: {
    backgroundColor: '#0a0f1d',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111827',
    marginHorizontal: 20,
    marginVertical: 12,
    paddingHorizontal: 12,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#f8fafc',
    fontSize: 14,
    height: '100%',
  },
  clearSearchText: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
  categoryScroll: {
    paddingLeft: 20,
  },
  categoryScrollContent: {
    paddingRight: 40,
    gap: 8,
  },
  categoryTab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  categoryTabActive: {
    backgroundColor: '#8b5cf6',
    borderColor: '#a78bfa',
  },
  categoryTabText: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '600',
  },
  categoryTabTextActive: {
    color: '#ffffff',
  },
  productList: {
    flex: 1,
  },
  productListContent: {
    padding: 16,
    paddingBottom: 40,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  card: {
    width: cardWidth,
    backgroundColor: '#111827',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1f2937',
    overflow: 'hidden',
    marginBottom: 8,
  },
  cardImageContainer: {
    height: 120,
    backgroundColor: '#1e293b',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
  },
  ratingBadgeText: {
    color: '#fbbf24',
    fontSize: 10,
    fontWeight: 'bold',
  },
  cardCategoryBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(139, 92, 246, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  cardCategoryBadgeText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  cardDetails: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#f8fafc',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 11,
    color: '#94a3b8',
    lineHeight: 16,
    height: 32,
    marginBottom: 8,
  },
  priceContainer: {
    marginBottom: 10,
  },
  cardPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: '#10b981', // Emerald green price indicator
  },
  addButton: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#f8fafc',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptySubtitle: {
    color: '#64748b',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 40,
  },
  resetButton: {
    backgroundColor: '#8b5cf6',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  resetButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 13,
  },
});
