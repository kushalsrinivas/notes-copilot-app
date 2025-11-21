# Notely - Student Note-Taking App

A minimalistic classroom note-taking tool designed for students. Record classroom sessions and receive clean, structured notes, key points, summaries, transcripts, and optional questionnaires.

## Design Philosophy

- **Minimalistic**: Clean, uncluttered interface
- **Flat Design**: No gradients, pure flat colors
- **Aesthetic**: Calm, modern typography
- **Monochrome**: Black, white, and grey color palette
- **Simple Borders**: 1px borders, 8px rounded corners

## App Structure

### Theme (`constants/app-theme.ts`)
Centralized theme configuration with:
- Color palette (white, black, greys, red accent)
- Spacing system (4px to 48px)
- Border radius values
- Font sizes and weights
- Border widths

### Screens Overview

#### 1. **Onboarding** (`app/index.tsx`)
- Welcome screen with logo "notely."
- Tagline: "Record your classes. Get clean notes instantly."
- Fade-in animation for logo and text
- Slide-up animation for CTA button
- **Navigation**: → Home

#### 2. **Home/Dashboard** (`app/home.tsx`)
- Header with "Your Sessions" title
- Settings icon (top right)
- Large "Start Recording" button with mic icon
- List of recent sessions with:
  - Session title
  - Recording date
  - Arrow to open session
- Empty state for no sessions
- **Navigation**: → Recording, Settings, Session Overview

#### 3. **Recording** (`app/recording.tsx`)
- Back button
- Large centered timer (HH:MM:SS format)
- Status text ("Recording in progress...")
- Animated horizontal waveform line
- Large circular record button with:
  - Red pulsing dot when recording
  - Black outline ring
- **Navigation**: → Post-Recording (on stop)

#### 4. **Post-Recording** (`app/post-recording.tsx`)
- "Session Recorded" title
- Audio preview card with:
  - Play/pause icon
  - Duration timestamp
  - Progress bar
- Two action buttons:
  - "Upload Audio" (primary, black filled)
  - "Discard" (secondary, border only)
- Confirmation modal for discard action
- **Navigation**: → Processing (upload), Home (discard)

#### 5. **Processing** (`app/processing.tsx`)
- Centered text: "Processing your session…"
- Subtext: "This may take 1–2 minutes."
- Minimal loading indicator (jumping dot animation)
- "Notify me when done" toggle
- Auto-navigates to Session Overview after 3 seconds (simulated)
- **Navigation**: → Session Overview (auto)

#### 6. **Session Overview** (`app/session-overview.tsx`) ⭐ **Main Output Screen**
- Back button, share icon, more options (3 dots)
- Editable session title
- Scrollable cards for:
  1. **Notes** - Preview with "View full notes →" link
  2. **Key Points** - First 4 bullets with "View key points →" link
  3. **Summary** - 2-3 lines preview with "Read summary →" link
  4. **Transcript** - Timeline snippet with "Open transcript →" link
  5. **Questionnaire** - Description + "Start Questionnaire" button
  6. **Audio File** - Simple playback bar
- All cards: white on light grey background, 1px borders, 8px corners
- **Navigation**: → Notes, Key Points, Summary, Transcript, Questionnaire

#### 7. **Notes Full View** (`app/notes-full.tsx`)
- Back button, centered "Notes" title
- Clean typography with hierarchy:
  - Main heading (24px, bold)
  - Subheadings (18px, bold)
  - Paragraphs (16px, regular)
- Floating action buttons:
  - "Copy Notes"
  - "Export as PDF"
- **Navigation**: ← Session Overview

#### 8. **Key Points Full View** (`app/key-points-full.tsx`)
- Back button, centered "Key Points" title
- Bullet list with:
  - Small dot bullets (6px circles)
  - Increased line spacing (26px line height)
  - Clean, minimal design
- **Navigation**: ← Session Overview

#### 9. **Summary Full View** (`app/summary-full.tsx`)
- Back button, centered "Summary" title, share icon
- Session title and subtitle
- Paragraph text with proper spacing (20-24px horizontal)
- **Navigation**: ← Session Overview

#### 10. **Transcript Full View** (`app/transcript-full.tsx`)
- Back button, centered "Transcript" title
- Audio playback bar at top
- Search bar: "Search transcript"
- Timestamped transcript lines:
  - Format: `[00:13] Text content...`
  - Selectable lines with grey highlight
  - Monospace font for timestamps
- **Navigation**: ← Session Overview

