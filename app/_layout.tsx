import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen 
          name="recording" 
          options={{ presentation: 'fullScreenModal' }}
        />
        <Stack.Screen 
          name="post-recording"
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen 
          name="processing"
          options={{ presentation: 'modal' }}
        />
      </Stack>
      <StatusBar style="dark" />
    </>
  );
}
