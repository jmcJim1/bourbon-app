import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import AgeGateScreen from './screens/AgeGateScreen';
import HomeScreen from './screens/HomeScreen';

export default function App() {
  const [acknowledged, setAcknowledged] = useState(false);

  if (!acknowledged) {
    return (
      <>
        <StatusBar style="light" />
        <AgeGateScreen onAcknowledge={() => setAcknowledged(true)} />
      </>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      <HomeScreen />
    </>
  );
}
