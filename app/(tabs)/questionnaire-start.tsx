import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AppTheme } from '@/constants/app-theme';
import { Ionicons } from '@expo/vector-icons';

export default function QuestionnaireStartScreen() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleStart = () => {
    router.push('/(tabs)/questionnaire');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={AppTheme.colors.black} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Class Questionnaire</Text>
        <Text style={styles.subtitle}>
          Answer these to reinforce your learning.
        </Text>
        
        <View style={styles.infoBox}>
          <View style={styles.infoItem}>
            <Ionicons name="help-circle-outline" size={24} color={AppTheme.colors.black} />
            <Text style={styles.infoText}>8 questions</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={24} color={AppTheme.colors.black} />
            <Text style={styles.infoText}>~10 minutes</Text>
          </View>
        </View>
      </View>

      {/* Start Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.startButton} onPress={handleStart}>
          <Text style={styles.startButtonText}>Start</Text>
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
    paddingHorizontal: AppTheme.spacing.lg,
    paddingTop: AppTheme.spacing.xxl + AppTheme.spacing.md,
    paddingBottom: AppTheme.spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: AppTheme.spacing.xl,
  },
  title: {
    fontSize: AppTheme.fontSize.huge,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    textAlign: 'center',
    marginBottom: AppTheme.spacing.sm,
  },
  subtitle: {
    fontSize: AppTheme.fontSize.lg,
    color: AppTheme.colors.darkGrey,
    textAlign: 'center',
    marginBottom: AppTheme.spacing.xl,
  },
  infoBox: {
    gap: AppTheme.spacing.md,
    marginTop: AppTheme.spacing.lg,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: AppTheme.spacing.sm,
  },
  infoText: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.black,
  },
  buttonContainer: {
    paddingHorizontal: AppTheme.spacing.lg,
    paddingBottom: AppTheme.spacing.xxl,
  },
  startButton: {
    height: 56,
    backgroundColor: AppTheme.colors.black,
    borderRadius: AppTheme.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  startButtonText: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.white,
  },
});

