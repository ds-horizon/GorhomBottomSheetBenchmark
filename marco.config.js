module.exports = {
  android: {
    packageName: 'com.gorhombottomsheetbenchmark', // Update if your package name is different
    outputPath: './marco-reports/V5',
    dataDir: [
      { path: './marco-reports/android/V4/simple_log_real_device.json', reportName: 'realDevice_V4' },
      { path: './marco-reports/android/V4/log_emulator.json', reportName: 'emulator_V4' },
      { path: './marco-reports/android/V5/log_realDevice.json', reportName: 'realDevice_V5' },
      { path: './marco-reports/android/V5/log_emulator.json', reportName: 'emulator_V5' },
    ],
    port: '8080',
  },
  ios: {
    packageName: 'org.reactjs.native.example.NavigationBenchmark', // Update if your package name is different
    outputPath: './marco-reports/ios',
    dataDir: [{
      path: './marco-reports/ios/js_log.json',
      reportName: 'ios_JSStackNavigation'
    },
      {
        path: './marco-reports/ios/native_log.json',
        reportName: 'ios_NativeStackNavigation'
      }],
    port: '8080',
  }
};
