import React, { useEffect, useState } from 'react';
import { View, Text, Platform } from 'react-native';
import { initHealthConnect, getStepsToday } from './src/services/healthService';

export default function App() {
  const [steps, setSteps] = useState(0);
  const [hint, setHint] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        await initHealthConnect();
        const records = await getStepsToday();
        const total = records.reduce(
          (sum, item) => sum + (item.count ?? 0),
          0
        );
        setSteps(total);
      } catch (e) {
        setHint(
          e instanceof Error ? e.message : 'Could not load steps from Health Connect.'
        );
      }
    }

    load();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f172a', padding: 24 }}>
      <Text style={{ color: '#94a3b8' }}>Steps Today</Text>
      <Text style={{ color: '#fff', fontSize: 48 }}>{steps}</Text>
      {Platform.OS !== 'android' ? (
        <Text style={{ color: '#64748b', textAlign: 'center', marginTop: 16 }}>
          Step counts use Health Connect on Android. This screen is a placeholder on iOS.
        </Text>
      ) : null}
      {hint ? (
        <Text style={{ color: '#f87171', textAlign: 'center', marginTop: 16 }}>{hint}</Text>
      ) : null}
    </View>
  );
}