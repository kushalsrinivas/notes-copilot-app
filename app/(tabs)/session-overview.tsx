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

export default function SessionOverviewScreen() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={AppTheme.colors.black} />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="share-outline" size={22} color={AppTheme.colors.black} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="ellipsis-horizontal" size={22} color={AppTheme.colors.black} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Physics – Chapter 12</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Notes Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Notes</Text>
          <Text style={styles.cardPreview} numberOfLines={3}>
            Newton's Third Law states that for every action, there is an equal and opposite reaction. This fundamental principle explains how forces work in pairs...
          </Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/notes-full')}>
            <Text style={styles.cardLink}>View full notes →</Text>
          </TouchableOpacity>
        </View>

        {/* Key Points Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Key Points</Text>
          <View style={styles.bulletList}>
            <Text style={styles.bulletItem}>• Forces always occur in pairs</Text>
            <Text style={styles.bulletItem}>• Action and reaction are equal in magnitude</Text>
            <Text style={styles.bulletItem}>• Forces act on different objects</Text>
            <Text style={styles.bulletItem}>• Applications in rocket propulsion</Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/(tabs)/key-points-full')}>
            <Text style={styles.cardLink}>View key points →</Text>
          </TouchableOpacity>
        </View>

        {/* Summary Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Summary</Text>
          <Text style={styles.cardPreview} numberOfLines={3}>
            This lecture covered Newton's Third Law of Motion and its practical applications. We explored how action-reaction pairs work...
          </Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/summary-full')}>
            <Text style={styles.cardLink}>Read summary →</Text>
          </TouchableOpacity>
        </View>

        {/* Transcript Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Transcript</Text>
          <Text style={styles.transcriptSnippet}>
            [00:00] Good morning class, today we'll be discussing...
          </Text>
          <Text style={styles.transcriptSnippet}>
            [00:13] The teacher explains Newton's third law...
          </Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/transcript-full')}>
            <Text style={styles.cardLink}>Open transcript →</Text>
          </TouchableOpacity>
        </View>

        {/* Questionnaire Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Questionnaire</Text>
          <Text style={styles.cardDescription}>
            Auto-generated questions from this class.
          </Text>
          <TouchableOpacity
            style={styles.questionnaireButton}
            onPress={() => router.push('/(tabs)/questionnaire-start')}
          >
            <Text style={styles.questionnaireButtonText}>Start Questionnaire</Text>
          </TouchableOpacity>
        </View>

        {/* Audio File Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Audio Recording</Text>
          <View style={styles.audioPlayer}>
            <TouchableOpacity>
              <Ionicons name="play-circle" size={40} color={AppTheme.colors.black} />
            </TouchableOpacity>
            <View style={styles.audioInfo}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '0%' }]} />
              </View>
              <Text style={styles.duration}>00:00 / 15:32</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.colors.lightGrey,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: AppTheme.spacing.lg,
    paddingTop: AppTheme.spacing.xxl + AppTheme.spacing.md,
    paddingBottom: AppTheme.spacing.md,
    backgroundColor: AppTheme.colors.white,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: AppTheme.spacing.sm,
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.lg,
    backgroundColor: AppTheme.colors.white,
  },
  title: {
    fontSize: AppTheme.fontSize.xxl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: AppTheme.spacing.lg,
    gap: AppTheme.spacing.md,
  },
  card: {
    backgroundColor: AppTheme.colors.white,
    borderRadius: AppTheme.borderRadius.sm,
    borderWidth: AppTheme.borderWidth.thin,
    borderColor: AppTheme.colors.borderLight,
    padding: AppTheme.spacing.lg,
  },
  cardTitle: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    marginBottom: AppTheme.spacing.sm,
  },
  cardPreview: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.black,
    lineHeight: 24,
    marginBottom: AppTheme.spacing.md,
  },
  cardDescription: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.darkGrey,
    marginBottom: AppTheme.spacing.md,
  },
  cardLink: {
    fontSize: AppTheme.fontSize.base,
    fontWeight: AppTheme.fontWeight.medium,
    color: AppTheme.colors.black,
  },
  bulletList: {
    gap: AppTheme.spacing.xs,
    marginBottom: AppTheme.spacing.md,
  },
  bulletItem: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.black,
    lineHeight: 24,
  },
  transcriptSnippet: {
    fontSize: AppTheme.fontSize.sm,
    color: AppTheme.colors.darkGrey,
    fontFamily: 'monospace',
    marginBottom: AppTheme.spacing.xs,
  },
  questionnaireButton: {
    height: 44,
    backgroundColor: AppTheme.colors.black,
    borderRadius: AppTheme.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionnaireButtonText: {
    fontSize: AppTheme.fontSize.base,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.white,
  },
  audioPlayer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: AppTheme.spacing.md,
  },
  audioInfo: {
    flex: 1,
  },
  progressBar: {
    height: 4,
    backgroundColor: AppTheme.colors.grey,
    borderRadius: 2,
    marginBottom: AppTheme.spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: AppTheme.colors.black,
    borderRadius: 2,
  },
  duration: {
    fontSize: AppTheme.fontSize.xs,
    color: AppTheme.colors.darkGrey,
  },
});

