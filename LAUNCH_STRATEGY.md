# ChuteCube: Senior Mobile Launch Strategy & Checklist

**Role:** Senior Mobile Launch Strategist  
**Application:** ChuteCube (Spatial IQ Challenge)  
**Target Platforms:** iOS (App Store) & Android (Google Play)

---

## 1. Performance & Stability Benchmarks
Before submitted for review, the app must meet these "Smoothness Targets":
- [ ] **Frame Rate:** Consistent 60fps on iPhone 13+ and mid-range Android (Snapdragon 7 series+).
- [ ] **Cold Start:** Launch to Main Menu in < 3 seconds.
- [ ] **Battery Drain:** Monitor thermal state during 15 mins of continuous play; ensure no significant heat spike.
- [ ] **Bundle Size:** Keep initial download under 150MB to allow cellular downloads without warnings.
- [ ] **Memory Leaks:** Verify `balls` array cleanup and `requestAnimationFrame` cancellation on component unmount.

## 2. Crash & Monitoring Setup
- [ ] **Firebase Crashlytics:** Integrated and symbolicated (DSYMs uploaded for iOS).
- [ ] **Sentry Performance:** Monitor API latency for Leaderboard and Shop transactions.
- [ ] **Health Checks:** Automated ping to verify Firestore responsiveness before session start.

## 3. Analytics Events (The "Core Loop" Dashboard)
Track these critical events to understand where users drop off:
- `onboarding_start` / `onboarding_complete`
- `session_start` (Track level when started)
- `session_end` (Track: score, level reached, death cause, balls bounced)
- `currency_earned` (Source: gameplay, mission, daily)
- `skin_previewed` / `skin_purchased` (Track: `skin_id`)
- `powerup_used` (Track: `slowmo`, `shield`)
- `daily_claim_click`

## 4. Onboarding & First Session Review
- [ ] **The "First 30 Seconds":** Does a new user understand they need to rotate the grid?
- [ ] **Nudge System:** If a user misses 3 balls in a row at Level 1, trigger a "Tap to Rotate" hint.
- [ ] **Haptic Feedback:** Ensure haptics (vibrate) are present on misses and level-ups to ground the experience.

## 5. Economy & IAP Checks
- [ ] **Paywall Accuracy:** Ensure "Buy" button state correctly reflects `coins >= price`.
- [ ] **Restore Purchases:** (iOS Requirement) Ensure a button exists to restore "Ad-Free" or "Founder Skins."
- [ ] **Receipt Validation:** Verify logic in `BACKEND_PLAN.md` is active for server-side validation.

## 6. App Store Assets Checklist
- [ ] **App Icon:** 1024x1024px (No transparency, bold "C" or Cube logo).
- [ ] **Screenshots (5-10):** High-resolution captures for all device sizes (6.7", 6.5", 5.5", iPad 12.9").
- [ ] **Preview Video:** 15-30 seconds of high-intensity Level 10+ gameplay showing slow-mo powerups.

## 7. App Description Draft
**Title:** ChuteCube: Spatial Shift  
**Subtitle:** Master the Drop. Shift the Grid.  
**Description:**
> Tap into the flow state with ChuteCube! 
> 
> Can you think three moves ahead? In ChuteCube, your spatial IQ is put to the ultimate test. Balls of shifting colors are dropping fast—your only defense is the rotating grid below. 
> 
> **SHIFT THE GRID:** Rotate rows and columns to match incoming colors.
> **USE POWER-UPS:** Freeze time with Slow-Mo or deploy a Shield for emergency blocks.
> **CLIMB THE RANKS:** Compete on global leaderboards and prove you have the fastest hands in the world.
> **CUSTOMIZE:** Unlock Neon, Pastel, and Retro skins to personalize your grid.
> 
> Simple to learn, impossible to master. Are you ready for the drop?

## 8. Screenshot Strategy (Ideas)
1. **The Hook:** High-intensity shot with 5+ balls mid-air, text: "MATCH THE COLOR. MASTER THE DROP."
2. **The Power:** Shield active with a cyan glow, text: "SURVIVE WITH POWER-UPS."
3. **The Shop:** Showing the "Locker" page with Neon skins, text: "UNLOCK VIBRANT THEMES."
4. **The Stakes:** Global Leaderboard showing the player at #1, text: "OUTPLAY THE WORLD."

## 9. Privacy Policy & Compliance
- [ ] **Data Collection:** Disclose that we collect User ID (Firebase) and Gameplay Analytics for service improvement.
- [ ] **Third-Party:** Mention Google/Firebase for crash reporting and analytics.
- [ ] **Deletion:** Provide a "Delete Account" button in settings (Apple requirement).

## 10. QA Scenarios (The "Red Team")
- [ ] **Interruption:** Receive a phone call mid-game. Does the game auto-pause?
- [ ] **Offline:** Start the app with no Wi-Fi. Does the shop handle "Offline" states gracefully?
- [ ] **Storage:** Try to claim a mission reward when the local database hasn't synced.
- [ ] **Spam:** Rotate the same row 100 times in 5 seconds. Does the animation engine lag?

## 11. Week 1 Success Metrics (KPIs)
- **Day 1 Retention (D1):** Target > 35%. 
- **Average Result Count:** How many matches does a user play per session? (Target: 4-6).
- **Viral Coefficient:** Number of "Share Score" clicks per active user.
- **Economic Balance:** Are users earning coins too fast? (Check if Level 10 players have already unlocked all skins).
