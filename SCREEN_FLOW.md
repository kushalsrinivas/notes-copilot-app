# Screen Flow - Notely App

## Complete Screen Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         ONBOARDING (/)                          │
│                                                                 │
│                          notely.                                │
│            Record your classes. Get clean notes instantly.      │
│                                                                 │
│                      [ Get Started ]                            │
└────────────────────────────────┬────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                      HOME (/home)                               │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Your Sessions                            [⚙️ Settings]    │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           🎤  Start Recording                            │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  • Physics – Chapter 12                           →            │
│    Recorded on Dec 21, 2025                                    │
│  ─────────────────────────────────────────────────────────     │
│  • Mathematics – Calculus                         →            │
│    Recorded on Dec 20, 2025                                    │
│  ─────────────────────────────────────────────────────────     │
│  • Chemistry – Organic Compounds                  →            │
│    Recorded on Dec 19, 2025                                    │
└──────────────┬────────────────────────┬────────────────────────┘
               │                        │
          [Recording]            [Existing Session]
               │                        │
               ▼                        ▼
┌──────────────────────────────┐  ┌────────────────────────────┐
│   RECORDING (/recording)     │  │ SESSION OVERVIEW           │
│                              │  │ (/session-overview)        │
│  ← Back                      │  │                            │
│                              │  │ ← [📤] [⋯]                 │
│        00:15:32              │  │                            │
│   Recording in progress...   │  │ Physics – Chapter 12       │
│                              │  │                            │
│   ───────────────            │  │ ┌────────────────────────┐ │
│                              │  │ │ Notes                  │ │
│                              │  │ │ Newton's Third Law...  │ │
│         ⚫                   │  │ │ View full notes →      │ │
│        ╱   ╲                │  │ └────────────────────────┘ │
│       │  🔴 │               │  │                            │
│        ╲   ╱                │  │ ┌────────────────────────┐ │
│                              │  │ │ Key Points             │ │
└──────────────┬───────────────┘  │ │ • Forces occur...      │ │
               │                  │ │ View key points →      │ │
          [Stop]                  │ └────────────────────────┘ │
               │                  │                            │
               ▼                  │ ┌────────────────────────┐ │
┌──────────────────────────────┐  │ │ Summary                │ │
│ POST-RECORDING               │  │ │ This lecture covered...│ │
│ (/post-recording)            │  │ │ Read summary →         │ │
│                              │  │ └────────────────────────┘ │
│ Session Recorded             │  │                            │
│                              │  │ ┌────────────────────────┐ │
│ ┌──────────────────────────┐ │  │ │ Transcript             │ │
│ │ ▶  00:15:32              │ │  │ │ [00:00] Good morning...│ │
│ │ ────────────────────     │ │  │ │ Open transcript →      │ │
│ └──────────────────────────┘ │  │ └────────────────────────┘ │
│                              │  │                            │
│    [ Upload Audio ]          │  │ ┌────────────────────────┐ │
│    [ Discard ]               │  │ │ Questionnaire          │ │
│                              │  │ │ Auto-generated...      │ │
└──────────────┬───────────────┘  │ │ [Start Questionnaire]  │ │
               │                  │ └────────────────────────┘ │
          [Upload]                │                            │
               │                  │ ┌────────────────────────┐ │
               ▼                  │ │ Audio Recording        │ │
┌──────────────────────────────┐  │ │ ▶ ────── 00:00/15:32   │ │
│ PROCESSING (/processing)     │  │ └────────────────────────┘ │
│                              │  └──────┬──┬──┬──┬───────────┘
│  Processing your session…    │         │  │  │  │
│  This may take 1–2 minutes.  │    ┌────┘  │  │  └────┐
│                              │    │       │  │       │
│           •                  │    │       │  │       │
│          ↔                   │    ▼       ▼  ▼       ▼
│                              │  ┌───┐  ┌──┐┌──┐  ┌────┐
│  Notify me when done [✓]     │  │Not│  │KP││Su│  │Tran│
│                              │  │es │  │  ││mm│  │scri│
└──────────────┬───────────────┘  └───┘  └──┘└──┘  └────┘
               │                    │      │  │      │
          [Auto after 3s]           ▼      ▼  ▼      ▼
               │                  ┌─────────────────────┐
               └─────────────────▶│  DETAIL SCREENS     │
                                  │                     │
                                  │ • Notes Full        │
                                  │ • Key Points Full   │
                                  │ • Summary Full      │
                                  │ • Transcript Full   │
                                  └─────────────────────┘
