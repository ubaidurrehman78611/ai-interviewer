# StartInterview Component - Complete Flow Documentation

## Overview

The StartInterview component has been refactored to follow a strict, automated flow from initialization to completion.

## Complete Flow (Step by Step)

### Step 1: Component Mount & Vapi Initialization

- **Trigger**: Component mounts with `interviewDataInfo` available
- **Action**: Initialize Vapi instance once (using `vapiRef`)
- **Code**: Lines 23-26

### Step 2: Event Listeners Setup

- **call-start**: Sets `isCallActive = true`
- **speech-start**: AI speaking → `activeUser = false` (blue mic)
- **speech-end**: User can speak → `activeUser = true` (green mic, pulsing)
- **call-end**: Triggers `GenerateFeedback()` automatically
- **message**: Captures conversation data in `conversation` state
- **Code**: Lines 28-56

### Step 3: Auto-Start Call (After 1 Second Delay)

- **Trigger**: 1 second after Vapi initialization
- **Action**: Calls `startCall()` only once (using `hasStartedCall` ref)
- **Code**: Lines 58-65

### Step 4: Start Call Function

- **Action**: Configures Vapi assistant with interview questions and starts call
- **Details**:
  - Parses questions from `interviewDataInfo`
  - Creates assistant options with OpenAI GPT-4o
  - Configures voice (PlayHT Jennifer)
  - Sets up system prompt for AI interviewer
- **Code**: Lines 140-203

### Step 5: Interview Session

- **AI Behavior**:
  - Asks questions one at a time
  - Provides feedback on answers
  - Engages naturally with candidate
- **State Tracking**:
  - `isCallActive = true` (red phone button visible)
  - `activeUser` toggles based on who's speaking
  - `conversation` array captures all messages

### Step 6: Conversation Capture

- **Trigger**: Vapi `message` event
- **Action**: Updates `conversation` state with all conversation data
- **Code**: Lines 51-56

### Step 7: Call End (Manual or Natural)

- **Manual**: User clicks red phone button → `stopInterview()` → `vapiRef.stop()`
- **Natural**: Interview completes naturally → Vapi triggers `call-end` event
- **Result**: Both trigger the same `call-end` event handler
- **Code**: Lines 44-49, 206-212

### Step 8: Generate Feedback

- **Trigger**: Automatically called by `call-end` event
- **Actions**:
  1. Sets `loading = true` and `isCallActive = false`
  2. Checks if conversation data exists
  3. Sends conversation to `/api/ai-feedback`
  4. Receives AI-generated feedback
  5. Cleans JSON response (removes markdown fences)
  6. Parses feedback data
- **Code**: Lines 77-106

### Step 9: Save to Supabase

- **Action**: Inserts feedback into `interview-feedback` table
- **Data Stored**:
  - `userName`: Candidate name
  - `userEmail`: Candidate email
  - `interview_id`: Interview UUID
  - `feedback`: Stringified JSON feedback
  - `recommended`: Boolean (true if "Recommended")
- **Code**: Lines 109-128

### Step 10: Redirect to Completed Page

- **Action**: Navigate to `/interview/${interview_id}/completed`
- **Trigger**: After feedback is saved (or on error)
- **Code**: Line 132, 136

## State Variables

| State            | Type    | Purpose                              |
| ---------------- | ------- | ------------------------------------ |
| `isCallActive`   | boolean | Tracks if Vapi call is active        |
| `activeUser`     | boolean | True when user can speak (green mic) |
| `conversation`   | array   | Stores all conversation messages     |
| `loading`        | boolean | True when generating/saving feedback |
| `hasStartedCall` | ref     | Ensures call starts only once        |
| `vapiRef`        | ref     | Vapi instance reference              |

## UI States

### 1. Initializing (0-1 second)

- Gray spinner with "Initializing..."
- Message: "Preparing interview session..."

### 2. Call Active

- Red phone button (clickable to end)
- Mic icon changes color:
  - Blue: AI speaking
  - Green (pulsing): User speaking
- Message: "Interview in Progress - Click red phone to end"

### 3. Generating Feedback

- Blue spinner with "Generating feedback..."
- Message: "Processing interview feedback..."

## Error Handling

- **No conversation data**: Skips feedback generation, redirects to completed page
- **API error**: Logs error, still redirects to completed page
- **Database error**: Logs error, still redirects to completed page
- **No interview data**: Logs error, prevents call start

## Key Features

✅ **Fully Automated**: No manual triggers needed
✅ **One-Time Start**: Uses ref to prevent multiple calls
✅ **Clean Event Handling**: All events properly scoped
✅ **Error Recovery**: Gracefully handles failures
✅ **Visual Feedback**: Clear UI states for each phase
✅ **Conversation Capture**: Stores full interview transcript
✅ **AI Feedback**: Automatic feedback generation
✅ **Database Persistence**: Saves feedback for later review

## Dependencies

- **Vapi**: Voice AI platform for interview calls
- **OpenAI GPT-4o**: AI model for conducting interview
- **PlayHT**: Voice synthesis (Jennifer voice)
- **Deepgram**: Speech-to-text transcription
- **Supabase**: Database for storing feedback
- **Next.js Router**: Navigation to completed page

## Environment Variables Required

```env
NEXT_PUBLIC_VAPI_API_KEY=your_vapi_key
GEMINI_API_KEY=your_gemini_key (for feedback generation)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

## Testing Checklist

- [ ] Component mounts and initializes Vapi
- [ ] Call starts automatically after 1 second
- [ ] AI greets user and asks first question
- [ ] Speech indicators work (blue/green mic)
- [ ] Conversation is captured
- [ ] Red phone button stops interview
- [ ] Feedback generation triggered on call end
- [ ] Feedback saved to database
- [ ] Redirects to completed page
- [ ] No duplicate calls or alerts
- [ ] Error states handled gracefully
