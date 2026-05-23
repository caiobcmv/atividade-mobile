import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  Image, 
  SafeAreaView, 
  TouchableOpacity, 
  Share, 
  Dimensions, 
  StatusBar as RNStatusBar 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const handleShare = async () => {
    try {
      await Share.share({
        message: 'Confira esta matéria incrível sobre o futuro da IA no FutureTech News!',
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.headerButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>FutureTech <Text style={styles.headerTitleHighlight}>News</Text></Text>
        <TouchableOpacity style={styles.headerButton} onPress={() => setBookmarked(!bookmarked)}>
          <Text style={[styles.headerButtonText, bookmarked && styles.activeText]}>
            {bookmarked ? '★' : '☆'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Main ScrollView */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        {/* Category Badge */}
        <View style={styles.badgeContainer}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>INTELIGÊNCIA ARTIFICIAL</Text>
          </View>
          <Text style={styles.readTime}>•  5 min de leitura</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>
          O Amanhecer da Superinteligência: Como a IA está redefinindo os limites do conhecimento humano
        </Text>

        {/* Author Info */}
        <View style={styles.authorContainer}>
          <View style={styles.authorAvatar}>
            <Text style={styles.authorAvatarText}>CV</Text>
          </View>
          <View style={styles.authorDetails}>
            <Text style={styles.authorName}>Clara Vasconcelos</Text>
            <Text style={styles.authorDate}>Atualizado em 23 de Maio, 2026</Text>
          </View>
        </View>

        {/* News Image */}
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80' }} 
            style={styles.image}
            resizeMode="cover"
          />
          <Text style={styles.imageCaption}>Representação visual de redes neurais conectadas globalmente. (Foto: Unsplash)</Text>
        </View>

        {/* Quick Interaction Bar */}
        <View style={styles.interactionBar}>
          <TouchableOpacity 
            style={[styles.interactionButton, liked && styles.activeInteractionButton]} 
            onPress={() => setLiked(!liked)}
          >
            <Text style={[styles.interactionIcon, liked && styles.activeText]}>{liked ? '❤️' : '🤍'}</Text>
            <Text style={[styles.interactionText, liked && styles.activeText]}>
              {liked ? 'Curtido' : 'Curtir'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.interactionButton} onPress={handleShare}>
            <Text style={styles.interactionIcon}>🔗</Text>
            <Text style={styles.interactionText}>Compartilhar</Text>
          </TouchableOpacity>
        </View>

        {/* Long Text / News Content */}
        <View style={styles.contentContainer}>
          <Text style={styles.paragraph}>
            <Text style={styles.dropCap}>A </Text>
            inteligência artificial deixou de ser uma promessa futurista para se tornar a espinha dorsal da inovação contemporânea. Nas últimas semanas, novos modelos de linguagem multimodal demonstraram habilidades que desafiam nossa compreensão tradicional sobre aprendizado de máquina e raciocínio lógico abstrato.
          </Text>

          <Text style={styles.paragraph}>
            Pesquisadores de todo o mundo estão relatando avanços significativos na integração de redes neurais artificiais com sistemas cognitivos complexos. Esses novos algoritmos são capazes não apenas de processar volumes massivos de dados em frações de segundo, mas também de gerar hipóteses científicas inéditas na busca por novos tratamentos médicos e na otimização de energias limpas.
          </Text>

          {/* Blockquote */}
          <View style={styles.blockquoteContainer}>
            <Text style={styles.blockquoteText}>
              "Não estamos apenas criando ferramentas melhores; estamos construindo uma extensão para a própria capacidade cognitiva humana."
            </Text>
            <Text style={styles.blockquoteAuthor}>— Dr. Marcus Reynolds, Diretor de Pesquisas do Instituto de Futuro Digital</Text>
          </View>

          <Text style={styles.subtitle}>1. A Convergência Tecnológica</Text>

          <Text style={styles.paragraph}>
            O grande diferencial desta nova era é a convergência de três fatores essenciais: o poder computacional exponencial das arquiteturas quânticas em estágio inicial, a abundância de dados de alta qualidade e o aprimoramento refinado de algoritmos auto-supervisionados. Juntos, esses elementos criam um ecossistema ideal para a auto-evolução dos sistemas.
          </Text>

          <Text style={styles.paragraph}>
            Setores industriais já começam a sentir as transformações profundas. Da agricultura de extrema precisão ao planejamento urbano automatizado de megacidades, as decisões baseadas em modelos preditivos de inteligência artificial reduziram desperdícios em até 40% nas fases de teste.
          </Text>

          <Text style={styles.subtitle}>2. Os Desafios da Governança e Ética</Text>

          <Text style={styles.paragraph}>
            Contudo, tamanho avanço traz consigo responsabilidades gigantescas. A governança global sobre o alinhamento ético dessas tecnologias é a prioridade número um entre líderes de tecnologia e governos. Como garantir que uma inteligência artificial em constante evolução continue agindo em prol dos interesses e bem-estar da humanidade?
          </Text>

          <Text style={styles.paragraph}>
            Fóruns internacionais têm se reunido semanalmente para desenhar as primeiras diretrizes de um tratado global sobre segurança algorítmica. O desafio reside em equilibrar a regulamentação necessária para mitigar riscos catastróficos sem asfixiar o espírito criativo e de descoberta científica que move a indústria.
          </Text>

          <Text style={styles.paragraph}>
            À medida que avançamos para a segunda metade desta década, uma coisa é certa: a simbiose entre seres humanos e inteligência artificial definirá os próximos séculos da nossa história. Aqueles que aprenderem a colaborar intimamente com esses sistemas híbridos liderarão as maiores conquistas do amanhã.
          </Text>
        </View>

        {/* Tags Section */}
        <View style={styles.tagsContainer}>
          <Text style={styles.tagsLabel}>Tags relacionadas:</Text>
          <View style={styles.tagsList}>
            {['#IA', '#Inovação', '#Futuro', '#Tecnologia', '#Ciência'].map((tag, idx) => (
              <View key={idx} style={styles.tagBadge}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Newsletter Signup Card */}
        <View style={styles.newsletterCard}>
          <Text style={styles.newsletterTitle}>Gostou desse conteúdo?</Text>
          <Text style={styles.newsletterSubtitle}>Receba as principais novidades de tecnologia diretamente no seu feed todas as manhãs.</Text>
          <TouchableOpacity style={styles.newsletterButton}>
            <Text style={styles.newsletterButtonText}>Inscrever-se na Newsletter</Text>
          </TouchableOpacity>
        </View>
        
        {/* Footer info */}
        <Text style={styles.footerText}>© 2026 FutureTech News. Todos os direitos reservados.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0b0f19', // Sleek dark theme background
    paddingTop: RNStatusBar.currentHeight || 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
    backgroundColor: '#0b0f19',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1e293b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerButtonText: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#f8fafc',
    letterSpacing: 0.5,
  },
  headerTitleHighlight: {
    color: '#38bdf8', // Neon blue accent
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  badge: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
  },
  badgeText: {
    color: '#38bdf8',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  readTime: {
    color: '#64748b',
    fontSize: 12,
    marginLeft: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#f8fafc',
    lineHeight: 34,
    marginBottom: 16,
  },
  authorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#131927',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  authorAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#38bdf8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  authorAvatarText: {
    color: '#0b0f19',
    fontWeight: 'bold',
    fontSize: 16,
  },
  authorDetails: {
    justifyContent: 'center',
  },
  authorName: {
    color: '#f8fafc',
    fontSize: 14,
    fontWeight: '600',
  },
  authorDate: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 2,
  },
  imageContainer: {
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    backgroundColor: '#1e293b',
  },
  imageCaption: {
    color: '#64748b',
    fontSize: 11,
    marginTop: 8,
    fontStyle: 'italic',
    lineHeight: 16,
    textAlign: 'center',
  },
  interactionBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#1e293b',
    paddingVertical: 12,
    marginBottom: 24,
    justifyContent: 'space-around',
  },
  interactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  activeInteractionButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  interactionIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  interactionText: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '600',
  },
  activeText: {
    color: '#f43f5e',
  },
  contentContainer: {
    marginBottom: 30,
  },
  paragraph: {
    fontSize: 16,
    color: '#cbd5e1',
    lineHeight: 28,
    marginBottom: 20,
    textAlign: 'justify',
  },
  dropCap: {
    fontSize: 32,
    fontWeight: '800',
    color: '#38bdf8',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f8fafc',
    marginTop: 15,
    marginBottom: 12,
    lineHeight: 26,
  },
  blockquoteContainer: {
    borderLeftWidth: 4,
    borderLeftColor: '#38bdf8',
    backgroundColor: '#131927',
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginVertical: 20,
    borderRadius: 4,
  },
  blockquoteText: {
    color: '#e2e8f0',
    fontSize: 15,
    fontStyle: 'italic',
    lineHeight: 24,
    marginBottom: 8,
  },
  blockquoteAuthor: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '600',
  },
  tagsContainer: {
    marginBottom: 30,
  },
  tagsLabel: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
  },
  tagsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagBadge: {
    backgroundColor: '#1e293b',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  tagText: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: '500',
  },
  newsletterCard: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 30,
  },
  newsletterTitle: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  newsletterSubtitle: {
    color: '#94a3b8',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  newsletterButton: {
    backgroundColor: '#38bdf8',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  newsletterButtonText: {
    color: '#0b0f19',
    fontWeight: '700',
    fontSize: 14,
  },
  footerText: {
    textAlign: 'center',
    color: '#475569',
    fontSize: 11,
    marginTop: 10,
  },
});
