import Header from '@/components/ui/header';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FunScreen() {
  const [activeTab, setActiveTab] = useState('Coding');
  const [activeSection, setActiveSection] = useState('Roadmap');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Top Tabs */}

      <Header/>
      <LinearGradient
        colors={['#F0698B', '#3626EF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.bannerContainer}
      >
        <View style={styles.topTabs}>
          <Pressable onPress={() => setActiveTab('Coding')} style={[styles.topTab, activeTab === 'Coding' && styles.activeTopTab]}>
            <Text style={[styles.topTabText, activeTab === 'Coding' && styles.activeTopTabText]}>Coding</Text>
          </Pressable>
          <Pressable onPress={() => setActiveTab('Digital Literacy')} style={[styles.topTab, activeTab === 'Digital Literacy' && styles.activeTopTab]}>
            <Text style={[styles.topTabText, activeTab === 'Digital Literacy' && styles.activeTopTabText]}>Digital Literacy</Text>
          </Pressable>
        </View>
        <Image
          source={require('@/assets/images/Learn the Filipino Way.png')}
          style={styles.bannerImage}
          resizeMode="cover"
        />
      </LinearGradient>

      {/* Section Tabs */}
      <View style={styles.sectionTabs}> 
        <Pressable onPress={() => setActiveSection('Roadmap')} style={[styles.sectionTab, activeSection === 'Roadmap' && styles.activeSectionTab]}>
          <Text style={[styles.sectionTabText, activeSection === 'Roadmap' && styles.activeSectionTabText]}>Roadmap</Text>
        </Pressable>
        <Pressable onPress={() => setActiveSection('Progress')} style={[styles.sectionTab, activeSection === 'Progress' && styles.activeSectionTab]}>
          <Text style={[styles.sectionTabText, activeSection === 'Progress' && styles.activeSectionTabText]}>Progress</Text>
        </Pressable>
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {activeSection === 'Roadmap' ? (
          <View style={styles.roadmapContainer}>
            {/* Roadmap Steps */}
            <View style={styles.roadmapStep}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>👤</Text>
              </View>
              <View style={styles.roadmapCard}>
                <Text style={styles.roadmapTitle}>Intro to Web Development</Text>
                <Pressable style={styles.continueBtn}>
                  <Text style={styles.continueBtnText}>Continue</Text>
                </Pressable>
              </View>
            </View>
            {/* Dotted Line */}
            <View style={styles.dottedLine} />
            <View style={styles.roadmapStep}>
              <View style={styles.roadmapCard}>
                <Text style={styles.roadmapTitle}>HTML Basics, and Advanced</Text>
                <Pressable style={styles.viewBtn}>
                  <Text style={styles.viewBtnText}>View</Text>
                </Pressable>
              </View>
            </View>
            <View style={styles.dottedLine} />
            <View style={styles.roadmapStep}>
              <View style={styles.roadmapCard}>
                <Text style={styles.roadmapTitle}>JS Basics, Advanced</Text>
                <Pressable style={styles.viewBtn}>
                  <Text style={styles.viewBtnText}>View</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.progressContainer}>
            <Text style={{ textAlign: 'center', marginTop: 32, color: '#888' }}>Progress tracking coming soon!</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topTabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom:40
  },
  topTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTopTab: {
    borderBottomColor: '#fff',
  },
  topTabText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '300',
  },
  activeTopTabText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  bannerContainer: {
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  bannerImage: {
    width: 260,
    height: 120,
    borderRadius: 12,
    marginBottom: 8,
  },
  bannerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6C63FF',
    marginBottom: 4,
  },
  sectionTabs: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
  },
  sectionTab: {
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    marginHorizontal: 8,
  },
  activeSectionTab: {
    borderBottomColor: '#FF5A5F',
  },
  sectionTabText: {
    fontSize: 16,
    color: '#888',
    fontWeight: '500',
  },
  activeSectionTabText: {
    color: '#FF5A5F',
    fontWeight: 'bold',
  },
  roadmapContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: '#fff',
    flex: 1,
  },
  roadmapStep: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#6C63FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 22,
    color: '#fff',
  },
  roadmapCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    minWidth: 180,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 2,
    borderWidth: 1,
    borderColor: '#eee',
  },
  roadmapTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
    color: '#222',
  },
  continueBtn: {
    backgroundColor: '#6C63FF',
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
  },
  continueBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  viewBtn: {
    backgroundColor: '#222',
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
  },
  viewBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  dottedLine: {
    width: 4,
    height: 32,
    borderLeftWidth: 2,
    borderColor: '#bbb',
    borderStyle: 'dotted',
    alignSelf: 'center',
    marginVertical: 0,
    marginLeft: 20,
  },
  progressContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
});