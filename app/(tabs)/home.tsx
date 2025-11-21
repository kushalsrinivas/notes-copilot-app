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

export default function HomeScreen() {
  const router = useRouter();

  const handleStartRecording = () => {
    router.push('/recording');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>notely</Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <View style={styles.heroSection}>
          <Ionicons name="mic-circle-outline" size={80} color={AppTheme.colors.black} />
          <Text style={styles.heroTitle}>Ready to Record</Text>
          <Text style={styles.heroSubtitle}>
            Start recording your class to get instant notes, summaries, and more.
          </Text>
        </View>

        {/* Large Record Button */}
        <TouchableOpacity
          style={styles.recordButton}
          onPress={handleStartRecording}
        >
          <View style={styles.recordButtonContent}>
            <Ionicons name="mic" size={28} color={AppTheme.colors.white} />
            <Text style={styles.recordButtonText}>Start Recording</Text>
          </View>
        </TouchableOpacity>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Sessions</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0h</Text>
            <Text style={styles.statLabel}>Recorded</Text>
          </View>
        </View>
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
    borderBottomWidth: AppTheme.borderWidth.thin,
    borderBottomColor: AppTheme.colors.borderLight,
  },
  headerTitle: {
    fontSize: AppTheme.fontSize.xxl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
  },
  content: {
    flex: 1,
    paddingHorizontal: AppTheme.spacing.lg,
    justifyContent: 'center',
    paddingBottom: AppTheme.spacing.xxl * 2,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: AppTheme.spacing.xxl,
  },
  heroTitle: {
    fontSize: AppTheme.fontSize.huge,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    marginTop: AppTheme.spacing.lg,
    marginBottom: AppTheme.spacing.sm,
  },
  heroSubtitle: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.darkGrey,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: AppTheme.spacing.lg,
  },
  recordButton: {
    height: 64,
    backgroundColor: AppTheme.colors.black,
    borderRadius: AppTheme.borderRadius.sm,
    marginBottom: AppTheme.spacing.xl,
  },
  recordButtonContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: AppTheme.spacing.md,
  },
  recordButtonText: {
    fontSize: AppTheme.fontSize.xl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.white,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: AppTheme.spacing.md,
  },
  statCard: {
    flex: 1,
    padding: AppTheme.spacing.lg,
    borderWidth: AppTheme.borderWidth.thin,
    borderColor: AppTheme.colors.borderLight,
    borderRadius: AppTheme.borderRadius.sm,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: AppTheme.fontSize.xxl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    marginBottom: AppTheme.spacing.xs,
  },
  statLabel: {
    fontSize: AppTheme.fontSize.sm,
    color: AppTheme.colors.darkGrey,
  },
});

