
import React from 'react';
import { Text, View } from 'react-native';
import Header from '@/components/ui/header';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AssistScreen() {
  return (
    <SafeAreaView>
        <Header />
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>BansAI Assists Placeholder</Text>
        </View>
    </SafeAreaView>
  );
}
