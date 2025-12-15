import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  StatusBar, 
  SafeAreaView,
  Platform
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons'; 
import colors from '../constants/colors';

// --- DADOS MOCKADOS (Simulando sua frota/família) ---
const frotaData = [
  { id: 1, nome: 'Onix (Você)', placa: 'KJG-1029', status: 'online', bateria: '100%', lat: -8.05428, long: -34.8813, icon: 'car-sports' },
  { id: 2, nome: 'Fiat Strada', placa: 'QOY-8876', status: 'parado', bateria: '85%', lat: -8.06000, long: -34.8900, icon: 'truck-pickup' },
  { id: 3, nome: 'Moto Honda', placa: 'PZZ-1234', status: 'offline', bateria: '10%', lat: -8.05000, long: -34.8700, icon: 'motorbike' },
];

export default function Rastreio() {
  // Veículo selecionado no momento (começa com o primeiro)
  const [selectedId, setSelectedId] = useState(1);
  const veiculoFocado = frotaData.find(v => v.id === selectedId);

  // Função para definir a cor do status
  const getStatusColor = (status) => {
    if (status === 'online') return colors.success;
    if (status === 'parado') return colors.warning;
    return colors.textLight;
  };

  return (
    <View style={styles.container}>
      {/* Barra de Status Transparente para o mapa subir */}
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      {/* 1. O MAPA IMERSIVO */}
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -8.05428, longitude: -34.8813,
          latitudeDelta: 0.02, longitudeDelta: 0.02,
        }}
      >
        {frotaData.map(veiculo => (
          <Marker 
            key={veiculo.id}
            coordinate={{ latitude: veiculo.lat, longitude: veiculo.long }}
            onPress={() => setSelectedId(veiculo.id)}
          >
             {/* Marcador estilo Life360 (Bolinha com ícone) */}
            <View style={[
                styles.markerContainer, 
                { borderColor: selectedId === veiculo.id ? colors.primary : 'white' },
                selectedId === veiculo.id && styles.markerSelectedShadow
            ]}>
               <View style={[styles.markerInner, { backgroundColor: getStatusColor(veiculo.status) }]}>
                  <MaterialCommunityIcons name={veiculo.icon} size={20} color="white" />
               </View>
            </View>
          </Marker>
        ))}
      </MapView>

      {/* 2. BARRA SUPERIOR FLUTUANTE (Top Bar) */}
      <SafeAreaView style={styles.topBarSafeArea}>
        <View style={styles.topBarContainer}>
          <TouchableOpacity style={styles.topBarButton}>
             <Ionicons name="menu" size={24} color={colors.text} />
          </TouchableOpacity>
          <View style={styles.topBarTitleContainer}>
             <Text style={styles.topGroupName}>Minha Frota</Text>
             <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>3 ativos</Text>
             </View>
          </View>
          <TouchableOpacity style={styles.topBarButton}>
             <Ionicons name="settings-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* 3. BOTÕES FLUTUANTES NO MAPA (FABs) */}
      <View style={styles.fabContainer}>
         <TouchableOpacity style={styles.fabButton}>
            <MaterialCommunityIcons name="crosshairs-gps" size={24} color={colors.primary} />
         </TouchableOpacity>
         <TouchableOpacity style={[styles.fabButton, styles.sosButton]}>
            <Text style={styles.sosText}>SOS</Text>
         </TouchableOpacity>
      </View>

      {/* 4. PAINEL INFERIOR (Bottom Sheet Fixo estilo Life360) */}
      <View style={styles.bottomSheetContainer}>
        {/* "Puxador" do painel */}
        <View style={styles.bottomSheetHandle} />

        <Text style={styles.bottomSheetTitle}>Veículos e Membros</Text>

        {/* Lista de Veículos Horizontal (Avatar Row) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.avatarScroll}>
          {frotaData.map(veiculo => (
             <TouchableOpacity 
                key={veiculo.id} 
                style={[styles.avatarItem, selectedId === veiculo.id && styles.avatarSelected]}
                onPress={() => setSelectedId(veiculo.id)}
             >
                 <View style={[styles.avatarCircle, { backgroundColor: getStatusColor(veiculo.status) }]}>
                    <MaterialCommunityIcons name={veiculo.icon} size={24} color="white" />
                 </View>
                 <Text style={styles.avatarName}>{veiculo.nome.split(' ')[0]}</Text>
             </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.avatarItem}>
             <View style={[styles.avatarCircle, { backgroundColor: colors.divider }]}>
                <Ionicons name="add" size={24} color={colors.text} />
             </View>
             <Text style={styles.avatarName}>Add</Text>
         </TouchableOpacity>
        </ScrollView>

        <View style={styles.divider} />

        {/* Detalhe do Veículo Selecionado */}
        <View style={styles.detailItem}>
            <View>
                <Text style={styles.detailName}>{veiculoFocado.nome}</Text>
                <Text style={styles.detailInfo}>{veiculoFocado.placa} • Bateria {veiculoFocado.bateria}</Text>
            </View>
            <View style={{alignItems: 'flex-end'}}>
                 <Text style={[styles.detailStatus, { color: getStatusColor(veiculoFocado.status) }]}>
                    {veiculoFocado.status.toUpperCase()}
                 </Text>
                 <Text style={styles.lastSeen}>Atualizado há 1 min</Text>
            </View>
        </View>
        
        {/* Botão de Ação Principal */}
        <TouchableOpacity style={styles.actionButton}>
            <MaterialCommunityIcons name="shield-lock" size={20} color="white" style={{marginRight: 8}}/>
            <Text style={styles.actionButtonText}>Opções de Segurança</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  map: { ...StyleSheet.absoluteFillObject }, // Mapa preenche tudo atrás
  
  // Estilo dos Marcadores no Mapa
  markerContainer: {
    backgroundColor: 'white', padding: 3, borderRadius: 30, borderWidth: 3,
    shadowColor: "#000", shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.2, elevation: 3
  },
  markerSelectedShadow: { shadowColor: colors.primary, shadowOpacity: 0.5, elevation: 6 },
  markerInner: { padding: 6, borderRadius: 20 },

  // Top Bar
  topBarSafeArea: { position: 'absolute', top: 0, left: 0, right: 0 },
  topBarContainer: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginHorizontal: 20, marginTop: Platform.OS === 'android' ? 40 : 10,
    backgroundColor: 'white', padding: 10, borderRadius: 30,
    shadowColor: "#000", shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.1, elevation: 3
  },
  topBarButton: { padding: 5 },
  topBarTitleContainer: { alignItems: 'center' },
  topGroupName: { fontSize: 16, fontWeight: 'bold', color: colors.text },
  statusBadge: { flexDirection: 'row', alignItems: 'center' },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success, marginRight: 5 },
  statusText: { fontSize: 12, color: colors.textLight },

  // FABs (Botões no mapa)
  fabContainer: { position: 'absolute', right: 20, top: '25%' },
  fabButton: {
    backgroundColor: 'white', width: 50, height: 50, borderRadius: 25,
    justifyContent: 'center', alignItems: 'center', marginBottom: 15,
    shadowColor: "#000", shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.15, elevation: 4
  },
  sosButton: { backgroundColor: colors.danger },
  sosText: { color: 'white', fontWeight: 'bold' },

  // Painel Inferior (Bottom Sheet Style)
  bottomSheetContainer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: 'white', 
    borderTopLeftRadius: 30, borderTopRightRadius: 30,
    padding: 20, paddingBottom: 40,
    shadowColor: "#000", shadowOffset: {width: 0, height: -3}, shadowOpacity: 0.1, elevation: 10
  },
  bottomSheetHandle: {
    width: 40, height: 5, backgroundColor: colors.divider, borderRadius: 3,
    alignSelf: 'center', marginBottom: 15
  },
  bottomSheetTitle: { fontSize: 18, fontWeight: 'bold', color: colors.text, marginBottom: 15 },
  
  // Lista Horizontal de Avatares
  avatarScroll: { marginBottom: 20, flexDirection: 'row' },
  avatarItem: { alignItems: 'center', marginRight: 20, opacity: 0.6 },
  avatarSelected: { opacity: 1 },
  avatarCircle: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginBottom: 5 },
  avatarName: { fontSize: 12, color: colors.text, fontWeight: '600' },

  divider: { height: 1, backgroundColor: colors.divider, marginBottom: 20 },

  // Detalhes do Item Selecionado
  detailItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  detailName: { fontSize: 18, fontWeight: 'bold', color: colors.text },
  detailInfo: { color: colors.textLight, marginTop: 4 },
  detailStatus: { fontWeight: 'bold', fontSize: 14 },
  lastSeen: { color: colors.textLight, fontSize: 12, marginTop: 2 },

  // Botão de Ação Principal
  actionButton: {
    backgroundColor: colors.primary, padding: 16, borderRadius: 12,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center'
  },
  actionButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});