#### 11. **Questionnaire Start** (`app/questionnaire-start.tsx`)
- Back button
- Centered title: "Class Questionnaire"
- Subtext: "Answer these to reinforce your learning."
- Info icons showing:
  - Number of questions (8 questions)
  - Estimated time (~10 minutes)
- "Start" button at bottom
- **Navigation**: → Questionnaire

#### 12. **Questionnaire** (`app/questionnaire.tsx`)
- Back button, progress indicator ("Question 2 of 8")
- Question text at top
- Multiple choice options as flat cards:
  - Minimal circular radio buttons
  - Selected state with black border and grey background
- "Next" button (changes to "Finish" on last question)
- Disabled state for button when no answer selected
- **Navigation**: → Next Question, Questionnaire Results (on finish)

#### 13. **Questionnaire Results** (`app/questionnaire-results.tsx`)
- Icon (checkmark or close circle based on score)
- Title: "Your Results"
- Large score display (e.g., "6 / 8" and "75%")
- Summary bullets:
  - Correct answers count
  - Incorrect answers count
  - Areas to review (if score < 70%)
  - Encouragement message (if score ≥ 70%)
- Two buttons:
  - "Retry" (secondary)
  - "Return to Session" (primary)
- **Navigation**: → Questionnaire (retry), Session Overview (return)

#### 14. **Settings** (`app/settings.tsx`)
- Back button, centered "Settings" title
- Flat list items with icons:
  - Profile
  - Storage
  - Privacy
  - Export Data
  - Help
  - About
- 1px dividers between items
- App version at bottom
- **Navigation**: ← Home

## Navigation Flow

```
Onboarding (index)
    ↓
Home
    ├→ Recording
    │      ↓
    │  Post-Recording
    │      ↓
    │  Processing
    │      ↓
    │  Session Overview
    │      ├→ Notes Full
    │      ├→ Key Points Full
    │      ├→ Summary Full
    │      ├→ Transcript Full
    │      └→ Questionnaire Start
    │             ↓
    │         Questionnaire
    │             ↓
    │         Questionnaire Results
    │
    └→ Settings
```

## Design Tokens

### Colors
- **White**: `#FFFFFF` - Primary background
- **Black**: `#000000` - Text, borders, buttons
- **Light Grey**: `#F5F5F5` - Background variant
- **Grey**: `#EFEFEF` - Subtle backgrounds
- **Dark Grey**: `#9E9E9E` - Secondary text
- **Red**: `#FF0000` - Recording indicator only

### Spacing Scale
- XS: 4px
- SM: 8px
- MD: 16px
- LG: 24px
- XL: 32px
- XXL: 48px

### Typography Scale
- XS: 12px
- SM: 14px
- Base: 16px
- LG: 18px
- XL: 20px
- XXL: 24px
- Huge: 32px
- Massive: 48px

### Border Radius
- None: 0px
- SM: 8px
- MD: 12px
- LG: 16px
- Full: 9999px (circles)

## UI Patterns

### Buttons
- **Primary**: Black background, white text, 56px height
- **Secondary**: White background, black border, black text, 56px height
- **Disabled**: Grey background, dark grey text

### Cards
- White background
- 1px light grey border
- 8px border radius
- 16px padding

### Headers
- Back button (left)
- Title (center) or label + action (right)
- Bottom border (1px light grey)

### Lists
- Flat items with 1px dividers
- Chevron right icons for navigation
- Proper padding (16px vertical, 24px horizontal)

### Animations
- Fade-in: 800ms
- Slide-up: 600ms
- Pulse: 800ms loop
- Smooth, subtle, never jarring

## Key Features

✅ **No gradients** - Pure flat colors only
✅ **Minimalistic icons** - Outline style from Ionicons
✅ **Clean typography** - System fonts, clear hierarchy
✅ **Consistent spacing** - 8px grid system
✅ **Simple animations** - Subtle and purposeful
✅ **Accessible** - High contrast, clear touch targets
✅ **Modern** - Contemporary flat design aesthetic

## Running the App

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on specific platform
npm run ios     # iOS simulator
npm run android # Android emulator
npm run web     # Web browser
```

## Mock Data

The app currently uses mock data for:
- Session list on home screen
- Session details (notes, key points, summary, transcript)
- Questionnaire questions and results

In production, this would be replaced with actual backend data processing.

## Future Enhancements

- Actual audio recording functionality
- Backend integration for processing
- Real audio playback
- PDF export functionality
- Cloud sync
- User authentication
- Session search and filtering
- Tags and categories
- Dark mode support (optional)

