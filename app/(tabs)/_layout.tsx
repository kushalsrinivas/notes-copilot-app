import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '@/constants/app-theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: AppTheme.colors.white,
          borderTopWidth: AppTheme.borderWidth.thin,
          borderTopColor: AppTheme.colors.borderLight,
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: AppTheme.colors.black,
        tabBarInactiveTintColor: AppTheme.colors.darkGrey,
        tabBarLabelStyle: {
          fontSize: AppTheme.fontSize.xs,
          fontWeight: AppTheme.fontWeight.semibold,
          marginBottom: 4,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="sessions"
        options={{
          title: 'Sessions',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="folder-outline" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={24} color={color} />
          ),
        }}
      />
      
      {/* Hidden screens - accessible but not shown in tab bar */}
      <Tabs.Screen
        name="session-overview"
        options={{
          href: null, // Hides from tab bar
        }}
      />
      <Tabs.Screen
        name="notes-full"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="key-points-full"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="summary-full"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="transcript-full"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="questionnaire-start"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="questionnaire"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="questionnaire-results"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

