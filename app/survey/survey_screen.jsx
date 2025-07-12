import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
  TextInput,
  Platform,
  StatusBar,
  KeyboardAvoidingView, Keyboard, TouchableWithoutFeedback
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Register from '@/app/auth/register';
import Feather from '@expo/vector-icons/Feather';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import LoadingRoadmap from '@/components/ui/loading_roadmap';

const questions = [
  {
    question: 'What best describes your current status?',
    options: [
      'Student (in school)',
      'Out-of-school youth',
      'Working but interested in digital skills',
      'Prefer not to say',
    ],
  },
  {
    question: 'How confident are you with digital tools?',
    options: ['Not at all', 'Somewhat', 'Very confident'],
    input: false,
  },
  {
    question: 'Do you have access to a digital device?',
    options: ['Yes', 'No', 'Sometimes'],
    input: false,
  },
  {
    question: 'What is your preferred language for learning?',
    options: ['🇵🇭 Tagalog', '🇺🇸 English', '🇵🇭 Cebuano'],
    input: false,
  },
  {
    question: 'Do you have a personal device?',
    options: ['Yes, I do', 'No, I do'],
    input: false,
  },
  {
    question: 'How would you describe your internet connection?',
    options: ['Always have access', 'Occasional access', 'Rarely have access', 'No internet access at all'],
    input: false,
  },
  {
    question: 'How confident are you in using a smartphone for learning?',
    options: ['Not confident', 'A little confident', 'Somewhat confident', 'Very confident'],
    input: false,
  },
  {
    question: 'How would you describe your coding skills',
    options: ['Beginner', 'Intermediate', 'Expert'],
    input: false,
  },
  {
    question: 'What digital skills are you most interested in?',
    options: ['Safe internet use', 'Searching and researching online', 'Editing photos/videos', 'Coding', 'Making websites or apps', 'Others'],
    input: true,
  },
  {
    question: 'Why are you interested in using BansAI?',
    options: ['I want to learn how to code', 'I want to improve my digital skills', 'I want to do better in school', 'I want to get a job someday', 'I’m just curious / trying it out', 'Others'],
    input: true,
  },
  {
    question: 'What kind of activities do you enjoy most when learning?',
    options: ['Watching videos', 'Playing games or quizzes', 'Solving challenges or puzzles', 'Reading step-by-step lessons', ' Working with a team', 'Others'],
    input: true,
  },
  {
    question: 'What region or province are you from?',
    location: true,
  },
];

