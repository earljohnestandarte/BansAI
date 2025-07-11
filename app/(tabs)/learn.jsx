
import Header from '@/components/ui/header';
import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LearnScreen() {
  return (
    <SafeAreaView>
        <Header />
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Learn Screen Placeholder</Text>
            
        </View>
        <Text>Empty Pani</Text>
        
    </SafeAreaView>
    
  );
}
