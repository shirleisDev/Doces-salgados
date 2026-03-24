import { IMAGES } from '../../assets/images/img'; 

import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Montserrat_700Bold, useFonts } from '@expo-google-fonts/montserrat';

const { height } = Dimensions.get('window');

export default function Home() {
  let [fontsLoaded] = useFonts({ Montserrat_700Bold });
  if (!fontsLoaded) return null;

  const listaProdutos = [
    { id: 1, txt: 'BOLO FESTA', img: IMAGES.BANNER_PRINCIPAL },
    { id: 2, txt: 'BRIGADEIRO', img: IMAGES.DOCE_GOURMET },
    { id: 3, txt: 'KIT KAT',    img: IMAGES.SALGADO_FESTA },
    { id: 4, txt: 'DOCES',      img: IMAGES.LOGO_KR },
    { id: 5, txt: 'ESPECIAL',   img: IMAGES.BANNER_PRINCIPAL },
    { id: 6, txt: 'GOURMET',    img: IMAGES.DOCE_GOURMET },
  ];

  return (
    <View style={styles.mainContainer}>
      
      {/* 1. CONTAINER SUPERIOR (ESTÁTICO - 30%) */}
      <View style={styles.topContainer}>
        <Image source={IMAGES.BANNER_PRINCIPAL} style={styles.bannerImage} resizeMode="cover" />
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.overlay}>
          <Text style={styles.brandTitle}>Harmonia Gourmet</Text>
          <View style={styles.titleUnderline} />
        </LinearGradient>
      </View>

      {/* 2. CONTAINER INFERIOR (70% - COM EFEITO DE ROLAGEM / SCROLL) */}
      <View style={styles.bottomContainer}>
        
        {/* O ScrollView abaixo é que cria a barra de rolagem */}
        <ScrollView 
          contentContainerStyle={styles.grid} 
          showsVerticalScrollIndicator={true}
        >
          {listaProdutos.map((item) => (
            <TouchableOpacity key={item.id} style={styles.squareTagWrapper}>
              <LinearGradient colors={['#fc9c1f','#d38826', '#f4b562','#f8ce98', '#B22222']} style={styles.gradientTag}>
                <View style={styles.circleInternal}>
                  <Image source={item.img} style={styles.productImg} resizeMode="cover" />
                </View>
                <Text style={styles.tagText}>{item.txt}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </ScrollView>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#F9F7F2' },
  topContainer: { height: height * 0.30, width: '100%' },
  bannerImage: { width: '100%', height: '100%' },
  overlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' },
  brandTitle: { color: '#FFF', fontSize: 26, fontWeight: 'bold', letterSpacing: 4, fontFamily: 'Montserrat_700Bold' },
  titleUnderline: { height: 2, width: 60, backgroundColor: '#FFF', marginTop: 10 },

  // Estilos da parte de baixo (70%)
  bottomContainer: { 
    height: height * 0.70, 
    marginTop: 300, 
    paddingHorizontal: 15 
    
  },
  grid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between', 
    paddingBottom: 50 // Espaço extra para conseguir rolar até o fim
  },
  squareTagWrapper: { width: '31%', aspectRatio: 1, marginBottom: 20 },
  gradientTag: { flex: 1, borderRadius: 20, justifyContent: 'center', alignItems: 'center', padding: 5 },
  circleInternal: { width: '60%', aspectRatio: 1, borderRadius: 300, backgroundColor: '#f99090', overflow: 'hidden' },
  productImg: { width: '100%', height: '100%' },
  tagText: { color: '#FFF', fontSize: 10, fontWeight: 'bold', marginTop: 5, textAlign: 'center' }
});
