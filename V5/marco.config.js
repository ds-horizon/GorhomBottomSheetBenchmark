module.exports = {
  android: {
    packageName: 'com.gorhombottomsheetbenchmark', // Update if your package name is different
    outputPath: './marco-reports/android',
    dataDir: [
      { path: './marco-reports/android/log_realDevice.json', reportName: 'realDevice' },
      { path: './marco-reports/android/log_emulator.json', reportName: 'emulator' },
    ],
    port: '8080',
  },
  ios: {
    packageName: 'org.reactjs.native.example.GorhomBottomSheetBenchmark', // Update if your package name is different
    outputPath: './marco-reports/ios',
    dataDir: [{
      path: './marco-reports/ios/log_simulator.json',
      reportName: 'ios_Simulator',
    }],
    port: '8080',
  }
};
