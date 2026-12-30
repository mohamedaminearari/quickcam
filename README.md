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

### To do

- [ ] Gallery button opens the last saved item, so videos show too
- [ ] Zoom by dragging the thumb up and down while holding the shutter
- [ ] Settings button and panel in the top bar
  - [ ] Aspect ratio (for example 4:3 and 16:9)
  - [ ] Flash
- [ ] Replace the placeholder alerts with proper feedback
- [ ] UI polish: colors, bar backgrounds, accessibility labels
- [ ] Ask for permissions again after a double denial (send the user to the app settings)
- [ ] Test on more phones and screen sizes

### Known limitations

- Front-camera photos are saved with normal text, while the preview is mirrored. No mirrorMode value saved them mirrored on the test phone. Videos have no mirror option either.
- The front-camera photo is about 2 MP (1088 x 1920), because the camera limits it with preview and video running together.
- With resizeMode "cover", the saved photo shows a bit more on the left and right than the preview.
- Not tested on iOS.
