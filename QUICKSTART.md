# Quick Start Guide - Notely App

## Getting Started

1. **Install Dependencies**
```bash
npm install
# or
bun install
```

2. **Start Development Server**
```bash
npm start
```

3. **Run on Platform**
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Press `w` for Web Browser

## Project Structure

```
app/
├── _layout.tsx                  # Root navigation layout
├── index.tsx                    # Screen 1: Onboarding
├── home.tsx                     # Screen 2: Home/Dashboard
├── recording.tsx                # Screen 3: Recording
├── post-recording.tsx           # Screen 4: Post-Recording
├── processing.tsx               # Screen 5: Processing
├── session-overview.tsx         # Screen 6: Session Overview (Main)
├── notes-full.tsx              # Screen 7: Notes Full View
├── key-points-full.tsx         # Screen 8: Key Points Full View
├── summary-full.tsx            # Screen 9: Summary Full View
├── transcript-full.tsx         # Screen 10: Transcript Full View
├── questionnaire-start.tsx     # Screen 11: Questionnaire Start
├── questionnaire.tsx           # Screen 12: Questionnaire
├── questionnaire-results.tsx   # Screen 13: Results
└── settings.tsx                # Screen 14: Settings

constants/
└── app-theme.ts                # Minimalistic theme configuration
```

## Navigation Flow

### User Journey
1. **Onboarding** → Tap "Get Started"
2. **Home** → Tap "Start Recording"
3. **Recording** → Tap record button to start/stop
4. **Post-Recording** → Tap "Upload Audio"
5. **Processing** → Auto-navigates after processing
6. **Session Overview** → View all outputs and navigate to details
7. Various detail screens and questionnaire

## Theme & Design

### Color Palette
- Primary: Black (`#000000`)
- Background: White (`#FFFFFF`)
- Secondary: Dark Grey (`#9E9E9E`)
- Accent: Red (`#FF0000`) - Recording only

### Key Design Principles
- ✅ Flat design, no gradients
- ✅ 1px black borders
- ✅ 8px border radius
- ✅ Clean typography
- ✅ Minimal animations
- ✅ High contrast

## Key Components

### Buttons
```tsx
// Primary Button
<TouchableOpacity style={styles.primaryButton}>
  <Text style={styles.primaryButtonText}>Action</Text>
</TouchableOpacity>

// Secondary Button
<TouchableOpacity style={styles.secondaryButton}>
  <Text style={styles.secondaryButtonText}>Action</Text>
</TouchableOpacity>
```

### Cards
```tsx
<View style={styles.card}>
  <Text style={styles.cardTitle}>Title</Text>
  <Text style={styles.cardContent}>Content</Text>
</View>
```

### Headers
```tsx
<View style={styles.header}>
  <TouchableOpacity onPress={handleBack}>
    <Ionicons name="arrow-back" size={24} />
  </TouchableOpacity>
  <Text style={styles.headerTitle}>Title</Text>
  <View style={styles.placeholder} />
</View>
```

## Testing the Flow

### Complete Flow Test
1. Open app → See onboarding
2. Tap "Get Started" → Navigate to home
3. See empty state (or mock sessions)
4. Tap "Start Recording" → See recording screen
5. Tap record button → Timer starts, waveform animates
6. Tap stop → Navigate to post-recording
7. Tap "Upload Audio" → Navigate to processing
8. Wait 3 seconds → Auto-navigate to session overview
9. Explore all cards → Navigate to detail views
10. Start questionnaire → Answer questions
11. View results → Return to session

### Quick Navigation Test
From Home screen, you can:
- Go to Settings (top right gear icon)
- Start new recording
- Open existing session (if any)

## Mock Data

Currently using mock data for:
- **Sessions**: 3 sample sessions on home screen
- **Notes**: Sample physics notes about Newton's Third Law
- **Key Points**: 10 bullet points
- **Summary**: Full paragraph summary
- **Transcript**: 12 timestamped entries
- **Questionnaire**: 8 multiple choice questions

## Customization

### Change Theme Colors
Edit `constants/app-theme.ts`:
```typescript
export const AppTheme = {
  colors: {
    white: '#FFFFFF',
    black: '#000000',
    // ... modify as needed
  },
  // ...
};
```

### Add New Screen
1. Create new file in `app/` directory
2. Add screen to Stack in `app/_layout.tsx`
3. Use `router.push('/screen-name')` to navigate

### Modify Animations
Look for `Animated` usage in:
- `index.tsx` - Fade-in, slide-up
- `recording.tsx` - Pulse, waveform
- `processing.tsx` - Dot jumping

## Common Issues

### iOS Simulator Not Opening
```bash
npx expo run:ios
```

### Android Build Errors
```bash
cd android && ./gradlew clean && cd ..
npx expo run:android
```

### Metro Bundler Issues
```bash
npx expo start --clear
```

## Next Steps

1. **Review the design**: Run the app and navigate through all screens
2. **Customize content**: Replace mock data with your own
3. **Add backend**: Integrate with audio processing API
4. **Implement recording**: Add actual audio recording functionality
5. **Add authentication**: Implement user accounts
6. **Cloud sync**: Add data persistence and sync

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native](https://reactnative.dev/)
- [Ionicons](https://ionic.io/ionicons)

## Support

For questions or issues, refer to:
- `APP_DOCUMENTATION.md` - Detailed app structure
- `README.md` - Project overview

---

**Happy coding! 🎓📝**

