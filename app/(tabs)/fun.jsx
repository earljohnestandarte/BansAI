
import Header from '@/components/ui/header';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FunScreen() {
  return (
    <SafeAreaView>
      <Header />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Fun Screen Placeholder</Text>
      </View>
    </SafeAreaView>
  );
}
