import Header from '@/components/ui/header';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { JSX, useCallback, useEffect, useRef } from 'react';
import { Dimensions, ImageSourcePropType, StyleSheet, Text, View, } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;

type Props = { onComplete: () => void };

export default function AssistTab1({ onComplete }: Props): JSX.Element {
  const bannerRef = useRef<Animatable.View & View>(null);
  const subRef = useRef<Animatable.View & View>(null);
  const imageRef = useRef<Animatable.Image & any>(null);
  const bottomRef = useRef<Animatable.View & View>(null);

  // Entrance animation when screen is focused
  useFocusEffect(
    useCallback(() => {
      bannerRef.current?.animate('slideInRight', 3000);
      subRef.current?.animate('slideInRight', 3000, 300);
      imageRef.current?.animate('slideInRight', 3000, 600);
      bottomRef.current?.animate('slideInRight', 3000, 900);
    }, [])
  );

  // Exit animation after delay, then call onComplete()
  useEffect(() => {
    const timer = setTimeout(() => {
      bannerRef.current?.animate('slideOutLeft', 800);
      subRef.current?.animate('slideOutLeft', 800, 200);
      imageRef.current?.animate('slideOutLeft', 800, 400);
      bottomRef.current?.animate('slideOutLeft', 800, 600);

      // Navigate after animation completes
      setTimeout(() => {
        onComplete();
      }, 1500); // Enough time for exit animation
    }, 5000); // Delay before exit begins

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header />
      <LinearGradient
        colors={['#3626EF', '#7353F3', '#B268A9', '#F0698B']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.9 }}
        style={styles.bannerContainer}
      >
        <Animatable.View ref={bannerRef} style={styles.bannerOverlay}>
          <Text style={styles.bannerText}>"Welcome To Your</Text>
          <Text style={styles.bannerText}>Ai Assistant"</Text>
        </Animatable.View>

        <Animatable.View ref={subRef} style={styles.subBannerOverlay}>
          <Text style={styles.bannerSubText}>
            "Let's make tech make sense"
          </Text>
        </Animatable.View>

        <Animatable.Image
          ref={imageRef}
          source={require('@/assets/images/Assist Landing.png') as ImageSourcePropType}
          style={styles.subBannerImage}
          resizeMode="cover"
        />

        <Animatable.View ref={bottomRef} style={styles.bottomBannerOverlay}>
          <Text style={styles.bottomBannerText}>
            Bans.ai’s built-in Assistant is your personal
          </Text>
          <Text style={styles.bottomBannerText}>
            learning guide — here to explain, simplify,
          </Text>
          <Text style={styles.bottomBannerText}>
            and localize anything confusing you read
          </Text>
          <Text style={styles.bottomBannerText}>or highlight online.</Text>
        </Animatable.View>
      </LinearGradient>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  bannerContainer: {
  height: Dimensions.get('window').height, // ensures full height
  alignItems: 'center',
  justifyContent: 'flex-start',
  position: 'relative',
},
  bannerOverlay: {
    position: 'absolute',
    top: screenHeight * 0.10,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  subBannerOverlay: {
    position: 'absolute',
    top: screenHeight * 0.2,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerSubText: {
    fontSize: 25,
    fontWeight: '100',
    color: 'white',
    textAlign: 'center',
  },
  subBannerImage: {
    position: 'absolute',
    height: screenHeight * 0.4,
    width: screenHeight * 0.28,
    top: screenHeight * 0.23,
    borderRadius: 12,
    marginBottom: 8,
    alignSelf: 'center',
  },
  bottomBannerOverlay: {
    position: 'absolute',
    top: screenHeight * 0.65,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBannerText: {
    fontSize: 19,
    fontWeight: '100',
    color: 'white',
    textAlign: 'center',
  },
});
