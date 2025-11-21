import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AppTheme } from '@/constants/app-theme';
import { Ionicons } from '@expo/vector-icons';

const questions = [
  {
    id: 1,
    question: 'What does Newton\'s Third Law state?',
    options: [
      'Objects in motion stay in motion',
      'Force equals mass times acceleration',
      'For every action, there is an equal and opposite reaction',
      'Energy cannot be created or destroyed',
    ],
    correctAnswer: 2,
  },
  {
    id: 2,
    question: 'In which direction do action-reaction forces act?',
    options: [
      'In the same direction',
      'In opposite directions',
      'At right angles',
      'In random directions',
    ],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: 'Action-reaction forces act on:',
    options: [
      'The same object',
      'Different objects',
      'Only one object',
      'No objects',
    ],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: 'How does a rocket propel itself in space?',
    options: [
      'By pushing against air',
      'By expelling gases which push back on the rocket',
      'By using magnets',
      'By solar power',
    ],
    correctAnswer: 1,
  },
  {
    id: 5,
    question: 'When you walk, what provides the forward force?',
    options: [
      'Your muscles directly',
      'The air around you',
      'The ground pushing back on your foot',
      'Gravity',
    ],
    correctAnswer: 2,
  },
  {
    id: 6,
    question: 'Are action-reaction forces equal in magnitude?',
    options: [
      'Yes, always',
      'No, never',
      'Only sometimes',
      'Only in vacuum',
    ],
    correctAnswer: 0,
  },
  {
    id: 7,
    question: 'Do action and reaction forces cancel each other out?',
    options: [
      'Yes, they cancel each other',
      'No, because they act on different objects',
      'Only if the objects are stationary',
      'Only if the objects are moving',
    ],
    correctAnswer: 1,
  },
  {
    id: 8,
    question: 'Which is an example of Newton\'s Third Law?',
    options: [
      'A ball rolling down a hill',
      'Ice melting in the sun',
      'Swimming by pushing water backward',
      'A book sitting on a table',
    ],
    correctAnswer: 2,
  },
];

export default function QuestionnaireScreen() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));

  const handleBack = () => {
    router.back();
  };

  const handleSelectAnswer = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
  };

  const handleNext = () => {
    if (selectedAnswer !== null) {
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = selectedAnswer;
      setAnswers(newAnswers);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(newAnswers[currentQuestion + 1]);
      } else {
        // Navigate to results screen
        router.push('/(tabs)/questionnaire-results');
      }
    }
  };

  const question = questions[currentQuestion];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={AppTheme.colors.black} />
        </TouchableOpacity>
        <Text style={styles.progress}>
          Question {currentQuestion + 1} of {questions.length}
        </Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.question}>{question.question}</Text>

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionCard,
                selectedAnswer === index && styles.optionCardSelected,
              ]}
              onPress={() => handleSelectAnswer(index)}
            >
              <View
                style={[
                  styles.radio,
                  selectedAnswer === index && styles.radioSelected,
                ]}
              >
                {selectedAnswer === index && <View style={styles.radioDot} />}
              </View>
              <Text
                style={[
                  styles.optionText,
                  selectedAnswer === index && styles.optionTextSelected,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Next Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.nextButton,
            selectedAnswer === null && styles.nextButtonDisabled,
          ]}
          onPress={handleNext}
          disabled={selectedAnswer === null}
        >
          <Text
            style={[
              styles.nextButtonText,
              selectedAnswer === null && styles.nextButtonTextDisabled,
            ]}
          >
            {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: AppTheme.spacing.lg,
    paddingTop: AppTheme.spacing.xxl + AppTheme.spacing.md,
    paddingBottom: AppTheme.spacing.lg,
    borderBottomWidth: AppTheme.borderWidth.thin,
    borderBottomColor: AppTheme.colors.borderLight,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  progress: {
    fontSize: AppTheme.fontSize.sm,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.black,
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.xl,
  },
  question: {
    fontSize: AppTheme.fontSize.xl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    lineHeight: 32,
    marginBottom: AppTheme.spacing.xl,
  },
  optionsContainer: {
    gap: AppTheme.spacing.md,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: AppTheme.spacing.lg,
    borderWidth: AppTheme.borderWidth.thin,
    borderColor: AppTheme.colors.borderLight,
    borderRadius: AppTheme.borderRadius.sm,
    backgroundColor: AppTheme.colors.white,
  },
  optionCardSelected: {
    borderColor: AppTheme.colors.black,
    backgroundColor: AppTheme.colors.lightGrey,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: AppTheme.borderWidth.thin,
    borderColor: AppTheme.colors.border,
    marginRight: AppTheme.spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: AppTheme.colors.black,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: AppTheme.colors.black,
  },
  optionText: {
    flex: 1,
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.black,
    lineHeight: 24,
  },
  optionTextSelected: {
    fontWeight: AppTheme.fontWeight.semibold,
  },
  buttonContainer: {
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.lg,
    borderTopWidth: AppTheme.borderWidth.thin,
    borderTopColor: AppTheme.colors.borderLight,
  },
  nextButton: {
    height: 56,
    backgroundColor: AppTheme.colors.black,
    borderRadius: AppTheme.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButtonDisabled: {
    backgroundColor: AppTheme.colors.grey,
  },
  nextButtonText: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.white,
  },
  nextButtonTextDisabled: {
    color: AppTheme.colors.darkGrey,
  },
});

