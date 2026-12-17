import { StatusBar } from 'expo-status-bar';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.brandMark}>
          <Text style={styles.brandInitial}>I</Text>
        </View>
        <View>
          <Text style={styles.brandName}>DIATINF</Text>
          <Text style={styles.brandSubtitle}>IFRN · INFOWEB</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.profileBadge}>
          <Text style={styles.profileInitials}>GC</Text>
        </View>
        <Text style={styles.eyebrow}>PROGRAMAÇÃO ORIENTADA A SERVIÇOS</Text>
        <Text style={styles.title}>Olá, eu sou</Text>
        <Text style={styles.name}>Gabriel Carrilho da Silva</Text>
        <Text style={styles.description}>
          Estudante de Infoweb e desenvolvedor em formação. Este é meu primeiro
          projeto mobile com React Native e Expo.
        </Text>

        <View style={styles.projectCard}>
          <View style={styles.projectIcon}>
            <Text style={styles.projectIconText}>{'{ }'}</Text>
          </View>
          <View style={styles.projectCopy}>
            <Text style={styles.projectTitle}>Frontend mobile</Text>
            <Text style={styles.projectSubtitle}>Construído com React Native</Text>
          </View>
          <View style={styles.statusDot} />
        </View>

        <Pressable
          accessibilityRole="link"
          accessibilityLabel="Abrir perfil do GitHub de Gabriel"
          onPress={() => Linking.openURL('https://github.com/gabrielzzzs')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Conheça meu GitHub</Text>
          <Text style={styles.buttonArrow}>↗</Text>
        </Pressable>
      </View>

      <Text style={styles.footer}>FEITO COM CURIOSIDADE E CAFÉ ☕</Text>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FA',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 22,
  },
  topBar: {
    width: '100%',
    maxWidth: 480,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  brandMark: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#123B5D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandInitial: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  brandName: {
    color: '#123B5D',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  brandSubtitle: {
    color: '#728297',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 2,
  },
  content: {
    width: '100%',
    maxWidth: 440,
    alignItems: 'center',
    paddingVertical: 28,
  },
  profileBadge: {
    width: 94,
    height: 94,
    borderRadius: 32,
    backgroundColor: '#D9EAF8',
    borderWidth: 5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 26,
  },
  profileInitials: {
    color: '#1769AA',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 1,
  },
  eyebrow: {
    color: '#1769AA',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    textAlign: 'center',
    marginBottom: 12,
  },
  title: {
    color: '#24364B',
    fontSize: 21,
    fontWeight: '500',
  },
  name: {
    color: '#123B5D',
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 36,
    textAlign: 'center',
    marginTop: 4,
  },
  description: {
    color: '#64748B',
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    marginTop: 14,
    maxWidth: 380,
  },
  projectCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginTop: 28,
    shadowColor: '#123B5D',
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  projectIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#E8F2FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  projectIconText: {
    color: '#1769AA',
    fontSize: 17,
    fontWeight: '800',
  },
  projectCopy: {
    flex: 1,
    marginLeft: 13,
  },
  projectTitle: {
    color: '#24364B',
    fontSize: 14,
    fontWeight: '700',
  },
  projectSubtitle: {
    color: '#8492A5',
    fontSize: 12,
    marginTop: 4,
  },
  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#39A981',
  },
  button: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1769AA',
    borderRadius: 15,
    paddingVertical: 16,
    marginTop: 18,
  },
  buttonPressed: {
    opacity: 0.82,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  buttonArrow: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    marginLeft: 8,
  },
  footer: {
    color: '#9AA7B7',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    textAlign: 'center',
  },
});
