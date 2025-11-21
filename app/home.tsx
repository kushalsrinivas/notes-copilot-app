import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AppTheme } from '@/constants/app-theme';
import { Ionicons } from '@expo/vector-icons';

// Mock data for sessions
const mockSessions = [
  { id: '1', title: 'Physics – Chapter 12', date: 'Recorded on Dec 21, 2025' },
  { id: '2', title: 'Mathematics – Calculus', date: 'Recorded on Dec 20, 2025' },
  { id: '3', title: 'Chemistry – Organic Compounds', date: 'Recorded on Dec 19, 2025' },
];

export default function HomeScreen() {
  const router = useRouter();

  const handleStartRecording = () => {
    router.push('/recording');
  };

  const handleOpenSession = (sessionId: string) => {
    router.push('/session-overview');
  };

  const handleSettings = () => {
    router.push('/settings');
  };

  const renderSessionItem = ({ item }: { item: typeof mockSessions[0] }) => (
    <TouchableOpacity
      style={styles.sessionItem}
      onPress={() => handleOpenSession(item.id)}
    >
      <View style={styles.sessionContent}>
        <Text style={styles.sessionTitle}>{item.title}</Text>
        <Text style={styles.sessionDate}>{item.date}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={AppTheme.colors.black} />
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons
        name="folder-outline"
        size={48}
        color={AppTheme.colors.darkGrey}
      />
      <Text style={styles.emptyStateText}>No sessions yet</Text>
      <Text style={styles.emptyStateSubtext}>
        Tap 'Start Recording' to begin
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Sessions</Text>
        <TouchableOpacity onPress={handleSettings}>
          <Ionicons name="settings-outline" size={24} color={AppTheme.colors.black} />
        </TouchableOpacity>
      </View>

      {/* Start Recording Button */}
      <TouchableOpacity
        style={styles.recordButton}
        onPress={handleStartRecording}
      >
        <Ionicons name="mic-outline" size={24} color={AppTheme.colors.black} />
        <Text style={styles.recordButtonText}>Start Recording</Text>
      </TouchableOpacity>

      {/* Sessions List */}
      <View style={styles.sessionsContainer}>
        {mockSessions.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={mockSessions}
            renderItem={renderSessionItem}
            keyExtractor={(item) => item.id}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            showsVerticalScrollIndicator={false}
          />
        )}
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
  },
  headerTitle: {
    fontSize: AppTheme.fontSize.xxl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
  },
  recordButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
    marginHorizontal: AppTheme.spacing.lg,
    marginBottom: AppTheme.spacing.xl,
    borderWidth: AppTheme.borderWidth.thin,
    borderColor: AppTheme.colors.border,
    borderRadius: AppTheme.borderRadius.sm,
    backgroundColor: AppTheme.colors.white,
  },
  recordButtonText: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.black,
    marginLeft: AppTheme.spacing.sm,
  },
  sessionsContainer: {
    flex: 1,
    paddingHorizontal: AppTheme.spacing.lg,
  },
  sessionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: AppTheme.spacing.md,
  },
  sessionContent: {
    flex: 1,
  },
  sessionTitle: {
    fontSize: AppTheme.fontSize.base,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.black,
    marginBottom: AppTheme.spacing.xs,
  },
  sessionDate: {
    fontSize: AppTheme.fontSize.sm,
    color: AppTheme.colors.darkGrey,
  },
  separator: {
    height: AppTheme.borderWidth.thin,
    backgroundColor: AppTheme.colors.borderLight,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: AppTheme.spacing.xxl * 2,
  },
  emptyStateText: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.black,
    marginTop: AppTheme.spacing.md,
  },
  emptyStateSubtext: {
    fontSize: AppTheme.fontSize.sm,
    color: AppTheme.colors.darkGrey,
    marginTop: AppTheme.spacing.xs,
  },
});

