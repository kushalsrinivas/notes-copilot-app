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

export default function SummaryFullScreen() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleShare = () => {
    alert('Share summary');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={AppTheme.colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Summary</Text>
        <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
          <Ionicons name="share-outline" size={22} color={AppTheme.colors.black} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Physics – Chapter 12</Text>
        <Text style={styles.subtitle}>Newton's Third Law of Motion</Text>
        
        <Text style={styles.paragraph}>
          This lecture provided a comprehensive overview of Newton's Third Law of Motion, one of the fundamental principles in classical mechanics. The professor began by stating the law: "For every action, there is an equal and opposite reaction."
        </Text>

        <Text style={styles.paragraph}>
          Throughout the class, we explored how this law manifests in everyday situations. The key emphasis was on understanding that forces always come in pairs and that these action-reaction pairs act on different objects, not the same object.
        </Text>

        <Text style={styles.paragraph}>
          Several practical demonstrations were conducted to illustrate the concept. The most memorable was the skateboard experiment, where throwing a medicine ball in one direction caused the person on the skateboard to move in the opposite direction. This clearly showed how the action of throwing the ball resulted in an equal and opposite reaction.
        </Text>

        <Text style={styles.paragraph}>
          The lecture also covered real-world applications, with particular focus on rocket propulsion. Rockets work by expelling gases downward at high speed (action), which produces an upward thrust that propels the rocket (reaction). This principle is what makes space travel possible.
        </Text>

        <Text style={styles.paragraph}>
          Another important application discussed was how we walk. When we walk, our foot pushes backward against the ground, and the ground pushes our foot forward with equal force. Without this reaction force from the ground, we wouldn't be able to move forward.
        </Text>

        <Text style={styles.paragraph}>
          The professor emphasized common misconceptions, particularly the idea that action and reaction forces cancel each other out. This is incorrect because these forces act on different objects. If they acted on the same object, they would indeed cancel, but that's not how Newton's Third Law works.
        </Text>

        <Text style={styles.paragraph}>
          The session concluded with problem-solving exercises where students had to identify action-reaction pairs in various scenarios and calculate the forces involved. This reinforced the theoretical concepts with practical application.
        </Text>
      </ScrollView>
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
  shareButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.lg,
  },
  title: {
    fontSize: AppTheme.fontSize.xxl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    marginBottom: AppTheme.spacing.xs,
  },
  subtitle: {
    fontSize: AppTheme.fontSize.lg,
    fontWeight: AppTheme.fontWeight.medium,
    color: AppTheme.colors.darkGrey,
    marginBottom: AppTheme.spacing.xl,
  },
  paragraph: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.black,
    lineHeight: 26,
    marginBottom: AppTheme.spacing.lg,
  },
});

