import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type Props = {
  onAcknowledge: () => void;
};

export default function AgeGateScreen({ onAcknowledge }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.divider} />

        <Text style={styles.heading}>DRINK RESPONSIBLY</Text>

        <Text style={styles.body}>
          This app contains content related to the consumption of alcohol.
        </Text>

        <Text style={styles.body}>
          By continuing, you confirm that you are{' '}
          <Text style={styles.emphasis}>21 years of age or older</Text> and
          legally permitted to consume alcohol in your jurisdiction.
        </Text>

        <Text style={styles.body}>
          Please drink responsibly. Never drink and drive.
        </Text>

        <View style={styles.divider} />

        <TouchableOpacity
          style={styles.button}
          onPress={onAcknowledge}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="I understand, I am 21 or older"
        >
          <Text style={styles.buttonText}>I Understand</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1A0F00',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 40,
  },
  logoContainer: {
    marginBottom: 32,
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 24,
  },
  divider: {
    width: '80%',
    height: 1,
    backgroundColor: '#4A3520',
    marginVertical: 24,
  },
  heading: {
    fontWeight: '800',
    fontSize: 22,
    letterSpacing: 3,
    color: '#C8860A',
    textAlign: 'center',
    marginBottom: 24,
  },
  body: {
    fontSize: 16,
    lineHeight: 26,
    color: '#F5ECD7',
    textAlign: 'center',
    marginBottom: 16,
  },
  emphasis: {
    fontWeight: '700',
    color: '#C8860A',
  },
  button: {
    marginTop: 8,
    width: '100%',
    backgroundColor: '#C8860A',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A0F00',
    letterSpacing: 1,
  },
});
