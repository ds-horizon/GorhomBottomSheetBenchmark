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
