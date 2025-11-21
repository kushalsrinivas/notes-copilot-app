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

interface ProfileOptionProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress: () => void;
  showBorder?: boolean;
}

const ProfileOption: React.FC<ProfileOptionProps> = ({
  icon,
  title,
  subtitle,
  onPress,
  showBorder = true,
}) => (
  <>
    <TouchableOpacity style={styles.optionItem} onPress={onPress}>
      <View style={styles.optionLeft}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={22} color={AppTheme.colors.black} />
        </View>
        <View style={styles.optionTextContainer}>
          <Text style={styles.optionTitle}>{title}</Text>
          {subtitle && <Text style={styles.optionSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color={AppTheme.colors.darkGrey} />
    </TouchableOpacity>
    {showBorder && <View style={styles.separator} />}
  </>
);

export default function ProfileScreen() {
  const router = useRouter();

  const handleEditProfile = () => {
    alert('Edit Profile');
  };

  const handleStorage = () => {
    alert('Storage: 0 MB / 5 GB used');
  };

  const handleNotifications = () => {
    alert('Notification Settings');
  };

  const handlePrivacy = () => {
    alert('Privacy & Security');
  };

  const handleExport = () => {
    alert('Export your data');
  };

  const handleHelp = () => {
    alert('Help & Support');
  };

  const handleAbout = () => {
    alert('notely v1.0.0\nA minimalist note-taking app for students');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>S</Text>
            </View>
          </View>
          <Text style={styles.profileName}>Student</Text>
          <Text style={styles.profileEmail}>student@example.com</Text>
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Sessions</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0h</Text>
            <Text style={styles.statLabel}>Recorded</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Notes</Text>
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.optionsList}>
            <ProfileOption
              icon="cloud-outline"
              title="Storage"
              subtitle="0 MB used"
              onPress={handleStorage}
            />
            <ProfileOption
              icon="notifications-outline"
              title="Notifications"
              onPress={handleNotifications}
            />
            <ProfileOption
              icon="lock-closed-outline"
              title="Privacy & Security"
              onPress={handlePrivacy}
              showBorder={false}
            />
          </View>
        </View>

        {/* General Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>General</Text>
          <View style={styles.optionsList}>
            <ProfileOption
              icon="download-outline"
              title="Export Data"
              onPress={handleExport}
            />
            <ProfileOption
              icon="help-circle-outline"
              title="Help & Support"
              onPress={handleHelp}
            />
            <ProfileOption
              icon="information-circle-outline"
              title="About"
              subtitle="Version 1.0.0"
              onPress={handleAbout}
              showBorder={false}
            />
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
    paddingHorizontal: AppTheme.spacing.lg,
    paddingTop: AppTheme.spacing.xxl + AppTheme.spacing.md,
    paddingBottom: AppTheme.spacing.lg,
    backgroundColor: AppTheme.colors.white,
    borderBottomWidth: AppTheme.borderWidth.thin,
    borderBottomColor: AppTheme.colors.borderLight,
  },
  headerTitle: {
    fontSize: AppTheme.fontSize.xxl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
  },
  scrollView: {
    flex: 1,
  },
  profileCard: {
    backgroundColor: AppTheme.colors.white,
    paddingVertical: AppTheme.spacing.xl,
    alignItems: 'center',
    marginBottom: AppTheme.spacing.md,
  },
  avatarContainer: {
    marginBottom: AppTheme.spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: AppTheme.colors.black,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: AppTheme.fontSize.huge,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.white,
  },
  profileName: {
    fontSize: AppTheme.fontSize.xl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    marginBottom: AppTheme.spacing.xs,
  },
  profileEmail: {
    fontSize: AppTheme.fontSize.sm,
    color: AppTheme.colors.darkGrey,
    marginBottom: AppTheme.spacing.lg,
  },
  editButton: {
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.sm,
    borderWidth: AppTheme.borderWidth.thin,
    borderColor: AppTheme.colors.border,
    borderRadius: AppTheme.borderRadius.sm,
  },
  editButtonText: {
    fontSize: AppTheme.fontSize.sm,
    fontWeight: AppTheme.fontWeight.semibold,
    color: AppTheme.colors.black,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: AppTheme.colors.white,
    paddingVertical: AppTheme.spacing.lg,
    marginBottom: AppTheme.spacing.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: AppTheme.fontSize.xl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    marginBottom: AppTheme.spacing.xs,
  },
  statLabel: {
    fontSize: AppTheme.fontSize.xs,
    color: AppTheme.colors.darkGrey,
  },
  statDivider: {
    width: AppTheme.borderWidth.thin,
    backgroundColor: AppTheme.colors.borderLight,
  },
  section: {
    marginBottom: AppTheme.spacing.md,
  },
  sectionTitle: {
    fontSize: AppTheme.fontSize.sm,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.darkGrey,
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  optionsList: {
    backgroundColor: AppTheme.colors.white,
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.md,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: AppTheme.borderRadius.sm,
    backgroundColor: AppTheme.colors.lightGrey,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: AppTheme.spacing.md,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: AppTheme.fontSize.base,
    fontWeight: AppTheme.fontWeight.medium,
    color: AppTheme.colors.black,
  },
  optionSubtitle: {
    fontSize: AppTheme.fontSize.xs,
    color: AppTheme.colors.darkGrey,
    marginTop: 2,
  },
  separator: {
    height: AppTheme.borderWidth.thin,
    backgroundColor: AppTheme.colors.borderLight,
    marginLeft: AppTheme.spacing.lg + 40 + AppTheme.spacing.md,
  },
});

