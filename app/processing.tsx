import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AppTheme } from '@/constants/app-theme';

export default function ProcessingScreen() {
  const router = useRouter();
  const [notifyEnabled, setNotifyEnabled] = useState(false);
  const dotAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Loading animation - dot jumping left to right
    Animated.loop(
      Animated.sequence([
        Animated.timing(dotAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(dotAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Simulate processing completion after 3 seconds
    const timer = setTimeout(() => {
      router.replace('/(tabs)/session-overview');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Processing your session…</Text>
        <Text style={styles.subtitle}>This may take 1–2 minutes.</Text>

        {/* Loading Indicator */}
        <View style={styles.loaderContainer}>
          <Animated.View
            style={[
              styles.dot,
              {
                transform: [
                  {
                    translateX: dotAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-20, 20],
                    }),
                  },
                ],
              },
            ]}
          />
        </View>

        {/* Notify Toggle */}
        <View style={styles.notifyContainer}>
          <Text style={styles.notifyText}>Notify me when done</Text>
          <Switch
            value={notifyEnabled}
            onValueChange={setNotifyEnabled}
            trackColor={{
              false: AppTheme.colors.grey,
              true: AppTheme.colors.black,
            }}
            thumbColor={AppTheme.colors.white}
          />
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: AppTheme.spacing.xl,
  },
  title: {
    fontSize: AppTheme.fontSize.xxl,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    textAlign: 'center',
    marginBottom: AppTheme.spacing.sm,
  },
  subtitle: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.darkGrey,
    textAlign: 'center',
  },
  loaderContainer: {
    height: 60,
    marginTop: AppTheme.spacing.xxl,
    marginBottom: AppTheme.spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: AppTheme.colors.black,
  },
  notifyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: AppTheme.spacing.md,
    marginTop: AppTheme.spacing.lg,
  },
  notifyText: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.black,
  },
});

