// AssistTab1.tsx
import Header from '@/components/ui/header';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { JSX, useCallback, useEffect, useRef } from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;

type Props = { onComplete: () => void };

export default function AssistTab1({ onComplete }: Props): JSX.Element {
  const bannerRef = useRef<Animatable.View & View>(null);
  const subRef = useRef<Animatable.View & View>(null);
  const imageRef = useRef<Animatable.Image & any>(null);
  const bottomRef = useRef<Animatable.View & View>(null);

  useFocusEffect(
    useCallback(() => {
      bannerRef.current?.animate('fadeIn', 0);
      subRef.current?.animate('fadeIn', 1000, 0);
      imageRef.current?.animate('fadeIn', 1000, 0);
      bottomRef.current?.animate('fadeIn', 1000, 0);
    }, [])
  );

  const triggerExitAnimation = () => {
    bannerRef.current?.animate('fadeOut', 800);
    subRef.current?.animate('fadeOut', 800);
    imageRef.current?.animate('fadeOut', 800);
    bottomRef.current?.animate('fadeOut', 800);

    setTimeout(() => {
      onComplete();
    }, 1000);
  };

  useEffect(() => {
    const timer = setTimeout(triggerExitAnimation, 5000);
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
          <Text style={styles.bannerText}>Privacy First: </Text>
          <Text style={styles.bannerText}>You're in Control </Text>

        </Animatable.View>

        <Animatable.View ref={subRef} style={styles.subBannerOverlay}>
          {[
            'No Keylogging',
            'No Personal File Are Scanned',
            'No Voice or Screen Monitoring',
            'You can Turn Off Assitant Triggers Anytime',
          ].map((item, index) => (
            <View key={index} style={styles.rowContainer}>
              <Image
                source={require('@/assets/images/icons8-checkmark-128.png')}
                style={styles.checkMark}
                resizeMode="contain"
              />
              <Text style={styles.bannerSubText}>{item}</Text>
            </View>
          ))}

          
        </Animatable.View>

        <Animatable.View ref={bottomRef} style={styles.bottomBannerOverlay}>
          <View style={styles.bottomTextRow}>
            <Text style={styles.bottomBannerText}>Powered by</Text>
            <Image
              source={require('@/assets/images/BansAI Logo.png')}
              style={styles.brainIcon}
              resizeMode="contain"
            />
            <Text style={styles.bottomBannerText}>Intelligence</Text>
          </View>
          //<MyButton onPress={onComplete} />
        </Animatable.View>
      </LinearGradient>
    </SafeAreaView>
  );
}

// ✅ Button moved outside and made reusable
function MyButton({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={onPress}>
      <Text style={styles.buttonText}>Continue</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    height: Dimensions.get('window').height,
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
    top: screenHeight * 0.25,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerSubText: {
    fontSize: 20,
    fontWeight: '100',
    color: 'white',
    textAlign: 'left',
    width: '50%',
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginVertical: 8,
  },
  checkMark: {
    width: 40,
    aspectRatio: 1,
    marginRight: 8,
  },
  bottomBannerOverlay: {
    position: 'absolute',
    top: screenHeight * 0.6,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBannerText: {
    fontSize: 16,
    fontWeight: '100',
    color: 'white',
    textAlign: 'center',
  },
  bottomTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brainIcon: {
    width: 70,
    aspectRatio: 1,
    marginHorizontal: 4,
  },
  button: {
  backgroundColor: 'white',
  height: 50,
  width: screenHeight * 0.26,
  paddingVertical: 5,
  paddingHorizontal: 20,
  borderRadius: 30,
  marginTop: 1,
  justifyContent: 'center',     // ⬅️ vertical centering
  alignItems: 'center',         // ⬅️ horizontal centering
},

buttonText: {
  color: '#3626EF',
  fontWeight: 'bold',
  textAlign: 'center',          // ⬅️ optional: keeps text centered inside Text
},

});
