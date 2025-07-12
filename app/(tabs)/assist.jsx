import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Keyboard, TouchableWithoutFeedback, LayoutAnimation } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import Header from '@/components/ui/header';
import LocalizeCard from '@/components/ui/localize_card';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AssistScreen() {
  const [input, setInput] = useState('');
  const [localizeCards, setLocalizeCards] = useState([]);
  

  const handleLocalize = () => {
    if (!input.trim()) return;

    const newCard = {
      original: input,
      response: 'This is a temporary AI response placeholder.',
      id: Date.now(),
    };

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setLocalizeCards((prev) => [...prev, newCard]); 
    setInput('');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={{ flex: 1 }}>
          <Header />
          <ScrollView
            contentContainerStyle={{
              flexGrow: 1,
              justifyContent: 'center',
              paddingHorizontal: 20,
              paddingTop: 30,
            }}
            showsVerticalScrollIndicator={false}
          >
            {localizeCards.length === 0 ? (
              <>
                <Text style={styles.title}>BansAI Assists</Text>
                <Text style={styles.subtitle}>Understand what confuses you — in your language</Text>

                
                <View style={styles.tagsContainer}>
                  <Tag label="💭 Importance of Digital Literacy" color="#5A67D8" />
                  <Tag label="❓ What is HTTP Request" color="#F56565" />
                  <Tag label="💡 Importance of Coding" color="#ED64A6" />
                  <Tag label="📚 Tips for fast learning" color="#ECC94B" />
                </View>
              </>
              ) : (
                localizeCards.map((card) => (
                  <LocalizeCard
                    key={card.id}
                    original={card.original}
                    response={card.response}
                    onShare={() => {}}
                    onRetry={() => {}}
                    onFavorite={() => {}}
                  />
                ))
              )
            }
          
            {/* AI Input Box */}
            <View 
              style={[
              styles.inputBox,
              localizeCards.length > 0 ? { minHeight: 50, paddingVertical: 6 } : {}
            ]}>
              <TextInput
                placeholder="Ask BansAI to explain something"
                style={[styles.textArea, localizeCards.length > 0 ? { minHeight: 20 }: { minHeight: 70 }]}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                value={input}
                onChangeText={setInput}
              />

              <View style={styles.actionRow}>
                <TouchableOpacity style={styles.localizeButton} onPress={handleLocalize}>
                  <Text style={styles.localizeText}>Localize</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.localizeButton}>
                  <MaterialIcons name="send" size={18} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

// Tag Component
const Tag = ({ label, color }) => (
  <View style={[styles.tag, { borderColor: color }]}>
    <Text style={{ color, fontSize: 11 }}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  content: { 
    paddingHorizontal: 20, 
    paddingTop: 30 
  },
  title: { 
    fontSize: 34, 
    fontWeight: 'bold', 
    color: '#4C43AE', 
    textAlign: 'center', 
    marginBottom: 32
  },
  subtitle: { 
    fontSize: 18, 
    color: '#4A5568', 
    textAlign: 'center', 
    marginBottom: 20,
    fontWeight:'400'
  },
  tagsContainer: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'center', 
    gap: 10 
  },
  tag: {
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 4,
    margin: 4,
    
  },
  inputBox: {
    marginTop: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#CBD5E0',
    position: 'sticky',
    padding: 12,
    backgroundColor: '#F7FAFC',
    width: '100%',
    minHeight: 120,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  textArea: {
    flex: 1,
    fontSize: 14,
    padding: 8,
    minHeight: 70,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  textInput: { 
    flex: 1, 
    fontSize: 14 
  },
  localizeButton: {
    backgroundColor: '#4C43AE',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },

  localizeText: { 
    color: 'white', 
    fontSize: 12 
  },
  icon: { 
    marginHorizontal: 4
  },
});
