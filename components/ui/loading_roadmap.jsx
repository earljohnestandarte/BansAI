import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const loadingTexts = [
  'Generating your personalized roadmap...',
  'Analyzing your learning style...',
  'Curating resources just for you...',
  'Almost done building your roadmap...',
];

const LoadingRoadmap = ({ onGetStarted }) => {
  const [textIndex, setTextIndex] = useState(0);
  const [showFinal, setShowFinal] = useState(false);
  const fadeAnim = useState(new Animated.Value(1))[0];


  useEffect(() => {
    const cycleInterval = setInterval(() => {
      // Only animate if not showing final message
      if (!showFinal) {
        Animated.sequence([
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start();

        setTextIndex((prevIndex) => (prevIndex + 1) % loadingTexts.length);
      }
    }, 2000);

    // After 5 seconds, show the final message and stop interval
    const finalTimeout = setTimeout(() => {
      clearInterval(cycleInterval);
      setShowFinal(true);
    }, 5000);

    return () => {
      clearInterval(cycleInterval);
      clearTimeout(finalTimeout);
    };
  }, []);

  return (
    <LinearGradient
      colors={['#F0698B', '#3626EF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.content}>
        <Image
          source={require('@/assets/images/BansAI Logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {!showFinal ? (
          <Animated.Text style={[styles.loadingText, { opacity: fadeAnim }]}>
            {loadingTexts[textIndex]}
          </Animated.Text>
        ) : (
          <Text style={styles.finalText}>🎉 Personalized Roadmap Ready!</Text>
        )}
      </View>

      {showFinal && (
        <TouchableOpacity style={styles.getStartedBtnFixed} onPress={onGetStarted}>
          <Text style={styles.getStartedText}>Get Started</Text>
        </TouchableOpacity>
      )}
    </LinearGradient>
  );

};

export default LoadingRoadmap;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingBottom: 60, // add padding so it doesn't overlap with button
  },
  logo: {
    width: 210,
    height: 60,
    marginBottom: 40,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '300',
    color: '#F4DEDE',
    textAlign: 'center',
  },
  finalText: {
    fontSize: 20,
    fontWeight: 'medium',
    color: '#fff',
    textAlign: 'center',
    marginTop: 20,
  },
  getStartedBtnFixed: {
    position: 'absolute',
    bottom: 90,
    alignSelf: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  getStartedText: {
    color: '#3626EF',
    fontSize: 16,
    fontWeight: '600',
  },
});

