import React from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform,
  StatusBar
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../constants/colors';

export default function Login({ navigation }) {
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      
      {/* 1. Cabeçalho Curvo e Escuro */}
      <View style={styles.header}>
        <View style={styles.logoArea}>
            <MaterialCommunityIcons name="shield-check" size={60} color={colors.primary} />
            <Text style={styles.title}>Vidence<Text style={styles.titleBold}>Security</Text></Text>
        </View>
        <Text style={styles.subtitle}>Gestão inteligente de frotas e seguros.</Text>
      </View>

      {/* 2. Área de Login (Card Branco sobreposto) */}
      <View style={styles.formContainer}>
        <Text style={styles.welcomeText}>Bem-vindo de volta!</Text>
        
        {/* Input de Email com Ícone */}
        <View style={styles.inputWrapper}>
          <MaterialCommunityIcons name="email-outline" size={20} color={colors.textLight} style={styles.iconInput} />
          <TextInput 
            style={styles.input} 
            placeholder="Seu e-mail corporativo"
            placeholderTextColor={colors.textLight}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
        
        {/* Input de Senha com Ícone */}
        <View style={styles.inputWrapper}>
          <MaterialCommunityIcons name="lock-outline" size={20} color={colors.textLight} style={styles.iconInput} />
          <TextInput 
            style={styles.input} 
            placeholder="Sua senha segura"
            placeholderTextColor={colors.textLight}
            secureTextEntry
          />
        </View>

        <TouchableOpacity>
            <Text style={styles.forgotPass}>Esqueceu a senha?</Text>
        </TouchableOpacity>

        {/* Botão Moderno com Sombra */}
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('Rastreio')}
        >
          <Text style={styles.buttonText}>ACESSAR PAINEL</Text>
          <MaterialCommunityIcons name="arrow-right" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>
      
      {/* Rodapé simples */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Vidence Security © 2025</Text>
      </View>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.darkBg,
    height: '40%', // Ocupa 40% da tela
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 50, // Espaço para o card subir
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  logoArea: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  title: { fontSize: 32, color: '#FFF', marginLeft: 10, letterSpacing: 1 },
  titleBold: { fontWeight: 'bold', color: colors.primary },
  subtitle: { color: '#94A3B8', fontSize: 14 },
  
  formContainer: {
    flex: 1,
    backgroundColor: colors.card,
    marginTop: -40, // Faz o card subir por cima do cabeçalho (Efeito Premium)
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    maxHeight: 380, // Tamanho do card
  },
  welcomeText: { fontSize: 20, fontWeight: 'bold', color: colors.text, marginBottom: 24 },
  
  inputWrapper: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 12, marginBottom: 16,
    borderWidth: 1, borderColor: '#E2E8F0'
  },
  iconInput: { marginLeft: 15 },
  input: { flex: 1, padding: 16, fontSize: 16, color: colors.text },
  
  forgotPass: { color: colors.primary, textAlign: 'right', marginBottom: 24, fontWeight: '600' },
  
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 16, borderRadius: 12,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5
  },
  buttonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16, marginRight: 10 },
  
  footer: { alignItems: 'center', padding: 20 },
  footerText: { color: colors.textLight, fontSize: 12 }
});