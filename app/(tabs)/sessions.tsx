import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AppTheme } from '@/constants/app-theme';
import { Ionicons } from '@expo/vector-icons';

// Mock data for sessions
const mockSessions = [
  { id: '1', title: 'Physics – Chapter 12', date: 'Recorded on Dec 21, 2025', duration: '15:32' },
  { id: '2', title: 'Mathematics – Calculus', date: 'Recorded on Dec 20, 2025', duration: '22:45' },
  { id: '3', title: 'Chemistry – Organic Compounds', date: 'Recorded on Dec 19, 2025', duration: '18:20' },
];

export default function SessionsScreen() {
  const router = useRouter();

  const handleOpenSession = (sessionId: string) => {
    router.push('/(tabs)/session-overview');
  };

  const renderSessionItem = ({ item }: { item: typeof mockSessions[0] }) => (
    <TouchableOpacity
      style={styles.sessionCard}
      onPress={() => handleOpenSession(item.id)}
    >
      <View style={styles.sessionIcon}>
        <Ionicons name="document-text-outline" size={24} color={AppTheme.colors.black} />
      </View>
      <View style={styles.sessionContent}>
        <Text style={styles.sessionTitle}>{item.title}</Text>
        <View style={styles.sessionMeta}>
          <Text style={styles.sessionDate}>{item.date}</Text>
          <View style={styles.dot} />
          <Text style={styles.sessionDuration}>{item.duration}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color={AppTheme.colors.darkGrey} />
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons
        name="folder-outline"
        size={64}
        color={AppTheme.colors.darkGrey}
      />
      <Text style={styles.emptyStateText}>No sessions yet</Text>
      <Text style={styles.emptyStateSubtext}>
        Record your first class from the Home tab
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Sessions</Text>
        <TouchableOpacity>
          <Ionicons name="search-outline" size={24} color={AppTheme.colors.black} />
        </TouchableOpacity>
      </View>

      {/* Sessions List */}
      {mockSessions.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={mockSessions}
          renderItem={renderSessionItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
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
  headerTitle: {
    fontSize: AppTheme.fontSize.xxl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
  },
  listContent: {
    padding: AppTheme.spacing.lg,
    gap: AppTheme.spacing.md,
  },
  sessionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: AppTheme.spacing.md,
    borderWidth: AppTheme.borderWidth.thin,
    borderColor: AppTheme.colors.borderLight,
    borderRadius: AppTheme.borderRadius.sm,
    backgroundColor: AppTheme.colors.white,
  },
  sessionIcon: {
    width: 44,
    height: 44,
    borderRadius: AppTheme.borderRadius.sm,
    backgroundColor: AppTheme.colors.lightGrey,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: AppTheme.spacing.md,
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
  sessionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sessionDate: {
    fontSize: AppTheme.fontSize.xs,
    color: AppTheme.colors.darkGrey,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: AppTheme.colors.darkGrey,
    marginHorizontal: AppTheme.spacing.xs,
  },
  sessionDuration: {
    fontSize: AppTheme.fontSize.xs,
    color: AppTheme.colors.darkGrey,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: AppTheme.spacing.xl,
  },
  emptyStateText: {
    fontSize: AppTheme.fontSize.xl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    marginTop: AppTheme.spacing.lg,
  },
  emptyStateSubtext: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.darkGrey,
    marginTop: AppTheme.spacing.xs,
    textAlign: 'center',
  },
});

