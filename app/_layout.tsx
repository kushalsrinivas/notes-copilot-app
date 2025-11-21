import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="home" />
        <Stack.Screen name="recording" />
        <Stack.Screen name="post-recording" />
        <Stack.Screen name="processing" />
        <Stack.Screen name="session-overview" />
        <Stack.Screen name="notes-full" />
        <Stack.Screen name="key-points-full" />
        <Stack.Screen name="summary-full" />
        <Stack.Screen name="transcript-full" />
        <Stack.Screen name="questionnaire-start" />
        <Stack.Screen name="questionnaire" />
        <Stack.Screen name="questionnaire-results" />
        <Stack.Screen name="settings" />
      </Stack>
      <StatusBar style="dark" />
    </>
  );
}
