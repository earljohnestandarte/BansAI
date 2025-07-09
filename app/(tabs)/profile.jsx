import Header from '@/components/ui/header';
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <SafeAreaView>
        <Header />
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Learn Screen Placeholder</Text>
        </View>
    </SafeAreaView>
  );
}
