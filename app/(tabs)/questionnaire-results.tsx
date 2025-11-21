import React from 'react';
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

export default function QuestionnaireResultsScreen() {
  const router = useRouter();

  // Mock results data - in real app this would come from the quiz state
  const score = 6;
  const totalQuestions = 8;
  const percentage = Math.round((score / totalQuestions) * 100);

  const handleRetry = () => {
    router.replace('/(tabs)/questionnaire');
  };

  const handleReturnToSession = () => {
    router.push('/(tabs)/session-overview');
  };

  return (
    <View style={styles.container}>
      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Icon */}
        <View style={styles.iconContainer}>
          <Ionicons
            name={percentage >= 70 ? 'checkmark-circle' : 'close-circle'}
            size={80}
            color={percentage >= 70 ? AppTheme.colors.black : AppTheme.colors.darkGrey}
          />
        </View>

        {/* Title */}
        <Text style={styles.title}>Your Results</Text>

        {/* Score */}
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreText}>
            {score} / {totalQuestions}
          </Text>
          <Text style={styles.percentageText}>{percentage}%</Text>
        </View>

        {/* Summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryItem}>
            <View style={styles.summaryBullet} />
            <Text style={styles.summaryText}>
              <Text style={styles.summaryBold}>{score}</Text> correct answers
            </Text>
          </View>
          
          <View style={styles.summaryItem}>
            <View style={styles.summaryBullet} />
            <Text style={styles.summaryText}>
              <Text style={styles.summaryBold}>{totalQuestions - score}</Text> incorrect answers
            </Text>
          </View>

          {percentage < 70 && (
            <View style={styles.summaryItem}>
              <View style={styles.summaryBullet} />
              <Text style={styles.summaryText}>
                Review Newton's Third Law concepts
              </Text>
            </View>
          )}

          {percentage >= 70 && (
            <View style={styles.summaryItem}>
              <View style={styles.summaryBullet} />
              <Text style={styles.summaryText}>
                Great understanding of the topic!
              </Text>
            </View>
          )}
        </View>

        {/* Areas to Review */}
        {percentage < 70 && (
          <View style={styles.reviewSection}>
            <Text style={styles.reviewTitle}>Areas to Review</Text>
            <Text style={styles.reviewText}>
              • Action-reaction force pairs
            </Text>
            <Text style={styles.reviewText}>
              • Applications of Newton's Third Law
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={handleRetry}
        >
          <Text style={styles.secondaryButtonText}>Retry</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleReturnToSession}
        >
          <Text style={styles.primaryButtonText}>Return to Session</Text>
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
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: AppTheme.spacing.xl,
    paddingTop: AppTheme.spacing.xxl * 2,
    paddingBottom: AppTheme.spacing.lg,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: AppTheme.spacing.lg,
  },
  title: {
    fontSize: AppTheme.fontSize.huge,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    textAlign: 'center',
    marginBottom: AppTheme.spacing.xl,
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: AppTheme.spacing.xl,
  },
  scoreText: {
    fontSize: AppTheme.fontSize.massive,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    marginBottom: AppTheme.spacing.xs,
  },
  percentageText: {
    fontSize: AppTheme.fontSize.xl,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.darkGrey,
  },
  summaryContainer: {
    gap: AppTheme.spacing.md,
    marginBottom: AppTheme.spacing.xl,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  summaryBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: AppTheme.colors.black,
    marginTop: 9,
    marginRight: AppTheme.spacing.md,
  },
  summaryText: {
    flex: 1,
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.black,
    lineHeight: 24,
  },
  summaryBold: {
    fontWeight: AppTheme.fontWeight.bold,
  },
  reviewSection: {
    paddingTop: AppTheme.spacing.lg,
    borderTopWidth: AppTheme.borderWidth.thin,
    borderTopColor: AppTheme.colors.borderLight,
  },
  reviewTitle: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    marginBottom: AppTheme.spacing.sm,
  },
  reviewText: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.black,
    lineHeight: 26,
    marginBottom: AppTheme.spacing.xs,
  },
  buttonsContainer: {
    gap: AppTheme.spacing.md,
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.lg,
    borderTopWidth: AppTheme.borderWidth.thin,
    borderTopColor: AppTheme.colors.borderLight,
  },
  primaryButton: {
    height: 56,
    backgroundColor: AppTheme.colors.black,
    borderRadius: AppTheme.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.white,
  },
  secondaryButton: {
    height: 56,
    backgroundColor: AppTheme.colors.white,
    borderWidth: AppTheme.borderWidth.thin,
    borderColor: AppTheme.colors.border,
    borderRadius: AppTheme.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.black,
  },
});

