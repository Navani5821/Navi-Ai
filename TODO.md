# UI Redesign Plan - Navi AI

## Information Gathered
- Current dark theme with purple/blue accents
- Tailwind config has custom glass and dark colors
- Framer Motion and Lucide React are available
- Sidebar already has open/close logic but needs explicit close button
- ChatWindow shows input at bottom; needs center position on empty state

## Plan

### Files to Edit

1. **frontend/tailwind.config.js** ✅
   - Replaced dark colors with white/glass theme
   - Added new animations (shimmer, float, pulse-glow)

2. **frontend/index.html** ✅
   - Changed title from "Grok Chat" to "Navi AI"

3. **frontend/src/index.css** ✅
   - Updated body background to soft white gradient
   - Updated glass classes for white theme
   - Added metallic text CSS for "NAVI"

4. **frontend/src/App.jsx** ✅
   - Added mouse tracking state
   - Integrated BackgroundEffect, Robot, MetallicText components
   - Updated header to "Navi AI"
   - White theme classes
   - Sidebar toggle button always visible

5. **frontend/src/components/Sidebar.jsx** ✅
   - Added explicit close (X) button at top
   - White glass theme styling
   - "Navi AI" branding

6. **frontend/src/components/ChatWindow.jsx** ✅
   - Centered input area vertically when no messages
   - White theme styling
   - Updated welcome text to "Navi AI"
   - Added suggestion icons

7. **frontend/src/components/InputArea.jsx** ✅
   - White glass styling
   - Updated placeholder
   - Added "Navi AI" badge for centered mode

8. **frontend/src/components/MessageBubble.jsx** ✅
   - White glass bubbles with dark text
   - Updated avatar colors for white theme

9. **frontend/src/components/TypingIndicator.jsx** ✅
   - White theme styling

### New Files Created

10. **frontend/src/components/BackgroundEffect.jsx** ✅
    - Mouse-following gradient orbs/particles
    - Soft, subtle animation

11. **frontend/src/components/Robot.jsx** ✅
    - SVG robot character
    - Eyes/head follow mouse cursor
    - Positioned bottom-right

12. **frontend/src/components/MetallicText.jsx** ✅
    - Large "NAVI" text in background
    - Metallic CSS gradient effect
    - Animated shine

13. **frontend/src/components/HeroScene.jsx** ✅
    - Combined MetallicText and Robot into one scene
    - "NAVI" text is bigger, more metallic, and more visible
    - Big robot positioned to look like it's leaning on the NAVI text
    - Robot's eyes track the mouse cursor
    - Robot has animated antenna, mouth, and floating motion

## Status: COMPLETE ✅

