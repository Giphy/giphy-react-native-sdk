

# 7.0.1 (2026-12-15)

### Native SDKs
* Giphy Android SDK [v2.5.4](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.5.4)
* Giphy iOS SDK [v2.4.0](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.4.0)


### Documentation
* Add the full 7.0.0 notes to the changelog ([5bee1d2](https://github.com/Giphy/giphy-react-native-sdk/commit/5bee1d24b0d967bd83a9f01dfcfee4011a308bb2))

### Build System
* [deps] Bump Android SDK version from 2.5.2 to 2.5.4 ([d4a9797](https://github.com/Giphy/giphy-react-native-sdk/commit/d4a97977fe68ba9365304b0837b8123a501c6d76))

# 7.0.0 (2026-11-10)

### Native SDKs
* Giphy Android SDK [v2.5.2](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.5.2)
* Giphy iOS SDK [v2.4.0](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.4.0)


### Features
* `GiphyMediaView` has a new `onError` callback. It reports when the media can't be loaded, for example when no media
  has the given ID.
* `GiphyVideoView.onError` now also reports when the media can't be loaded, not only playback errors.
* `GiphyMediaView` has a new `onLoad` callback. It reports when the media's image is shown.

### Changes
* [ios] `GiphyGridView`, `GiphyMediaView` and `GiphyVideoView` now run as native Fabric components instead of through
  React Native's legacy interop layer. A `testID` is now set on one native view instead of two.

### Bug Fixes
* [android] Skip explicit Kotlin plugin when AGP registers the kotlin extension ([67c8a92](https://github.com/Giphy/giphy-react-native-sdk/commit/67c8a9286444002375f76ba44dececb379c80100))
* [ios] Import RCTBridge.h with the angle-bracket form ([6550d7d](https://github.com/Giphy/giphy-react-native-sdk/commit/6550d7d9bd8786b1fc4e03528133a3300bc5fe06))
* [ios] `RCTFabricComponentsPlugins.h` is imported once, with the angle-bracket form.
* [ios] Unmounted `GiphyVideoView`s were never freed.
* [ios] Unmounting a playing `GiphyVideoView` now stops its clip. It used to keep playing after the view was gone.
* [ios] With GIPHY iOS SDK 2.4.0, a `GiphyMediaView` whose media changes while loading no longer shows the previous
  media's image.
* [ios] Removing the media from a `GiphyMediaView` now clears it. The previous image used to stay.
* `GiphyMediaView` and `GiphyVideoView` ignore a late lookup for media they no longer show, which could replace the
  new media with the old one.
* `GiphyVideoView` now removes its app state listener when the last video view unmounts. The listener used to stay,
  and another was added each time video views mounted again, so the video player was still paused, resumed and muted
  on app state changes with no video view on screen.
* [android] A `GiphyVideoView` unmounted before its media loaded started playing it anyway, with nothing on screen.
* [android] Unmounting a playing `GiphyVideoView` now stops and releases its player. The clip used to keep playing, with
  sound, after the view was gone.
* [android] `GiphyVideoManager.pauseAll()` now reports `Paused` to the video view that was playing.
* [android] `GiphyVideoView.onError` now sends the error text in `description`, as on iOS. It used to be `undefined`.
* [android] The bundled ExoPlayer video player adapter now sends `GPHVideoPlayerState.MuteChanged(true)` when the
  player is muted, as the GIPHY Android SDK defines it, and `GiphyVideoView` reports that as `onMute`.
  **If you use a custom video player adapter** copied from an earlier version, change `MuteChanged(volume > 0)` to
  `MuteChanged(muted = volume == 0f)`. Otherwise `onMute` and `onUnmute` are swapped.

### Build System
* [deps] Bump rexml from 3.3.9 to 3.4.2 in /example ([377a4f9](https://github.com/Giphy/giphy-react-native-sdk/commit/377a4f9c02f69171797f712594c0268f178a4699))
* [deps] Bump iOS SDK version from 2.3.2 to 2.4.0 ([b0ee2a5](https://github.com/Giphy/giphy-react-native-sdk/commit/b0ee2a5640232528f3058fdef9505f7f74643031))

### Developer Tooling
* The example app uses the UIScene life cycle, which apps built with the iOS 27 SDK require to launch.
* New e2e tests for `GiphyMediaView` and `GiphyVideoView` (`e2e/MediaViews.e2e.ts`), driven by a test screen in the
  example app.
* iOS e2e tests find the simulator by name and no longer fail when the Simulator app can't be opened.
* The example app's dialogs respect the safe area on iOS 27, and the e2e tests set text fields with `replaceText`.
* `yarn detox:bootstrap:android` creates the emulator with GPU rendering. The e2e snapshots are recorded again on the
  devices the bootstrap scripts create.


### BREAKING CHANGES
* iOS: building an app now needs Xcode 26.4 or later (the first Xcode with the Swift 6.3 compiler), because GIPHY iOS
  SDK 2.4.0 requires it. Apps can still be written in Swift 5 language mode or Objective-C. The minimum iOS version
  stays 15.1.

# 6.0.3 (2026-08-12)

### Native SDKs
* Giphy Android SDK [v2.5.2](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.5.2)
* Giphy iOS SDK [v2.3.2](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.3.2)


### Build System
* [deps] Bump Android SDK version from 2.5.1 to 2.5.2 ([54914dc](https://github.com/Giphy/giphy-react-native-sdk/commit/54914dc22f6568c55d57360d05488fec520c5033))

# 6.0.2 (2026-07-02)

### Native SDKs
* Giphy Android SDK [v2.5.1](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.5.1)
* Giphy iOS SDK [v2.3.2](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.3.2)

# 6.0.1 (2026-05-21)

### Native SDKs
* Giphy Android SDK [v2.4.2](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.4.2)
* Giphy iOS SDK [v2.3.2](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.3.2)

# 6.0.0 (2026-05-12)

### Native SDKs
* Giphy Android SDK [v2.4.2](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.4.2)
* Giphy iOS SDK [v2.3.2](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.3.2)



* Feat!: drop support for React Native <0.83.0 ([2d00712](https://github.com/Giphy/giphy-react-native-sdk/commit/2d00712173bfa8e7e10354f1db19b99edd4e830f))


### BREAKING CHANGES
* Support for React Native versions before 0.83.0 has been removed.* The iOS deployment target is now 15.1 or later.

# 5.0.2 (2026-02-13)

### Native SDKs
* Giphy Android SDK [v2.4.1](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.4.1)
* Giphy iOS SDK [v2.3.0](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.3.0)


### Build System
* [deps] Bump Android SDK version from 2.3.18 to 2.4.1 ([f6e7beb](https://github.com/Giphy/giphy-react-native-sdk/commit/f6e7beb77707303030dd75835eb50ed93bb745a1))

# 5.0.1 (2025-09-26)

### Native SDKs
* Giphy Android SDK [v2.3.18](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.18)
* Giphy iOS SDK [v2.2.16](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.16)


### Bug Fixes
* [android] EAS build fails on Android - Expo SDK 54 [#221](https://github.com/Giphy/giphy-react-native-sdk/issues/221) ([112048d](https://github.com/Giphy/giphy-react-native-sdk/commit/112048df312d1f620a880d3a34c86569c06f4fd0))

### Build System
* [deps] Bump Android SDK version from 2.3.17 to 2.3.18 ([661a276](https://github.com/Giphy/giphy-react-native-sdk/commit/661a276166208286b18757ca86f38746cd384de5))

# 5.0.0 (2025-08-06)

### Native SDKs
* Giphy Android SDK [v2.3.17](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.17)
* Giphy iOS SDK [v2.2.16](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.16)



* Feat!: drop support for React Native <0.78.0 ([ba309fb](https://github.com/Giphy/giphy-react-native-sdk/commit/ba309fb68700e6eefae55473958b8db06aab327e))


### BREAKING CHANGES
* Support for React Native versions before 0.78.0 has been removed.

# 4.1.0 (2025-06-24)

### Native SDKs
* Giphy Android SDK [v2.3.17](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.17)
* Giphy iOS SDK [v2.2.16](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.16)


### Features
* [android] Add Edge-To-Edge support ([b8c1191](https://github.com/Giphy/giphy-react-native-sdk/commit/b8c11911b4127d58eb0579f6f017cb56c4e29e80))

### Build System
* [deps-dev] Bump @babel/runtime from 7.23.2 to 7.26.10 in /example ([180cdaf](https://github.com/Giphy/giphy-react-native-sdk/commit/180cdaf2110db260304f1187a47e338e32b91210))
* [deps] Bump @babel/helpers from 7.22.6 to 7.27.1 in /example ([b0d86db](https://github.com/Giphy/giphy-react-native-sdk/commit/b0d86db0e8c541f94acf0a241f261307ce974c06))

# 4.0.2 (2025-05-21)

### Native SDKs
* Giphy Android SDK [v2.3.16](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.16)
* Giphy iOS SDK [v2.2.16](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.16)


### Documentation
* [iOS] Update requirements ([16828fb](https://github.com/Giphy/giphy-react-native-sdk/commit/16828fbed5bdaf8481d3b217e3ed00e1ba6edfb2))

### Build System
* [deps] Bump iOS SDK version from 2.2.14 to 2.2.16 ([a426323](https://github.com/Giphy/giphy-react-native-sdk/commit/a4263230d0daaa170189185fa1e479c3c9e34e57))

# 4.0.1 (2025-02-21)

### Native SDKs
* Giphy Android SDK [v2.3.16](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.16)
* Giphy iOS SDK [v2.2.14](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.14)


### Bug Fixes
* [android): RN 0.76+(new arch] Unsupported top level event type ([14a9a3c](https://github.com/Giphy/giphy-react-native-sdk/commit/14a9a3c4dd1403d928b177ea83db70d41fdd1c74))

### Build System
* [deps] Bump cross-spawn from 7.0.3 to 7.0.6 in /example ([79f142b](https://github.com/Giphy/giphy-react-native-sdk/commit/79f142bf21e57d499e66c07e37b59d7adb7802f7))
* [deps] Bump iOS SDK version from 2.2.13 to 2.2.14 ([e3c84e3](https://github.com/Giphy/giphy-react-native-sdk/commit/e3c84e3863cba1abebc0eb760c0a7620993d45ad))

# 4.0.0 (2025-02-03)

### Native SDKs
* Giphy Android SDK [v2.3.16](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.16)
* Giphy iOS SDK [v2.2.13](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.13)


### Documentation
* Add troubleshooting page for "GIFs Are Not Playing on Android" ([7fe466e](https://github.com/Giphy/giphy-react-native-sdk/commit/7fe466ed6fddfaec95f9cbc959d33bd75ad8f900))

### Build System
* [deps] Bump rexml from 3.3.6 to 3.3.9 in /example ([e824735](https://github.com/Giphy/giphy-react-native-sdk/commit/e8247358a955645d0e5082ca667c9ec48ab1d179))


* Feat!: drop support for React Native <0.73.0 ([ec9b8ba](https://github.com/Giphy/giphy-react-native-sdk/commit/ec9b8bacab494cc4114790d205becaf2e4c57489))


### BREAKING CHANGES
* Support for React Native versions before 0.73.0 has been removed.

build(deps): bump Android SDK version from 2.3.15-fresco-v2.5.0 to 2.3.16

# 3.3.1 (2024-10-18)

### Native SDKs
* Giphy Android SDK [v2.3.15-fresco-v2.5.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.15-fresco-v2.5.0)
* Giphy iOS SDK [v2.2.13](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.13)


### Build System
* [deps] Bump fast-xml-parser from 4.2.5 to 4.4.1 in /example ([47aec8a](https://github.com/Giphy/giphy-react-native-sdk/commit/47aec8a359963e575f8aeb4419fb8c7873110baf))
* [deps] Bump iOS SDK version from 2.2.10 to 2.2.13 ([ddfac07](https://github.com/Giphy/giphy-react-native-sdk/commit/ddfac07c15dc3260d5410125fe8e853752af55fa))
* [deps] Bump micromatch from 4.0.5 to 4.0.8 ([2379e70](https://github.com/Giphy/giphy-react-native-sdk/commit/2379e70baaea2edc5d165ba7b896032f838800fb))
* [deps] Bump micromatch from 4.0.5 to 4.0.8 in /example ([0c8f17b](https://github.com/Giphy/giphy-react-native-sdk/commit/0c8f17bbe568efded80416e73c7b1bac72765992))
* [deps] Bump rexml from 3.2.8 to 3.3.6 in /example ([da06fc5](https://github.com/Giphy/giphy-react-native-sdk/commit/da06fc5aac29be960bb49492661957566d7185a9))
* [deps] Bump serve-static from 1.15.0 to 1.16.2 ([1736c96](https://github.com/Giphy/giphy-react-native-sdk/commit/1736c9661aeab2a9feaa68efb90c7600452d30f4))
* [deps] Bump serve-static from 1.15.0 to 1.16.2 in /example ([e223fba](https://github.com/Giphy/giphy-react-native-sdk/commit/e223fba6687ff619333cb418325374b577c0e7be))

# 3.3.0 (2024-08-12)

### Native SDKs
* Giphy Android SDK [v2.3.15-fresco-v2.5.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.15-fresco-v2.5.0)
* Giphy iOS SDK [v2.2.10](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.10)


### Features
* [localization] Add localizations support ([#183](https://github.com/Giphy/giphy-react-native-sdk/issues/183)) ([973abbe](https://github.com/Giphy/giphy-react-native-sdk/commit/973abbec77fc4e70953432b624a3cf8e2fb4758a))

### Documentation
* How to mock the Giphy dependency in Jest ([#184](https://github.com/Giphy/giphy-react-native-sdk/issues/184)) ([5426f23](https://github.com/Giphy/giphy-react-native-sdk/commit/5426f2391c7f0be11a205e12a084c4e92f4ba1a8))

### Build System
* [deps] Bump Android SDK version from 2.3.14-fresco-v2.5.0 to 2.3.15-fresco-v2.5.0 ([e502281](https://github.com/Giphy/giphy-react-native-sdk/commit/e502281d3ce261ca8c1bae11cddcafc1db75ac66))
* [deps] Bump braces from 3.0.2 to 3.0.3 ([fcd5ce9](https://github.com/Giphy/giphy-react-native-sdk/commit/fcd5ce974bc58f5649b65cae4e365448306a35cd))
* [deps] Bump braces from 3.0.2 to 3.0.3 in /example ([bbe36c7](https://github.com/Giphy/giphy-react-native-sdk/commit/bbe36c7f841026418425814ceb4f0b2da167ce9d))
* [deps] Bump fast-xml-parser from 4.2.5 to 4.4.1 ([d6ecd35](https://github.com/Giphy/giphy-react-native-sdk/commit/d6ecd350e92774fe312204ae21e7eabe40b072d3))
* [deps] Bump iOS SDK version from 2.2.9 to 2.2.10 ([e357a45](https://github.com/Giphy/giphy-react-native-sdk/commit/e357a4585d3b5f3d425b770a74a32c3f8b17764f))
* [deps] Bump ws from 6.2.2 to 6.2.3 in /example ([be1b73d](https://github.com/Giphy/giphy-react-native-sdk/commit/be1b73dd3370949588df67bba403fe5a05d8a1da))

# 3.2.6 (2024-05-22)

### Native SDKs
* Giphy Android SDK [v2.3.14-fresco-v2.5.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.14-fresco-v2.5.0)
* Giphy iOS SDK [v2.2.9](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.9)


### Build System
* [deps] Bump Android SDK version from 2.3.13-fresco-v2.5.0 to 2.3.14-fresco-v2.5.0 ([b8c219f](https://github.com/Giphy/giphy-react-native-sdk/commit/b8c219f330217377fd94f06068bb78c0023b104c))
* [deps] Bump rexml from 3.2.5 to 3.2.8 in /example ([0bcbb7b](https://github.com/Giphy/giphy-react-native-sdk/commit/0bcbb7be93b691da548bff713a56b0c1f4ad0c02))

# 3.2.5 (2024-04-26)

### Native SDKs
* Giphy Android SDK [v2.3.13-fresco-v2.5.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.13-fresco-v2.5.0)
* Giphy iOS SDK [v2.2.9](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.9)


### Build System
* [deps] Bump iOS SDK version from 2.2.7 to 2.2.9 ([96414f9](https://github.com/Giphy/giphy-react-native-sdk/commit/96414f96a3e633ec72dd38f84c151989848ef59b))

# 3.2.4 (2024-04-08)

### Native SDKs
* Giphy Android SDK [v2.3.13-fresco-v2.5.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.13-fresco-v2.5.0)
* Giphy iOS SDK [v2.2.7](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.7)


### Bug Fixes
* The GridView crashes when scrolling and closing the screen ([#172](https://github.com/Giphy/giphy-react-native-sdk/issues/172)) ([0288130](https://github.com/Giphy/giphy-react-native-sdk/commit/028813077c70c5b0a2cdbe8e7e257fc9f22b0206))

# 3.2.3 (2024-02-21)

### Native SDKs
* Giphy Android SDK [v2.3.13-fresco-v2.5.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.13-fresco-v2.5.0)
* Giphy iOS SDK [v2.2.7](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.7)


### Bug Fixes
* [iOS] GiphyDialog does not work with formSheet modal when using native-stack ([e4e7974](https://github.com/Giphy/giphy-react-native-sdk/commit/e4e79747bd3fcb773047f9dacedf721a6ba6fb47))

### Build System
* [deps] Bump ip from 1.1.8 to 1.1.9 ([dbc1c03](https://github.com/Giphy/giphy-react-native-sdk/commit/dbc1c03766e17c0e36d48de1d7daa4aab0ea665a))
* [deps] Bump ip from 1.1.8 to 1.1.9 in /example ([9bbb472](https://github.com/Giphy/giphy-react-native-sdk/commit/9bbb4725971ba1011799bc09abe81c3c93766fe2))

# 3.2.2 (2024-01-05)

### Native SDKs
* Giphy Android SDK [v2.3.13-fresco-v2.5.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.13-fresco-v2.5.0)
* Giphy iOS SDK [v2.2.7](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.7)


### Bug Fixes
* [iOS] Issues with ios in rn versions starting from 0.73.0 and onwards ([#161](https://github.com/Giphy/giphy-react-native-sdk/issues/161)) ([41df28f](https://github.com/Giphy/giphy-react-native-sdk/commit/41df28fc9a647de57c7369703ae0850d71f3b90f))

# 3.2.1 (2023-10-31)

### Native SDKs
* Giphy Android SDK [v](https://github.com/Giphy/giphy-android-sdk/releases/tag/v)
* Giphy iOS SDK [v2.2.7](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.7)


### Documentation
* [expo] Update integration guide ([0cd489f](https://github.com/Giphy/giphy-react-native-sdk/commit/0cd489f2ad7d00da29b912235c79c9dcd0b4942f))

### Build System
* [deps] Bump semver from 5.7.1 to 5.7.2 in /example ([1110c4d](https://github.com/Giphy/giphy-react-native-sdk/commit/1110c4d3b96cb79f1dc7163e143605352965ca50))
* [deps] Change Android SDK version from 2.3.12 to 2.3.12-fresco-v2.5.0 ([55c5c17](https://github.com/Giphy/giphy-react-native-sdk/commit/55c5c170a80371b85754c3a8875a35fd42ddd7fe))
* [deps] Change Android SDK version from 2.3.12-fresco-v2.5.0 to 2.3.13-fresco-v2.5.0 ([d48400b](https://github.com/Giphy/giphy-react-native-sdk/commit/d48400bf672dcd573b0b28ec48a594887aae906a))

# 3.2.0 (2023-10-23)

### Native SDKs
* Giphy Android SDK [v2.3.12](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.12)
* Giphy iOS SDK [v2.2.7](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.7)


### Features
* [GiphyGridView] Add disableEmojiVariations property ([151782d](https://github.com/Giphy/giphy-react-native-sdk/commit/151782decbe41cc997007ca7f63688953b975274))

### Build System
* [deps] Bump @babel/traverse from 7.22.8 to 7.23.2 ([31231d5](https://github.com/Giphy/giphy-react-native-sdk/commit/31231d5afcfe8a24f8b1970e756458f67afdfac8))
* [deps] Bump @babel/traverse from 7.22.8 to 7.23.2 in /example ([63f723b](https://github.com/Giphy/giphy-react-native-sdk/commit/63f723b1ba6855db29b404e8580c8209a774a142))
* [deps] Bump Android SDK version from 2.3.9 to 2.3.12 ([5c541ad](https://github.com/Giphy/giphy-react-native-sdk/commit/5c541ad58c6353d054c45a510f6be24b6d16e6ab))
* [deps] Bump iOS SDK version from 2.2.6 to 2.2.7 ([3e07646](https://github.com/Giphy/giphy-react-native-sdk/commit/3e07646a80d347c431071d46e9c6e51b42026f29))
* [deps] Bump react-devtools-core from 4.27.8 to 4.28.4 ([26c9848](https://github.com/Giphy/giphy-react-native-sdk/commit/26c984815a5822a99a9ab2cca59cff74a77c8bc1))
* [deps] Bump react-devtools-core from 4.27.8 to 4.28.4 in /example ([a213401](https://github.com/Giphy/giphy-react-native-sdk/commit/a213401016ef2a39bf52b0e8d298301453fbcb91))
* [deps] Bump type-fest version from 3.13.0 to 4.5.0 ([c2508a6](https://github.com/Giphy/giphy-react-native-sdk/commit/c2508a6cce820adfb31e713e307d6afa189e71d3))

# 3.0.1 (2023-10-19)

### Native SDKs
* Giphy Android SDK [v2.3.9](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.9)
* Giphy iOS SDK [v2.2.6](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.6)


### Documentation
* Add Expo integration guide ([f21545e](https://github.com/Giphy/giphy-react-native-sdk/commit/f21545e700a8510362901c590352fd53d6adb23b))

### Build System
* [deps] Bump activesupport from 7.0.6 to 7.0.7.2 in /example ([6fd834c](https://github.com/Giphy/giphy-react-native-sdk/commit/6fd834cafedda97a07c9d90d261c9c8e36609f4b))

# 3.0.0 (2023-08-16)

### Native SDKs

* Giphy Android SDK [v2.3.9](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.9)
* Giphy iOS SDK [v2.2.6](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.6)

### Features

* Add support for new React Native
  architecture ([5158df3](https://github.com/Giphy/giphy-react-native-sdk/commit/5158df31da3af190219a443541e86090921a8bd5))

# 2.4.2 (2023-07-18)

### Native SDKs

* Giphy Android SDK [v2.3.6-hotfix-grid](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.6-hotfix-grid)
* Giphy iOS SDK [v2.2.6](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.6)

### Bug Fixes

* [android] GiphyGridView doesn't refresh its content in certain
  scenarios ([#126](https://github.com/Giphy/giphy-react-native-sdk/issues/126)) ([6f5ca67](https://github.com/Giphy/giphy-react-native-sdk/commit/6f5ca6778611eb06313d7b97856e21df31db1854))

### Build System

* [deps] Bump Android SDK version from 2.3.6 to
  2.3.6-hotfix-grid ([#126](https://github.com/Giphy/giphy-react-native-sdk/issues/126)) ([6f5ca67](https://github.com/Giphy/giphy-react-native-sdk/commit/6f5ca6778611eb06313d7b97856e21df31db1854))
* [deps] Bump semver from 5.7.1 to
  5.7.2 ([a2f047b](https://github.com/Giphy/giphy-react-native-sdk/commit/a2f047becbe28c2b416c41ca6e0ecb330901b2ee))
* [deps] Bump semver from 5.7.1 to 5.7.2 in
  /example ([dfc6e42](https://github.com/Giphy/giphy-react-native-sdk/commit/dfc6e42153e59f0120fa0a2ee4e708fd36abcee8))

# 2.4.1 (2023-06-13)

### Native SDKs

* Giphy Android SDK [v2.3.6](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.6)
* Giphy iOS SDK [v2.2.6](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.6)

### Build System

* [deps] Bump Android SDK version from 2.3.5 to
  2.3.6 ([b61625e](https://github.com/Giphy/giphy-react-native-sdk/commit/b61625e684ef8d3f9cb5ac4fed78e120193c1daa))
* [deps] Bump iOS SDK version from 2.2.5 to
  2.2.6 ([35bce1d](https://github.com/Giphy/giphy-react-native-sdk/commit/35bce1df96dd3201158d00238b08d8fc51671468))
* [deps] Bump @sideway/formula from 3.0.0 to 3.0.1 in
  /example ([bb41d8b](https://github.com/Giphy/giphy-react-native-sdk/commit/bb41d8bc4393130f9502e0e56e01d9c8ca1482e8))
* [deps] Bump ansi-regex from 3.0.0 to
  3.0.1 ([a3c430d](https://github.com/Giphy/giphy-react-native-sdk/commit/a3c430dbc676c4396703b87d9a2cabbcbbc6461a))
* [deps] Bump async from 2.6.3 to
  2.6.4 ([cc740a9](https://github.com/Giphy/giphy-react-native-sdk/commit/cc740a9cdd410c698278d5a7522ded90ad88a1df))
* [deps] Bump decode-uri-component from 0.2.0 to
  0.2.2 ([98b613c](https://github.com/Giphy/giphy-react-native-sdk/commit/98b613cf7d70455ae653c56f5a19c74a5d9fc57c))
* [deps] Bump decode-uri-component from 0.2.0 to 0.2.2 in
  /example ([8be76e4](https://github.com/Giphy/giphy-react-native-sdk/commit/8be76e4166f68eefc56203328549c835b45248d9))
* [deps] Bump http-cache-semantics from 4.1.0 to
  4.1.1 ([2d7c007](https://github.com/Giphy/giphy-react-native-sdk/commit/2d7c0076447a37ee3f8f604778d62b74b7b20d64))
* [deps] Bump json5 from 2.2.1 to
  2.2.3 ([df2825f](https://github.com/Giphy/giphy-react-native-sdk/commit/df2825f93ffb973b5163ba17ef42cda82ff92e38))
* [deps] Bump minimatch from 3.0.4 to
  3.1.2 ([057683d](https://github.com/Giphy/giphy-react-native-sdk/commit/057683d88eafa83561127286fc716a335327f734))
* [deps] Bump shell-quote from 1.6.1 to
  1.8.1 ([95d938b](https://github.com/Giphy/giphy-react-native-sdk/commit/95d938bf6f9136092595212f39f01448d49368c9))
* [deps] Bump simple-plist from 1.3.0 to
  1.3.1 ([b0a7731](https://github.com/Giphy/giphy-react-native-sdk/commit/b0a77313ac1254ce3babada11cfd581517d11880))
* [deps] Bump vm2 from 3.9.10 to
  3.9.19 ([cda53db](https://github.com/Giphy/giphy-react-native-sdk/commit/cda53db9391901d7933f19e4a2d7247f38389c17))

# 2.4.0 (2023-05-24)

### Native SDKs

* Giphy Android SDK [v2.3.5](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.5)
* Giphy iOS SDK [v2.2.5](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.5)

### Features

* [GiphyDialog] Add theme
  support ([04cfdfe](https://github.com/Giphy/giphy-react-native-sdk/commit/04cfdfefc353fb276c3d0d61757facbf3ccab1e2))
* [GiphyGridView] Add theme support ([70a94e9](https://github.com/Giphy/giphy-react-native-sdk/commit/70a94e96155830996e7fc72fa13527ee71596f42))

### Documentation
* Add the GIPHY Theme section ([33f4808](https://github.com/Giphy/giphy-react-native-sdk/commit/33f480878617e8c08e23615edb58d25cf592803f))

### Build System
* [deps] Bump Android SDK version from 2.3.4 to 2.3.5 ([93864e6](https://github.com/Giphy/giphy-react-native-sdk/commit/93864e6ee82389bfc0873f9c481864d58beec6c0))
* [deps] Bump iOS SDK version from 2.2.4 to 2.2.5 ([18679a5](https://github.com/Giphy/giphy-react-native-sdk/commit/18679a5e8c7c4c2b9d6adf9053b2a3f4b2c4bb9e))
* [deps] Bump type-fest, @giphy/js-types, and other dev deps ([6007de4](https://github.com/Giphy/giphy-react-native-sdk/commit/6007de4bab46bf17da7a5e6c1ce8909dd8ac5a68))

# 2.3.0 (2023-05-08)

### Native SDKs
* Giphy Android SDK [v2.3.4](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.4)
* Giphy iOS SDK [v2.2.4](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.4)

### Features
* [GiphyDialog] Add enableDynamicText property ([281c715](https://github.com/Giphy/giphy-react-native-sdk/commit/281c715106930e7cebe632c580cb64f75f94ecf4))

### Documentation
* Add GIPHY Animated Text page ([e8f8c54](https://github.com/Giphy/giphy-react-native-sdk/commit/e8f8c54c6aeea2e4b0268b9a6418a33c071540bc))

# 2.2.1 (2023-04-27)

### Native SDKs
* Giphy Android SDK [v2.3.4](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.4)
* Giphy iOS SDK [v2.2.4](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.4)

### Build System
* [deps] Bump Android SDK version from 2.3.1 to 2.3.4 ([491a526](https://github.com/Giphy/giphy-react-native-sdk/commit/491a5264ce6a4f41db0ce552616a53ed8cd1adfc))

# 2.2.0 (2023-04-25)

### Native SDKs
* Giphy Android SDK [v2.3.1](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.1)
* Giphy iOS SDK [v2.2.4](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.4)

### Features
* [iOS:GiphyDialog] Add selectedContentType property ([#99](https://github.com/Giphy/giphy-react-native-sdk/issues/99)) ([e21a85a](https://github.com/Giphy/giphy-react-native-sdk/commit/e21a85a63d498f11638423a041011e8520bae14f))

### Build System
* [deps] Bump iOS SDK version from 2.2.2 to 2.2.4 ([31e6a52](https://github.com/Giphy/giphy-react-native-sdk/commit/31e6a524b54b76b802c8ed4c35fcd9c020b9096b))

# 2.1.3 (2023-03-02)

### Native SDKs
* Giphy Android SDK [v2.3.1](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.1)
* Giphy iOS SDK [v2.2.2](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.2)

### Bug Fixes
* [Android] App crashes when selecting a Gif ([#90](https://github.com/Giphy/giphy-react-native-sdk/issues/90)) ([8a18094](https://github.com/Giphy/giphy-react-native-sdk/commit/8a18094e19e152d53e0a7c4427f48646724ac927))

# 2.1.2 (2023-02-08)

### Native SDKs
* Giphy Android SDK [v2.3.1](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.1)
* Giphy iOS SDK [v2.2.2](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.2)

### Bug Fixes
* [android] Project-wide requests headers rewritten by GIPHY ([#92](https://github.com/Giphy/giphy-react-native-sdk/issues/92)) ([b0ce09c](https://github.com/Giphy/giphy-react-native-sdk/commit/b0ce09c893a20cd2522c1597c7ded8a34536bd76))

### Build System
* [deps] Bump Android SDK version from 2.3.0 to 2.3.1 ([03e2a89](https://github.com/Giphy/giphy-react-native-sdk/commit/03e2a8945cb6a2eb79c2bf65c70f7a0f5acaf939))

# 2.1.1 (2023-01-11)

### Native SDKs
* Giphy Android SDK [v2.3.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.0)
* Giphy iOS SDK [v2.2.2](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.2)

### Build System
* [deps] Bump iOS SDK version from 2.2.1 to 2.2.2 ([28b45e7](https://github.com/Giphy/giphy-react-native-sdk/commit/28b45e7fcee8e7b4a9e87ee1c46687188c289390))

# 2.1.0 (2022-12-01)

### Native SDKs
* Giphy Android SDK [v2.3.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.3.0)
* Giphy iOS SDK [v2.2.1](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.2.1)

### Build System
* [deps] Bump Android SDK version from 2.2.0 to 2.3.0 ([682bfa5](https://github.com/Giphy/giphy-react-native-sdk/commit/682bfa5943006140eec8469f9e9a0cc92c44995e))
* [deps] Bump iOS SDK version from 2.1.22 to 2.2.1 ([461e857](https://github.com/Giphy/giphy-react-native-sdk/commit/461e85778ff0a66f95d7455c70be6cd2d99c67ba))

### Emoji Drawer

This release improves the experience for the GIPHY emoji tab by enabling users to browse and select variations for a given emoji, such as alternative skin tones. This is a feature standardized by a number of popular platforms and is now possible in the GIPHY SDK.

If you already have the emoji content type included in your integration, no additional code is necessary on your end to adopt this new feature.

# 2.0.0 (2022-10-31)

### Native SDKs
* Giphy Android SDK [v2.2.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.2.0)
* Giphy iOS SDK [v2.1.22](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.22)

### Features
* Update ExoPlayer configuration ([907ea53](https://github.com/Giphy/giphy-react-native-sdk/commit/907ea537fbad0945f69b987c5cf8c64714d6b6d3))
* [GiphyVideoView] Remove the playing property ([032a67e](https://github.com/Giphy/giphy-react-native-sdk/commit/032a67eddd9cf996939cf4b19098d21a88f1bf2f))

### Documentation
* Add a v2 migration guide ([e68fd20](https://github.com/Giphy/giphy-react-native-sdk/commit/e68fd20135527b26b92d2912581d0975036b1a35))
* Update GIPHY Clips integration guide ([21f57e8](https://github.com/Giphy/giphy-react-native-sdk/commit/21f57e840ec1238662c7af4314f3e55b42e1f6e5))

### Build System
* [deps] Bump npm packages ([f4dd163](https://github.com/Giphy/giphy-react-native-sdk/commit/f4dd163beb32d0d58b2088bb4e0f6b770970be47))

### BREAKING CHANGES
* The `playing` property has been removed from the `GiphyVideoView` component. Please replace it with [the autoPlay
  property](docs/api.md#giphyvideoview) if you use it.
* In v2, GIPHY Clips are disabled by default on the Android platform. If you use clips on Android,
  follow [this guide](docs/clips.md#giphy-clips-setup-android-only) to
  set them up.

# 1.11.1 (2022-10-03)

### Native SDKs
* Giphy Android SDK [v2.2.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.2.0)
* Giphy iOS SDK [v2.1.22](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.22)

### Bug Fixes
* TypeScript definitions are placed in the wrong folder ([#80](https://github.com/Giphy/giphy-react-native-sdk/issues/80)) ([4bea260](https://github.com/Giphy/giphy-react-native-sdk/commit/4bea26087abdacd897d16e0e005b7cc84ebd4a78))

# 1.11.0 (2022-09-28)

### Native SDKs
* Giphy Android SDK [v2.2.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.2.0)
* Giphy iOS SDK [v2.1.22](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.22)

### Build System
* [deps] Bump Gradle to 7.3.3 ([2ffb2e5](https://github.com/Giphy/giphy-react-native-sdk/commit/2ffb2e52c534f8aa36f43ee761745b006d838f81))
* [deps] Bump Kotlin to 1.6.0 ([81b11ed](https://github.com/Giphy/giphy-react-native-sdk/commit/81b11edf4ae55ee409432717d54d3843e3ace92f))

# 1.10.0 (2022-09-27)

### Native SDKs
* Giphy Android SDK [v2.2.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.2.0)
* Giphy iOS SDK [v2.1.22](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.22)

### Documentation
* Add the ExoPlayer troubleshooting page ([00dfa75](https://github.com/Giphy/giphy-react-native-sdk/commit/00dfa75eb9bb38f6e50f0f6f56a701a19055f5a9))
* Update contribution guide ([f3ef81b](https://github.com/Giphy/giphy-react-native-sdk/commit/f3ef81bc1789da2ff41d90adaa9b7863be4952bd))

### Build System
* Update dependencies ([3813062](https://github.com/Giphy/giphy-react-native-sdk/commit/381306255bf96689f6ca026c5a80435dc8d76de7))
* [deps] Bump Android SDK version from 2.1.18 to 2.2.0 ([4934f9f](https://github.com/Giphy/giphy-react-native-sdk/commit/4934f9fbb16566db5280ba80d859efc226b34935))

### Continuous Integration
* Setup detox for Android platform ([d793b18](https://github.com/Giphy/giphy-react-native-sdk/commit/d793b18e9cb1c4e7b21f491457177db01dcdd25a))
* Setup detox for iOS platform ([a2465ea](https://github.com/Giphy/giphy-react-native-sdk/commit/a2465ea4fc078fe5fde790bd1631041490a84016))

# 1.10.0-beta.0 (2022-09-22)

### Native SDKs
* Giphy Android SDK [v2.2.0](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.2.0)
* Giphy iOS SDK [v2.1.22](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.22)

### Documentation
* Add the ExoPlayer troubleshooting page ([00dfa75](https://github.com/Giphy/giphy-react-native-sdk/commit/00dfa75eb9bb38f6e50f0f6f56a701a19055f5a9))
* Update contribution guide ([f3ef81b](https://github.com/Giphy/giphy-react-native-sdk/commit/f3ef81bc1789da2ff41d90adaa9b7863be4952bd))

### Build System
* Update dependencies ([3813062](https://github.com/Giphy/giphy-react-native-sdk/commit/381306255bf96689f6ca026c5a80435dc8d76de7))
* [deps] Bump Android SDK version from 2.1.18 to 2.2.0 ([4934f9f](https://github.com/Giphy/giphy-react-native-sdk/commit/4934f9fbb16566db5280ba80d859efc226b34935))

### Continuous Integration
* Setup detox for Android platform ([d793b18](https://github.com/Giphy/giphy-react-native-sdk/commit/d793b18e9cb1c4e7b21f491457177db01dcdd25a))
* Setup detox for iOS platform ([a2465ea](https://github.com/Giphy/giphy-react-native-sdk/commit/a2465ea4fc078fe5fde790bd1631041490a84016))

# 1.9.1 (2022-08-31)

### Native SDKs
* Giphy Android SDK [v2.1.18](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.18)
* Giphy iOS SDK [v2.1.22](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.22)

### Bug Fixes
* [Android:GiphyDialog] GIPHY rating does not work when using GiphyDialog.configure to specify it ([#74](https://github.com/Giphy/giphy-react-native-sdk/issues/74)) ([cf2b55e](https://github.com/Giphy/giphy-react-native-sdk/commit/cf2b55e3a195aa9ac1255d15ee8da42fc6aa0a39))

# 1.9.0 (2022-06-27)

### Native SDKs
* Giphy Android SDK [v2.1.18](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.18)
* Giphy iOS SDK [v2.1.22](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.22)

### Features
* [GiphyVideoManager] Add the resume method to continue paused playback ([c2d6d1b](https://github.com/Giphy/giphy-react-native-sdk/commit/c2d6d1b03bab65896417f4893542bc2739eb0f0b))

### Bug Fixes
* [GiphyVideoView] Sound suddenly starts playing out of nowhere ([#69](https://github.com/Giphy/giphy-react-native-sdk/issues/69)) ([a7c2a03](https://github.com/Giphy/giphy-react-native-sdk/commit/a7c2a0337d29b212ee3f7ae4839376caf013ce8a))

# 1.8.0 (2022-06-21)

### Native SDKs

- Giphy Android SDK [v2.1.18](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.18)
- Giphy iOS SDK [v2.1.22](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.22)

### Features

- [GPHMediaView] Add the resizeMode property. This property determines how to resize the image when the frame doesn't match the raw image dimensions. ([6ff254a](https://github.com/Giphy/giphy-react-native-sdk/commit/6ff254aa680837dd52d66535d6b5a813930a7235))

# 1.8.0-rc.1 (2022-06-20)

### Native SDKs

- Giphy Android SDK [v2.1.18](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.18)
- Giphy iOS SDK [v2.1.22](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.22)

### Features

- [GPHMediaView] Add the resizeMode property ([6ff254a](https://github.com/Giphy/giphy-react-native-sdk/commit/6ff254aa680837dd52d66535d6b5a813930a7235))

# 1.8.0-rc.0 (2022-06-17)

### Native SDKs

- Giphy Android SDK [v2.1.18](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.18)
- Giphy iOS SDK [v2.1.22](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.22)

### Features

- [iOS:GPHMediaView] Scale the content to fill the view bounds and maintain the aspect ratio ([8cf112c](https://github.com/Giphy/giphy-react-native-sdk/commit/8cf112c7efe142c76682ff461110272dcc7d00b9))

# 1.7.2 (2022-06-15)

### Native SDKs

- Giphy Android SDK [v2.1.18](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.18)
- Giphy iOS SDK [v2.1.22](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.22)

### Build System

- [deps] Bump @giphy/js-types to 4.2.1 and type-fest to 2.13.1 ([db8d8a8](https://github.com/Giphy/giphy-react-native-sdk/commit/db8d8a8548b8db914ab277cdace8836bd455c203))
- [deps] Bump Android SDK version from 2.1.17 to 2.1.18 ([d538105](https://github.com/Giphy/giphy-react-native-sdk/commit/d53810566e928e26a548e01f493159f393b3b968))
- [deps] Bump iOS SDK version from 2.1.21 to 2.1.22 ([63fed92](https://github.com/Giphy/giphy-react-native-sdk/commit/63fed9250156070bdcdb2ccb75c4388b5519bd5a))

# 1.7.1 (2022-04-26)

### Native SDKs

- Giphy Android SDK [v2.1.17](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.17)
- Giphy iOS SDK [v2.1.21](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.21)

### Documentation

- Update the requirements section ([b615d31](https://github.com/Giphy/giphy-react-native-sdk/commit/b615d31483eae8d363dd79311863385ba99772a7))

### Build System

- [android] Update gradle and target SDK ([17dc5b6](https://github.com/Giphy/giphy-react-native-sdk/commit/17dc5b6bf29406136841ea7d1180608e959945d1))
- [deps] Bump Android SDK version from 2.1.16 to 2.1.17 ([efe7d11](https://github.com/Giphy/giphy-react-native-sdk/commit/efe7d112827887d3bc31097d3266fd50dee5b745))
- [deps] Bump iOS SDK version from 2.1.20 to 2.1.21 ([e362e28](https://github.com/Giphy/giphy-react-native-sdk/commit/e362e2805b738861d07aaae07d5f54345a582d5a))

### Continuous Integration

- Update jdk version ([175f95f](https://github.com/Giphy/giphy-react-native-sdk/commit/175f95f0cddcb58605c4de26e4047a413e50246b))

# 1.7.0 (2022-03-09)

### Native SDKs

- Giphy Android SDK [v2.1.16](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.16)
- Giphy iOS SDK [v2.1.20](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.20)

### Performance Improvements

- [ios:giphy-video-view] Reuse a single video player across multiple clips ([8c4ea74](https://github.com/Giphy/giphy-react-native-sdk/commit/8c4ea747156e52e70347586c7068e1fb6791c1aa))

### Build System

- [deps] Bump iOS SDK version from 2.1.17 to 2.1.20 ([73807b0](https://github.com/Giphy/giphy-react-native-sdk/commit/73807b0e425c7f10fb2c22be9989dd4ad1396e82))

# 1.6.0 (2022-02-15)

### Native SDKs

- Giphy Android SDK [v2.1.16](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.16)
- Giphy iOS SDK [v2.1.17](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.17)

### Features

- [GiphyContent] Add the prop to specify content rating for the search results ([#58](https://github.com/Giphy/giphy-react-native-sdk/issues/58)) ([fe22af7](https://github.com/Giphy/giphy-react-native-sdk/commit/fe22af73b67a3b61ce9eeb9d2cd3b3aa58d5e174))

# 1.5.0 (2022-02-01)

### Native SDKs

- Giphy Android SDK [v2.1.16](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.16)
- Giphy iOS SDK [v2.1.17](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.17)

### Features

- **Deep Press Previews**. This new feature enables users to "deep press" on a piece of content in the grid and view a context menu, including various options such as select, more by `@user-name`, and remove from recents, which is only shown in the case the grid is populated with previously selected content. <br/><br/> While this feature applies to all content types in the GIPHY SDK, we were motivated to develop it specifically to enhance the experience for Clips (GIFs With Sound!), so that users may much more seamlessly experience video content without having to leave the context of the grid. <br/><br/> Whereas previously the only method of hearing a Clip was to tap on its silent preview in the grid, taking the user to the detail screen, users may now "deep press" on the preview to see and hear it in inline.

### Build System

- [deps] Bump Android SDK version from 2.1.14 to 2.1.16 ([2549c6f](https://github.com/Giphy/giphy-react-native-sdk/commit/2549c6f4e70adacc9f180e83064189d11f780d35))
- [deps] Bump iOS sdk version from 2.1.16 to 2.1.17 ([5335063](https://github.com/Giphy/giphy-react-native-sdk/commit/5335063ced08c4342abc5ca116c5f7835f110191))

# 1.4.1 (2022-01-18)

### Native SDKs

- Giphy Android SDK [v2.1.14](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.14)
- Giphy iOS SDK [v2.1.16](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.16)

### Bug Fixes

- [Android:GiphyDialog] Fix an issue where calling GiphyDialog.show() on an Android device could cause an error ([#52](https://github.com/Giphy/giphy-react-native-sdk/issues/52)) ([860387a](https://github.com/Giphy/giphy-react-native-sdk/commit/860387a90a5cfdfba28be535ca6e7d6dc546a2ac))

# 1.4.0 (2022-01-12)

### Native SDKs

- Giphy Android SDK [v2.1.14](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.14)
- Giphy iOS SDK [v2.1.16](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.16)

### Features

- [Android:GiphyMediaView] Add the showCheckeredBackground property ([#50](https://github.com/Giphy/giphy-react-native-sdk/issues/50)) ([e50103f](https://github.com/Giphy/giphy-react-native-sdk/commit/e50103fb97a9074419d6224215440aeca5143462))
- [Android:GiphySDK] Add the videoCacheMaxBytes property ([#49](https://github.com/Giphy/giphy-react-native-sdk/issues/49)) ([8406613](https://github.com/Giphy/giphy-react-native-sdk/commit/8406613d8e4f8332ad055a00daa137a66f2bcd79))

### Build System

- [core] Bumps Giphy Android SDK from [v2.1.12](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.12) to [v2.1.14](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.14)

# 1.3.0 (2021-12-08)

### Native SDKs

- Giphy Android SDK [v2.1.12](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.12)
- Giphy iOS SDK [v2.1.16](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.16)

### Bug Fixes

- [ios] Fix the issue with reference to self in async blocks ([ca9d444](https://github.com/Giphy/giphy-react-native-sdk/commit/ca9d4448b25c24ed7ffc644b1941fd62318fa8a9))

### Features

- [GiphyMediaView] Add an API to control play/pause states ([c3ec0e2](https://github.com/Giphy/giphy-react-native-sdk/commit/c3ec0e2d329eb36c2f223dea72b6ee5f9d0d0ecd))

# 1.2.0 (2021-12-01)

### Native SDKs

- Giphy Android SDK [v2.1.12](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.12)
- Giphy iOS SDK [v2.1.16](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.16)

### Bug Fixes

- [Android] Fix NativeEventEmitter warnings in RN 0.65 ([#43](https://github.com/Giphy/giphy-react-native-sdk/issues/43)) ([1a65090](https://github.com/Giphy/giphy-react-native-sdk/commit/1a65090))
- [Android:GiphyGridView] Fix issue with rendering the recent GIFs (#41) ([11fa2ce](https://github.com/Giphy/giphy-react-native-sdk/commit/11fa2ce))

### Features

- **Captions**! A Closed Captions control is now provided for the `.Clips` content type on both the detail "confirmation" screen as well as the `GiphyVideoView`

### Build System

- [core] Bumps Giphy Android SDK from [v2.1.7](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.7) to [v2.1.12](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.12)
- [core] Bumps Giphy iOS SDK from [v2.1.12](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.12) to [v.2.1.16](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.16)

# 1.1.1 (2021-10-06)

### Native SDKs

- Giphy Android SDK [v2.1.7](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.7)
- Giphy iOS SDK [v2.1.12](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.12)

### Bug Fixes

- [Android:GiphyGridView] Fix crash on `didLongPressCell` ([#33](https://github.com/Giphy/giphy-react-native-sdk/issues/33)) @M1ST4KE

# 1.1.0 (2021-09-09)

### Native SDKs

- Giphy Android SDK [v2.1.7](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.7)
- Giphy iOS SDK [v2.1.12](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.12)

### Bug Fixes

- Bumps scripts don't update lockfile ([bd4cc43](https://github.com/Giphy/giphy-react-native-sdk/commit/bd4cc4360fdd2183e23b74ddadb01cdf89112a8c))
- Issues where state saves references only to the props for the last component ([14b9236](https://github.com/Giphy/giphy-react-native-sdk/commit/14b9236535ad9f366be36744b06a7c74a54c8ca4))
- [GiphyVideoView] Typo ([edc62ae](https://github.com/Giphy/giphy-react-native-sdk/commit/edc62ae3f80f38fac1ec17e6d9d87f979370b35d))

### Features

- [GiphyVideoManager] This is a new module that allows to mute or pause all clips. For example, you can pause all clips when a user opens a modal.
- [GiphyGridView] Add `showCheckeredBackground` prop
- [GiphyVideoView] Add callback support for `onPlaybackStateChanged`, `onMute`, `onUnmute`, and `onError` events.
- [GiphyVideoView] Add `autoPlay` prop as a replacement for `playing` prop to avoid misuse of the component.
- [GiphyVideoView] Mark `playing` prop as deprecated.

### Build System

- [core] Bumps Giphy Android SDK from [v2.1.6](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.6) to [v2.1.7](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.7)
- [core] Bumps Giphy iOS SDK from [v2.1.11](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.11) to [v2.1.12](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.12)

# 1.0.3 (2021-08-26)

### Native SDKs

- Giphy Android SDK [v2.1.6](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.6)
- Giphy iOS SDK [v2.1.11](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.11)

### Bug Fixes

- [Android:GiphyVideoViewManager] Fix the issue with viewing multiple clips
- [Android:Utils] Fix app crashes due to absent rendition in media

### Build System

- [core] Bumps `Giphy Android SDK` from [v2.1.4](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.4) to [v2.1.6](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.6)
- [core] Bumps `Giphy iOS SDK` from [v2.1.10](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.10) to [v2.1.11](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.11)

# 1.0.2 (2021-08-19)

### Native SDKs

- Giphy Android SDK [v2.1.4](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.4)
- Giphy iOS SDK [v2.1.10](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.10)

### Bug Fixes

- [GiphyDialog] Fix launch error when `rootViewController` is `nil` ([#19](https://github.com/Giphy/giphy-react-native-sdk/issues/19)) ([81ff417](https://github.com/Giphy/giphy-react-native-sdk/commit/81ff417de548d775210fd2544ebb234cebeb80ec))

# 1.0.1 (2021-08-09)

### Native SDKs

- Giphy Android SDK [v2.1.4](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.4)
- Giphy iOS SDK [v2.1.10](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.10)

### Features

- [GiphySDK] Add metadata to the configuration method
- [LICENSE] Update to Apache-2.0 license

# 1.0.0 (2021-07-21)

### Native SDKs

- Giphy Android SDK [v2.1.3](https://github.com/Giphy/giphy-android-sdk/releases/tag/v2.1.3)
- Giphy iOS SDK [v2.1.9](https://github.com/Giphy/giphy-ios-sdk/releases/tag/v2.1.9)

### Features

- **Clips (GIFs with Sound!) is a brand new content type available in the SDK**
- [GiphyDialog] Add `clipsPreviewRenditionType` prop
- [GiphyGridView] Add `clipsPreviewRenditionType` and `renditionType` props

### Documentation

- [Docs] Add section for `GiphyVideoView`

### BREAKING CHANGES

- [GiphyDialog] Remove `useBlurredBackground` prop