export default function SurveyScreen({ onComplete }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [otherText, setOtherText] = useState('');
  const [region, setRegion] = useState('');
  const [province, setProvince] = useState('');
  const { width } = useWindowDimensions();
  const [usedLocation, setUsedLocation] = useState(false);

  const router = useRouter();

  const handleSelect = (option) => {
    setSelectedOption(option);
    const newAnswers = [...answers];
    newAnswers[step] = option;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (step < questions.length - 1) {
        setStep(step + 1);
        setSelectedOption('');
        setOtherText('');
    } else {
        if (onComplete) onComplete(answers);
    }
  };


  const handleBack = () => {
    if (step > 0) {
        setStep(step - 1);
        setSelectedOption(answers[step - 1] || '');
        setOtherText('');
    }
  };


  const handleSubmit = () => {
    setSubmitted(true);
  }

  const isContinueDisabled = () => {
    if (currentQuestion.location) return false;

    // "Others" requires extra input
    if (currentQuestion.input && selectedOption === 'Others') {
        return otherText.trim() === '';
    }

    // For all regular questions
    return selectedOption === '';
    };


    const isSubmitDisabled = () => {
        if (usedLocation) return false;
        if ((region === '' || province === '') && otherText.trim() === '') return true;
        return false;
    };

  const currentQuestion = questions[step];

  const handleRedirect = () => {
    router.replace('/home')
  }

  return (
    <>
      {!submitted ? (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <SafeAreaView style={styles.safe}>
              {step > 0 && (
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                  <Feather name="arrow-left" size={24} color="#1E1347" />
                </TouchableOpacity>
              )}

              <View style={[styles.progressBarContainer, { width: width * 0.9 }]}>
                {questions.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.progressBarSegment,
                      index <= step ? styles.activeSegment : styles.inactiveSegment,
                    ]}
                  />
                ))}
              </View>

              <View style={styles.content}>
                <Text style={styles.question}>{currentQuestion.question}</Text>
                <Text style={styles.subtext}>Tap to select</Text>

                {!currentQuestion.location ? (
                  <>
                    {currentQuestion.options.map((option, idx) => (
                      <TouchableOpacity
                        key={idx}
                        style={[
                          styles.optionCard,
                          selectedOption === option && { backgroundColor: '#476EB7' },
                        ]}
                        onPress={() => handleSelect(option)}
                      >
                        <Text
                          style={[
                            styles.optionText,
                            selectedOption === option && {
                              color: 'white',
                              fontWeight: 'bold',
                            },
                          ]}
                        >
                          {option}
                        </Text>
                      </TouchableOpacity>
                    ))}

                    {currentQuestion.input && selectedOption === 'Others' && (
                      <TextInput
                        style={styles.textInput}
                        placeholder="Others:"
                        value={otherText}
                        onChangeText={setOtherText}
                      />
                    )}

                    <TouchableOpacity
                      style={[
                        styles.proceedButton,
                        isContinueDisabled() && { opacity: 0.5 },
                      ]}
                      onPress={handleNext}
                      disabled={isContinueDisabled()}
                    >
                      <Text style={styles.proceedText}>Continue</Text>
                    </TouchableOpacity>
                  </>
                ) : (
                  <>
                    <View style={styles.pickerGroup}>
                      <Text style={styles.label}>Region:</Text>
                      <View style={styles.pickerWrapper}>
                        <Picker
                          selectedValue={region}
                          onValueChange={(value) => setRegion(value)}
                        >
                          <Picker.Item label="Select region" value="" />
                          <Picker.Item label="NIR" value="NIR" />
                          <Picker.Item label="NCR" value="NCR" />
                          <Picker.Item label="Others" value="Others" />
                        </Picker>
                      </View>

                      <Text style={styles.label}>Province:</Text>
                      <View style={styles.pickerWrapper}>
                        <Picker
                          selectedValue={province}
                          onValueChange={(value) => setProvince(value)}
                        >
                          <Picker.Item label="Select province" value="" />
                          <Picker.Item label="Negros Oriental" value="Negros Oriental" />
                          <Picker.Item label="Negros Occidental" value="Negros Occidental" />
                          <Picker.Item label="Others" value="Others" />
                        </Picker>
                      </View>
                    </View>

                    {(region === 'Others' || province === 'Others') && (
                      <TextInput
                        style={styles.textInput}
                        placeholder="Others:"
                        value={otherText}
                        onChangeText={setOtherText}
                      />
                    )}

                    <View style={styles.orDividerContainer}>
                      <View style={styles.divider} />
                      <Text style={styles.orText}>Or</Text>
                      <View style={styles.divider} />
                    </View>

                    <TouchableOpacity
                      style={[
                        styles.curLocationButton,
                        usedLocation && { backgroundColor: '#476EB7' },
                      ]}
                      onPress={() => {
                        setUsedLocation(true);
                      }}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          usedLocation && { color: 'white', fontWeight: 'bold' },
                        ]}
                      >
                        Use current location
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.proceedButton,
                        isSubmitDisabled() && { opacity: 0.5 },
                      ]}
                      onPress={handleSubmit}
                      disabled={isSubmitDisabled()}
                    >
                      <Text style={styles.proceedText}>Submit</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </SafeAreaView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      ) : (
        <LoadingRoadmap 
          onGetStarted={handleRedirect}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginBottom: 45,
  },
  progressBarSegment: {
    flex: 1,
    height: 4,
    width: 20,
    marginHorizontal: 4,
    borderRadius: 4,
  },
  activeSegment: {
    backgroundColor: '#1E1347',
  },
  inactiveSegment: {
    backgroundColor: '#D0D4EA',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  question: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    color: '#2a2a2a',
    marginBottom: 25,
  },
  subtext: {
    fontSize: 14,
    color: '#888',
    marginBottom: 25,
  },
  optionCard: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginVertical: 8,
    width: '100%',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderWidth: 1,
    borderColor: '#eee',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  proceedButton: {
    backgroundColor: '#282458',
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 24,
    marginTop: 32,
    width: '100%',
    alignItems: 'center',
  },
  proceedText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  backButton: {
    position: 'absolute',
    top: 90,
    left: 16,
    zIndex: 10,
  },
  textInput: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    width: '100%',
    marginTop: 12,
  },
  pickerGroup: {
    width: '100%',
    marginBottom: 32,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    marginBottom: 16,
    overflow: 'hidden',
  },
  label: {
    fontSize: 14,
    color: '#444',
    marginBottom: 4,
  },
  orDividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#ccc',
  },
  orText: {
    marginHorizontal: 8,
    color: '#888',
    fontSize: 14,
  },
  curLocationButton:{
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginVertical: 8,
    width: '100%',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderWidth: 1,
    borderColor: '#eee',
  }
});
