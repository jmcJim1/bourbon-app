import { SafeAreaView, StyleSheet, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Welcome to Bourbon App</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A0F00',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#F5ECD7',
    fontSize: 22,
    fontWeight: '700',
  },
});
