# Gorhom BottomSheet Benchmark
Bottom sheets are commonly used in modern mobile UIs. Delays in their rendering can impact perceived app performance and user experience. This benchmark provides clear data on startup rendering differences between v4 and v5 of the library.  
**This repo benchmarks the load time performance of [`@gorhom/bottom-sheet`](https://github.com/gorhom/react-native-bottom-sheet) across versions using the [Marco](https://github.com/mrousavy/marco) performance tool.**


## Benchmarking Metrics 📊
- **Load Time**: Measures time from app cold start (marker_start) to the completion of BottomSheet rendering (marker_end).

   <img src="./assets/diagram.png" alt="App Demo" width="400" />
  
- App Demo 

   <img src="./assets/app/app.gif" alt="App Demo" width="270" />

## Summary of Result
BottomSheet v5 shows notable performance improvements over v4:
- Android (Low-End Device): 350 ms → 290 ms (~17% faster)
- iOS Simulator: 611.4 ms → 92.7 ms (~85% faster)

## About the Benchmarking Process 📝

We are using the [**Marco**](https://marco.dreamsportslabs.com/) tool to mark events and CLI tools provided by Marco to visualize the results.

<details>
<summary>📱 Device Details</summary>

These benchmarks were conducted on:

### 🤖 Android (Real Device)
- **Device:** Realme C35 (Low-end)
- **OS:** Android 13
- **RAM:** 4 GB

### 🍏 iOS (Simulator)
- **Device:** iPhone 16 Pro
- **OS Version:** iOS 18.3

</details>

##  BottomSheet Load Time on App Launch
1. **Initial Marker – App Start (T0):**
    - The T0 marker is recorded on the native side during onCreate on Android and app startup on iOS.
    - This is injected via PerformanceTracker.track() in native code:
      - Android [MainApplication.kt](https://github.com/dream-sports-labs/GorhomBottomSheetBenchmark/blob/main/V5/android/app/src/main/java/com/gorhombottomsheetbenchmark/MainApplication.kt) 
      - iOS [AppDelegate.swift](https://github.com/dream-sports-labs/GorhomBottomSheetBenchmark/blob/main/V5/ios/GorhomBottomSheetBenchmark/AppDelegate.swift)

2. **Final Marker – BottomSheet Fully Rendered (T1):**
    - T1 is logged once the initial content on bottomsheet finishes rendering.
    - We wrap the initial bottomsheet content using Marco's [PerformanceTracker](https://marco.dreamsportslabs.com/api/tracking-screen/) component.
    - Code [reference](https://github.com/dream-sports-labs/GorhomBottomSheetBenchmark/blob/main/V5/App.tsx)

## Results

| Version | Gorhom BottomSheet Version   | Android Low-End (LoadTime) | iosSimulator (LoadTime) |
| ------- | ---------------------------- |----------------------------|-------------------------|
| V4      | `@gorhom/bottom-sheet@4.4.5` | **350 ms**                 | **611.4 ms**            |
| V5      | `@gorhom/bottom-sheet@5.0.0` | **290 ms**                 | **92.7 ms**             |

🔗 **Live Benchmark Results:** [Click here](https://dream-sports-labs.github.io/GorhomBottomSheetBenchmark/)

## Marco Reports Screenshots
<img src="/assets/benchmarks/android/android_realDevice_iteration.png" alt="android_realDevice_iteration" width="600"/>

<img src="/assets/benchmarks/android/android_realDevice_mean.png" alt="android_realDevice_mean" width="600"/>

<details> <summary>Click to view android emulator eports</summary>
<img src="/assets/benchmarks/android/android_emulator.png" alt="android_emulator" width="600"/>
</details>

<details> 
<summary>Click to view ios simulator reports</summary>
<img src="/assets/benchmarks/ios/ios_simulator.png" alt="ios_simulator" width="600"/> 
</details>


<details> 
<summary>Setup</summary>
### Prerequisites

1. [React Native Environment Setup](https://reactnative.dev/docs/next/environment-setup)
2. [Maestro Setup](https://maestro.mobile.dev/)
   - To check if Maestro is installed on your system, run command:
   ```sh
   maestro --version
   ```
### Project Structure

```
GorhomBottomSheetBenchmark/
├── V4/                        # App using @gorhom/bottom-sheet v4.x
├── V5/                        # App using @gorhom/bottom-sheet v5.x
├── marco-reports/            # Output directory for Marco benchmark results
├── .marco/ or marco.config.js # Marco configuration for running/comparing
├── package.json
├── yarn.lock
└── ...
```
### Clone & Install
```
git clone https://github.com/dream-sports-labs/GorhomBottomSheetBenchmark.git
cd GorhomBottomSheetBenchmark
yarn install
```

#### 📦 Install Dependencies Per App
Each app is a standalone React Native app with different versions of gorhom/bottomsheet. Run the following for each:
```
cd V4
yarn install
cd ios
pod install
cd ../..
```

Repeat for V5 and other version if present.
---

### 🚀 Run the App

### iOS

```
cd V4
yarn ios
```

### Android

```
yarn android
```

---

## 🧪 Run Benchmark Test

Each app has its own test script `maestro/AndroidScript/webview_test.yml`.

```
cd V4
maestro test maestro/AndroidScript/simple-benchmark.yml  # for Android
maestro test maestro/iosScript/simple-benchmark.yml  # for iOS

```

---

## 📈 View Results
### Generate and Visualize Report

A configuration file, `marco.config.js`, contains default paths to store reports. We can configure them based on our needs.

```sh
yarn marco generate --platform android
```

```sh
yarn marco visualize --platform android
```

This will open up a dashboard where we can select events to analyse data.

Move or copy the reports to the root directory `/marco-reports` folder for comparison.

---
</details>
