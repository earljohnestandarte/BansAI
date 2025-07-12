import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  LayoutAnimation,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Header from '@/components/ui/header';
import LocalizeCard from '@/components/ui/localize_card';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AssistScreen() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);


  const handleLocalize = () => {
    if (!input.trim()) return;

    const newCard = {
      id: Date.now(),
      type: 'localize',
      original: input,
      response: 'This is a temporary AI response placeholder.',
    };

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setMessages(prev => [...prev, newCard]);
    setInput('');
  };


  const handleSend = () => {
    if (!input.trim()) return;

    const timestamp = Date.now();

    const userMsg = {
      id: timestamp,
      type: 'chat',
      role: 'user',
      text: input,
    };

    const assistantMsg = {
      id: timestamp + 1,
      type: 'chat',
      role: 'assistant',
      text: 'This is a placeholder response from BansAI.',
    };

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setMessages(prev => [...prev, userMsg, assistantMsg]);
    setInput('');
  };


  useEffect(() => {
    setMessages([]); // Only clear once
  }, []);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={styles.safe}>
          <Header />

          {/* Scrollable area (cards or intro) */}
          <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={true}>
            {messages.length === 0 ? (
              <>
                <Text style={styles.title}>BansAI Assists</Text>
                <Text style={styles.subtitle}>
                  Understand what confuses you — in your language
                </Text>

                <View style={styles.tagsContainer}>
                  <Tag label="💭 Importance of Digital Literacy" color="#5A67D8" />
                  <Tag label="❓ What is HTTP Request" color="#F56565" />
                  <Tag label="💡 Importance of Coding" color="#ED64A6" />
                  <Tag label="📚 Tips for fast learning" color="#ECC94B" />
                </View>
              </>
            ) : (
              messages.map((msg) => {
                if (msg.type === 'localize') {
                  return (
                    <LocalizeCard
                      key={msg.id}
                      original={msg.original}
                      response={msg.response}
                      onShare={() => {}}
                      onRetry={() => {}}
                      onFavorite={() => {}}
                    />
                  );
                } else {
                  return (
                    <View
                      key={msg.id}
                      style={[
                        styles.chatBubble,
                        msg.role === 'user' ? styles.userBubble : styles.assistantBubble,
                      ]}
                    >
                      <Text style={[styles.chatText, (msg.role === 'user' ? { color: '#fff' } : { color: 'black'})]}>
                        {msg.text}
                      </Text>
                    </View>
                  );
                }
              })
            )}

          </ScrollView>


          {/* Sticky input box */}
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Ask BansAI to explain something"
              multiline
              value={input}
              onChangeText={setInput}
              style={[
                styles.textArea,
                messages.length > 0 ? { minHeight: 20 } : { minHeight: 70 },
              ]}
              textAlignVertical="top"
              numberOfLines={4}
            />

            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.localizeButton} onPress={handleLocalize}>
                <Text style={styles.localizeText}>Localize</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.localizeButton} onPress={handleSend}>
                <MaterialIcons name="send" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

/* --- Tag component --- */
const Tag = ({ label, color }) => (
  <View style={[styles.tag, { borderColor: color }]}>
    <Text style={{ color, fontSize: 11 }}>{label}</Text>
  </View>
);

/* --- Styles --- */
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 160,  // space for sticky input
  },

  /* Intro section */
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#4C43AE',
    textAlign: 'center',
    marginBottom: 32,
  },
  subtitle: {
    fontSize: 18,
    color: '#4A5568',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '400',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  tag: {
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 4,
    margin: 4,
  },

  /* Sticky input box */
  inputBox: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#4C43AE',
    backgroundColor: '#F7FAFC',
    padding: 12,
    minHeight: 60,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  textArea: {
    flex: 1,
    fontSize: 14,
    padding: 8,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  localizeButton: {
    backgroundColor: '#4C43AE',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  localizeText: {
    color: '#fff',
    fontSize: 12,
  },
  chatBubble: {
    padding: 10,
    borderRadius: 10,
    marginVertical: 6,
    maxWidth: '80%',
  },
  userBubble: {
    backgroundColor: '#4C43AE',
    alignSelf: 'flex-end',
    borderBottomLeftRadius: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 0
  },
  assistantBubble: {
    backgroundColor: '#E2E8F0',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 10,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10
  },
  chatText: {
    color: '#fff',
    fontSize: 14,
  },

});
