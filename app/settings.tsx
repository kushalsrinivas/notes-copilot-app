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

interface SettingsItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress: () => void;
  showBorder?: boolean;
}

const SettingsItem: React.FC<SettingsItemProps> = ({
  icon,
  title,
  onPress,
  showBorder = true,
}) => (
  <>
    <TouchableOpacity style={styles.settingsItem} onPress={onPress}>
      <View style={styles.settingsItemLeft}>
        <Ionicons name={icon} size={22} color={AppTheme.colors.black} />
        <Text style={styles.settingsItemText}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={AppTheme.colors.darkGrey} />
    </TouchableOpacity>
    {showBorder && <View style={styles.separator} />}
  </>
);

export default function SettingsScreen() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleProfile = () => {
    alert('Profile settings');
  };

  const handleStorage = () => {
    alert('Storage management');
  };

  const handlePrivacy = () => {
    alert('Privacy settings');
  };

  const handleExportData = () => {
    alert('Export data');
  };

  const handleHelp = () => {
    alert('Help & Support');
  };

  const handleAbout = () => {
    alert('About notely\nVersion 1.0.0');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={AppTheme.colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <SettingsItem
            icon="person-outline"
            title="Profile"
            onPress={handleProfile}
          />
          <SettingsItem
            icon="cloud-outline"
            title="Storage"
            onPress={handleStorage}
          />
          <SettingsItem
            icon="lock-closed-outline"
            title="Privacy"
            onPress={handlePrivacy}
          />
          <SettingsItem
            icon="download-outline"
            title="Export Data"
            onPress={handleExportData}
          />
          <SettingsItem
            icon="help-circle-outline"
            title="Help"
            onPress={handleHelp}
          />
          <SettingsItem
            icon="information-circle-outline"
            title="About"
            onPress={handleAbout}
            showBorder={false}
          />
        </View>

        {/* App Version */}
        <Text style={styles.version}>notely v1.0.0</Text>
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
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingVertical: AppTheme.spacing.lg,
  },
  section: {
    backgroundColor: AppTheme.colors.white,
  },
  settingsItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: AppTheme.spacing.lg,
    paddingVertical: AppTheme.spacing.md,
  },
  settingsItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: AppTheme.spacing.md,
  },
  settingsItemText: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.black,
  },
  separator: {
    height: AppTheme.borderWidth.thin,
    backgroundColor: AppTheme.colors.borderLight,
    marginLeft: AppTheme.spacing.lg + 22 + AppTheme.spacing.md,
  },
  version: {
    fontSize: AppTheme.fontSize.sm,
    color: AppTheme.colors.darkGrey,
    textAlign: 'center',
    marginTop: AppTheme.spacing.xl,
    marginBottom: AppTheme.spacing.lg,
  },
});

