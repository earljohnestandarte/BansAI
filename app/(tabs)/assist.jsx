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
import Markdown from 'react-native-markdown-display';
import { sendMessageToGPT } from '@/app/api/gpt'

export default function AssistScreen() {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([]);


    const handleLocalize = async () => {
    if (!input.trim()) return;

    const systemMessage = {
      role: 'system',
      content: `
    You are BansAI, an AI that helps Filipino youth understand digital and coding concepts using culturally familiar examples.

    Your task is to return only a short localized analogy (no need to translate, just use english) using examples from Cebu City — or relatable everyday Cebuano life — in 1–2 sentences.

    Do NOT redefine or translate the original content. Just output a culturally relevant real-life example. Return ONLY this in JSON:
    { "local_example": "..." }
      `.trim(),
    };

      const userMessage = {
        role: 'user',
        content: input,
      };

      // Optimistic UI placeholder
      const newCard = {
        id: Date.now(),
        type: 'localize',
        original: input,
        response: '⏳ Naghahanap ng lokal na halimbawa...',
      };

      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setMessages(prev => [...prev, newCard]);
      setInput('');

      try {
        const gptResponse = await sendMessageToGPT([systemMessage, userMessage]);

        const rawReply = gptResponse || '';
        const match = rawReply.match(/\{[\s\S]*?\}/); // extract JSON from response

        let localized = 'Error getting local examples :(';
        if (match) {
          const parsed = JSON.parse(match[0]);
          localized = parsed.local_example || localized;
        }

        setMessages(prev =>
          prev.map(card =>
            card.id === newCard.id
              ? { ...card, response: localized }
              : card
          )
        );
      } catch (err) {
        setMessages(prev =>
          prev.map(card =>
            card.id === newCard.id
              ? { ...card, response: 'Error getting response from AI.' }
              : card
          )
        );
      }
    };


  const handleSend = async () => {
    if (!input.trim()) return;

    const timestamp = Date.now();

    const userMsg = {
      id: timestamp,
      type: 'chat',
      role: 'user',
      text: input,
    };

    // Add user message to history
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setMessages((prev) => [...prev, userMsg]);

    const chatHistory = [
      { role: 'system', content: "You are BansAI, a helpful educational assistant for Filipino youth (no need to translate), using relatable examples to explain digital and coding concepts." },
      ...messages
        .filter(msg => msg.type === 'chat')
        .map(msg => ({ role: msg.role, content: msg.text })),
      { role: 'user', content: input },
    ];

    setInput('');

    try {
      const gptResponse = await sendMessageToGPT(chatHistory);

      const assistantText = gptResponse || 'No Response from AI.';

      const assistantMsg = {
        id: timestamp + 1,
        type: 'chat',
        role: 'assistant',
        text: assistantText,
      };

      setMessages((prev) => [...prev, assistantMsg]);

    } catch (err) {
      console.error("GPT Error:", err);

      const errorMsg = {
        id: timestamp + 1,
        type: 'chat',
        role: 'assistant',
        text: 'Error getting response from AI :(',
      };

      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  const markdownStyles = {
    body: {
      fontSize: 14,
    },
    bullet_list: {
      paddingLeft: 10,
    },
    list_item: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
    },
    strong: {
      fontWeight: 'bold',
    },
    em: {
      fontStyle: 'italic',
    },
  };

  const userMarkdownStyle = {
    text: {
      color: '#fff',
    },
    strong: {
      color: '#fff',
    },
    em: {
      color: '#fff',
    },
    paragraph: {
      color: '#fff',
    },
    code_inline: {
      color: '#fff',
    },
    // Add more tags if needed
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
                  <TouchableOpacity onPress={() => setInput("💭 Importance of Digital Literacy")}> 
                    <Tag label="💭 Importance of Digital Literacy" color="#5A67D8" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setInput("❓ What is HTTP Request")}>
                    <Tag label="❓ What is HTTP Request" color="#F56565" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setInput("💡 Importance of Coding")}>
                    <Tag label="💡 Importance of Coding" color="#ED64A6" />
                  </TouchableOpacity>
                  <TouchableOpacity>
                    <Tag onPress={() => setInput("📚 Tips for fast learning")} label="📚 Tips for fast learning" color="#ECC94B" />
                  </TouchableOpacity>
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
                      <Markdown style={msg.role === 'user' ? userMarkdownStyle : markdownStyles}>
                        {msg.text}
                      </Markdown>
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
