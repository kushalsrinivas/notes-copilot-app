import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AppTheme } from '@/constants/app-theme';
import { Ionicons } from '@expo/vector-icons';

export default function RecordingScreen() {
  const router = useRouter();
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const waveAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isRecording) {
      // Timer
      const timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);

      // Pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ).start();

      // Wave animation
      Animated.loop(
        Animated.timing(waveAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        })
      ).start();

      return () => clearInterval(timer);
    }
  }, [isRecording]);

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleRecordToggle = () => {
    if (isRecording) {
      // Stop recording and navigate to post-recording screen
      router.push('/post-recording');
    } else {
      // Start recording
      setIsRecording(true);
    }
  };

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
      </View>

      {/* Timer Display */}
      <View style={styles.timerContainer}>
        <Text style={styles.timer}>{formatTime(seconds)}</Text>
        <Text style={styles.statusText}>
          {isRecording ? 'Recording in progress...' : 'Ready to record'}
        </Text>
      </View>

      {/* Waveform Visualization */}
      {isRecording && (
        <View style={styles.waveformContainer}>
          <Animated.View
            style={[
              styles.waveform,
              {
                transform: [
                  {
                    translateX: waveAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-200, 200],
                    }),
                  },
                ],
              },
            ]}
          />
        </View>
      )}

      {/* Record Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.recordButtonOuter}
          onPress={handleRecordToggle}
        >
          <Animated.View
            style={[
              styles.recordButtonInner,
              isRecording && {
                backgroundColor: AppTheme.colors.red,
                transform: [{ scale: pulseAnim }],
              },
            ]}
          />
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
    paddingHorizontal: AppTheme.spacing.lg,
    paddingTop: AppTheme.spacing.xxl + AppTheme.spacing.md,
    paddingBottom: AppTheme.spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  timerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timer: {
    fontSize: AppTheme.fontSize.massive + 16,
    fontWeight: AppTheme.fontWeight.bold,
    color: AppTheme.colors.black,
    letterSpacing: 2,
  },
  statusText: {
    fontSize: AppTheme.fontSize.base,
    color: AppTheme.colors.darkGrey,
    marginTop: AppTheme.spacing.md,
  },
  waveformContainer: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: AppTheme.spacing.xxl,
  },
  waveform: {
    width: 400,
    height: 2,
    backgroundColor: AppTheme.colors.black,
  },
  buttonContainer: {
    alignItems: 'center',
    paddingBottom: AppTheme.spacing.xxl * 2,
  },
  recordButtonOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: AppTheme.colors.black,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppTheme.colors.white,
  },
  recordButtonInner: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: AppTheme.colors.black,
  },
});

