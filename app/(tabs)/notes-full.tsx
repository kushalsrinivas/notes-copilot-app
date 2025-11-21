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

export default function NotesFullScreen() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleCopy = () => {
    // Copy functionality would be implemented here
    alert('Notes copied to clipboard');
  };

  const handleExport = () => {
    // Export functionality would be implemented here
    alert('Export as PDF');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={AppTheme.colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notes</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Newton's Third Law of Motion</Text>
        
        <Text style={styles.paragraph}>
          For every action, there is an equal and opposite reaction. This fundamental principle of physics explains how forces work in pairs and how objects interact with each other.
        </Text>

        <Text style={styles.subheading}>Key Concepts</Text>
        
        <Text style={styles.paragraph}>
          When one object exerts a force on another object, the second object exerts an equal force in the opposite direction on the first object. These forces are called action-reaction pairs.
        </Text>

        <Text style={styles.subheading}>Important Points</Text>
        
        <Text style={styles.paragraph}>
          • The forces in an action-reaction pair are equal in magnitude
        </Text>
        <Text style={styles.paragraph}>
          • The forces act in opposite directions
        </Text>
        <Text style={styles.paragraph}>
          • The forces act on different objects
        </Text>
        <Text style={styles.paragraph}>
          • The forces occur simultaneously
        </Text>

        <Text style={styles.subheading}>Real-World Applications</Text>
        
        <Text style={styles.paragraph}>
          Rocket propulsion is a perfect example of Newton's Third Law. The rocket pushes exhaust gases downward (action), and the gases push the rocket upward (reaction).
        </Text>
        
        <Text style={styles.paragraph}>
          When you walk, your foot pushes backward on the ground, and the ground pushes your foot forward with equal force.
        </Text>

        <Text style={styles.subheading}>Examples from Class</Text>
        
        <Text style={styles.paragraph}>
          The professor demonstrated this principle using a skateboard and a medicine ball. When the medicine ball was thrown in one direction, the person on the skateboard moved in the opposite direction.
        </Text>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.actionButton} onPress={handleCopy}>
          <Ionicons name="copy-outline" size={20} color={AppTheme.colors.black} />
          <Text style={styles.actionButtonText}>Copy Notes</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={handleExport}>
          <Ionicons name="download-outline" size={20} color={AppTheme.colors.black} />
          <Text style={styles.actionButtonText}>Export as PDF</Text>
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
  headerTitle: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.bold,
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
    paddingVertical: AppTheme.spacing.lg,
  },
  heading: {
    fontSize: AppTheme.fontSize.xxl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    marginBottom: AppTheme.spacing.lg,
  },
  subheading: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    marginTop: AppTheme.spacing.lg,
    marginBottom: AppTheme.spacing.sm,
  },
  paragraph: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.black,
    lineHeight: 26,
    marginBottom: AppTheme.spacing.md,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: AppTheme.spacing.md,
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.lg,
    borderTopWidth: AppTheme.borderWidth.thin,
    borderTopColor: AppTheme.colors.borderLight,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: AppTheme.spacing.xs,
    height: 44,
    borderWidth: AppTheme.borderWidth.thin,
    borderColor: AppTheme.colors.border,
    borderRadius: AppTheme.borderRadius.sm,
  },
  actionButtonText: {
    fontSize: AppTheme.fontSize.sm,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.black,
  },
});

