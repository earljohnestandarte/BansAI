import React, { useState } from 'react';
import { Text, View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '@/components/ui/header';
import ModuleCard from '@/components/ui/module_card'; // make sure path is correct
import { modules } from '@/app/data/modules';

export default function LearnScreen() {
  const [activeTab, setActiveTab] = useState('Coding');

  // Filter modules based on the selected field
  const filteredModules = modules.filter((mod) => mod.field === activeTab);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F4F4F4' }}>
      <Header />
      <View style={styles.topTabs}>
        <Pressable
          onPress={() => setActiveTab('Coding')}
          style={[styles.topTab, activeTab === 'Coding' && styles.activeTopTab]}
        >
          <Text style={[styles.topTabText, activeTab === 'Coding' && styles.activeTopTabText]}>
            Coding
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setActiveTab('Digital Literacy')}
          style={[styles.topTab, activeTab === 'Digital Literacy' && styles.activeTopTab]}
        >
          <Text
            style={[
              styles.topTabText,
              activeTab === 'Digital Literacy' && styles.activeTopTabText,
            ]}
          >
            Digital Literacy
          </Text>
        </Pressable>
      </View>
      <View style={styles.container}>

      <ScrollView
        contentContainerStyle={[styles.moduleList, { paddingBottom: 100 }]} // Add bottom padding
        showsVerticalScrollIndicator={false}
      >
        {filteredModules.map((mod, index) => (
          <ModuleCard
            key={index}
            moduleTitle={mod.title}
            description={mod.description}
            level={mod.level}
            readDuration={mod.readDuration}
            fileSize={mod.fileSize}
            onPreview={mod.onPreview}
            onDownload={mod.onDownload}
            field={mod.field}
          />
        ))}
      </ScrollView>

      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container:{
    flex: 1,
    paddingHorizontal: 16
    
  },
  topTabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  topTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8, 
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTopTab: {
    borderBottomColor: '#2C2A45',
  },
  topTabText: {
    fontSize: 14,
    color: '#2C2A45',
    fontWeight: '300',
  },
  activeTopTabText: {
    color: '#2C2A45',
    fontWeight: 'bold',
  },
})