```

## Questionnaire Flow

```
┌─────────────────────────────────────────────────────────────────┐
│           QUESTIONNAIRE START (/questionnaire-start)            │
│                                                                 │
│  ← Back                                                         │
│                                                                 │
│                   Class Questionnaire                           │
│           Answer these to reinforce your learning.              │
│                                                                 │
│              ❓ 8 questions                                     │
│              ⏱️  ~10 minutes                                    │
│                                                                 │
│                       [ Start ]                                 │
└─────────────────────────────┬───────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│              QUESTIONNAIRE (/questionnaire)                     │
│                                                                 │
│  ← Back          Question 1 of 8                                │
│  ─────────────────────────────────────────────────────────      │
│                                                                 │
│  What does Newton's Third Law state?                            │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ ◯  Objects in motion stay in motion                     │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ ◯  Force equals mass times acceleration                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ ◉  For every action, there is an equal and opposite...  │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ ◯  Energy cannot be created or destroyed                │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│                        [ Next ]                                 │
└─────────────────────────────┬───────────────────────────────────┘
                              │
                    [After last question]
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│         QUESTIONNAIRE RESULTS (/questionnaire-results)          │
│                                                                 │
│                          ✓                                      │
│                     Your Results                                │
│                                                                 │
│                        6 / 8                                    │
│                         75%                                     │
│                                                                 │
│         • 6 correct answers                                     │
│         • 2 incorrect answers                                   │
│         • Great understanding of the topic!                     │
│                                                                 │
│                      [ Retry ]                                  │
│                [ Return to Session ]                            │
└─────────────────────────────────────────────────────────────────┘
```

## Settings Screen

```
┌─────────────────────────────────────────────────────────────────┐
│                    SETTINGS (/settings)                         │
│                                                                 │
│  ← Back           Settings                                      │
│  ─────────────────────────────────────────────────────────      │
│                                                                 │
│  👤  Profile                                               →    │
│  ─────────────────────────────────────────────────────────      │
│  ☁️   Storage                                              →    │
│  ─────────────────────────────────────────────────────────      │
│  🔒  Privacy                                               →    │
│  ─────────────────────────────────────────────────────────      │
│  📥  Export Data                                           →    │
│  ─────────────────────────────────────────────────────────      │
│  ❓  Help                                                  →    │
│  ─────────────────────────────────────────────────────────      │
│  ℹ️   About                                                →    │
│                                                                 │
│                    notely v1.0.0                                │
└─────────────────────────────────────────────────────────────────┘
```

## Screen States

### Empty States
- **Home**: No sessions yet → Shows folder icon + message
- **Recording**: Not started → Shows "Ready to record"

### Loading States
- **Processing**: Shows animated jumping dot
- **Transcript**: Search with no results → Shows empty message

### Success States
- **Recording**: Active → Shows timer + waveform
- **Results**: Good score (≥70%) → Shows checkmark icon
- **Results**: Poor score (<70%) → Shows areas to review

### Modal/Overlay States
- **Post-Recording**: Discard confirmation modal
- **Settings**: Action alerts (not implemented yet)

## Navigation Patterns

### Primary Navigation
```
[Back Button] ← Always top-left on detail screens
[Forward Arrow] → Indicates navigable list items
[Action Button] → CTAs at bottom or in cards
```

### Navigation Methods
```javascript
// Push to new screen
router.push('/screen-name')

// Replace current screen (no back)
router.replace('/screen-name')

// Go back
router.back()
```

## Screen Hierarchy

```
Level 0: Onboarding (Entry Point)
Level 1: Home (Main Hub)
Level 2: Recording, Settings, Session Overview
Level 3: Detail Screens (Notes, Summary, etc.)
Level 4: Questionnaire Flow
```

## Key Interaction Patterns

### Tap Targets
- Minimum height: 44px
- Buttons: 56px height
- List items: 60px+ height

### Gestures
- **Tap**: All primary interactions
- **Scroll**: Vertical only (no horizontal swipes)
- **No swipe gestures**: Use explicit buttons for navigation

### Feedback
- **Visual**: Color change on press
- **Haptic**: On tab bar (if implemented)
- **Animation**: Smooth transitions (300-600ms)

## Responsive Behavior

All screens are designed to:
- Work on phone screens (375px - 430px width)
- Scroll vertically when content exceeds viewport
- Maintain safe areas for notches and home indicators
- Support both light mode (primary design)

---

**This flow represents the complete user journey through the Notely app.**

