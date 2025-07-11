import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';

const ModuleCard = ({ moduleTitle, description, level, readDuration, fileSize = "5.5 MB", onPreview, onDownload, field }) => {
  return (
    <View style={styles.container}>
      <View style={styles.contentSection}>
        <Text style={styles.title}>{moduleTitle}</Text>
        <Text style={styles.description}>{description}</Text>
        <Text style={styles.meta}>
          Level: {level} | <Text style={styles.bold}>{readDuration}</Text>
        </Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.previewBtn} onPress={onPreview}>
            <Text style={styles.previewText}>Preview</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.downloadBtn} onPress={onDownload}>
            <Text style={styles.downloadText}>Download</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.fileSection}>
        <View style={styles.pdfContainer}>
          <Image
            source={require('../../assets/images/pdf_icon.png')} 
            style={styles.pdfIcon}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.fileSize}>{fileSize}</Text>
      </View>
    </View>
  );
};

export default ModuleCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 0.5,
    borderColor: '#ddd',
    marginVertical: 8,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5, // for Android shadow
  },
  contentSection: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
  },
  description: {
    color: '#666',
    fontSize: 10,
    marginBottom: 6,
  },
  meta: {
    fontSize: 10,
    color: '#888',
    marginBottom: 12,
  },
  bold: {
    fontWeight: 'bold',
    color: '#444',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  previewBtn: {
    backgroundColor: '#E0E0E0',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 2, height: 2 },
    borderWidth: 1,
    borderColor: '#4C43AE'
  },
  previewText: {
    color: '#4C43AE',
    fontWeight: '500',
    fontSize: 14,
  },
  downloadBtn: {
    backgroundColor: '#1E1B4B',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 2, height: 2 },
    borderWidth: 1,
    borderColor: '#eee'
  },
  downloadText: {
    color: '#fff',
    fontWeight: '500',
    fontSize: 14,
  },
  fileSection: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pdfContainer: {
    borderWidth: 2,
    borderColor: 'orange',
    borderRadius: 10,
    padding: 8,
    marginBottom: 4,
  },
  pdfIcon: {
    width: 40,
    height: 50,
  },
  fileSize: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#888',
  },
});
