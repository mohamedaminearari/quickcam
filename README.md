# QuickCam

## Roadmap

### Done

- [x] Expo + TypeScript project with a development build (Android SDK command line tools, JDK 17, long paths enabled)
- [x] Release APK built locally and tested on another phone
- [x] Camera preview with react-native-vision-camera (photo and video outputs attached together, no mode switching)
- [x] Tap the shutter to take a photo, hold it to record a video with sound
- [x] Photos and videos saved to the gallery (expo-media-library)
- [x] Shutter sound disabled
- [x] Flip between front and back camera
- [x] Permissions screen for camera, microphone and media (VisionCamera permission hooks)
- [x] Shutter button turns red while recording
- [x] Gallery button that opens the phone gallery
- [x] Code split into components (ShutterButton, FlipButton, GalleryButton, PermissionScreen) and hooks (useAppPermissions, useCapture)
- [x] Full-screen camera with a top bar and a bottom bar, safe-area aware
- [x] Photos and videos captured in 16:9 portrait
- [x] Remove the unused expo-camera package and its plugin (check the permissions in app.json first)
- [x] Gallery button opens the last saved item, so videos show too
- [x] Zoom by dragging the thumb up and down while holding the shutter

### To do

- [ ] Settings button and panel in the top bar
  - [ ] Aspect ratio (for example 4:3 and 16:9)
  - [x] Flash
- [ ] UI polish: colors, bar backgrounds, accessibility labels
- [ ] Ask for permissions again after a double denial (send the user to the app settings)
- [ ] Test on more phones and screen sizes
- [ ] Lock recording (hands-free video)
  - [x] Show a lock icon next to the shutter while the shutter is held for a video
  - [x] Detect the thumb sliding onto the lock without lifting the finger (needs a gesture-based shutter button, like the zoom task)
  - [x] When locked, keep recording after the finger lifts, and show the locked state (closed lock, shutter turns into a stop button)
  - [x] Tap the shutter while locked to stop and save the video
  - [x] Choose the lock position so it doesn't clash with the zoom drag (for example, the lock to the side, zoom drag up and down)
  - [ ] Handle edge cases: app sent to the background or a phone call during a locked recording (stop and save what was recorded)

- [ ] Visual feedback for captures
  - [ ] Photo: short white flash over the preview when a photo is taken (the shutter sound is off, so nothing else confirms it)
  - [ ] Photo and video: show that the item was saved, for example a brief highlight or the new thumbnail on the gallery button
  - [ ] Video: recording indicator in the top bar (red dot and a timer) while recording
  - [ ] Video: confirmation after the recording stops, since saving finishes a moment later
  - [ ] Short vibration on photo taken and on recording start and stop (optional)
  - [ ] Show a clear, non-blocking message when a capture or a save fails (replaces the alert)

- [ ] Switch camera while recording (hard: the recording stops when the camera changes, so it would need recording in segments and joining them)
- [ ] Reset the recording and lock state if a recording ends by itself (storage full, system interruption, app sent to the background)

### Known limitations

- Front-camera photos are saved with normal text, while the preview is mirrored. No mirrorMode value saved them mirrored on the test phone. Videos have no mirror option either.
- The front-camera photo is about 2 MP (1088 x 1920), because the camera limits it with preview and video running together.
- With resizeMode "cover", the saved photo shows a bit more on the left and right than the preview.
- Not tested on iOS.
