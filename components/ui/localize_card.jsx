import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome } from '@expo/vector-icons';

const LocalizeCard = ({ original, response, onShare, onRetry, onFavorite }) => {
  return (
    <View style={styles.card}>
      {/* Original Input */}
      <View style={styles.section}>
        <Text style={styles.label}>Original:</Text>
        <Text style={styles.originalText}>{original}</Text>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      <Image style={styles.bot} source={require('@/assets/images/BansAI Logo.png')}/>
      {/* AI Response */}
      <View style={styles.section}>
        <Text style={styles.responseText}>{response}</Text>
      </View>

      {/* Bottom Right Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.button} onPress={onShare}>
          <Ionicons name="share-social-outline" size={20} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={onRetry}>
          <MaterialIcons name="refresh" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={onFavorite}>
          <FontAwesome name="star-o" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LocalizeCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
    position: 'relative',
  },
  bot:{
    height: 40,
    width: 70,
    resizeMode: 'contain',
  },
  section: {
    marginBottom: 5,
  },
  label: {
    fontWeight: 'bold',
    color: '#1E1B4B',
    marginBottom: 4,
    fontSize: 14,
  },
  originalText: {
    fontSize: 14,
    color: '#374151',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 8,
  },
  responseText: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 34
  },
  actions: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    flexDirection: 'row',
    gap: 14,
  },
  button:{
    backgroundColor: '#4C43AE',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  }
});
