// import React, { useCallback, useRef, useState, useEffect } from 'react';
// import { View, StyleSheet, Button, Text } from 'react-native';
// import { GestureHandlerRootView } from 'react-native-gesture-handler';
// import { BottomSheetModal, BottomSheetModalProvider } from '@gorhom/bottom-sheet';
// import {PerformanceTracker} from '@d11/marco';
// import {SimpleBottomSheet} from "./src/components/SimpleBottomSheet.tsx";
// import {ComplexBottomSheet} from "./src/components/ComplexBottomSheet.tsx";
//
// // Get the version from package.json
// const BOTTOM_SHEET_VERSION = require('@gorhom/bottom-sheet/package.json').version;
//
// PerformanceTracker.configure({
//   persistToFile: true,
// });
//
// const App = () => {
//   const simpleSheetRef = useRef<BottomSheetModal>(null);
//   const complexSheetRef = useRef<BottomSheetModal>(null);
//   const [showSimpleSheet, setShowSimpleSheet] = useState(false);
//   const [showComplexSheet, setShowComplexSheet] = useState(false);
//
//   const handleSimpleSheetDismiss = useCallback(() => {
//     setShowSimpleSheet(false);
//   }, []);
//
//   const handleComplexSheetDismiss = useCallback(() => {
//     setShowComplexSheet(false);
//   }, []);
//
//   useEffect(() => {
//     if (showSimpleSheet && simpleSheetRef.current) {
//       simpleSheetRef.current.present();
//     }
//   }, [showSimpleSheet]);
//
//   useEffect(() => {
//     if (showComplexSheet && complexSheetRef.current) {
//       complexSheetRef.current.present();
//     }
//   }, [showComplexSheet]);
//
//   const handleSimpleSheetPress = useCallback(() => {
//     PerformanceTracker.track('start_time', Date.now());
//     setShowSimpleSheet(true);
//   }, []);
//
//   const handleComplexSheetPress = useCallback(() => {
//     PerformanceTracker.track('start_time_complex', Date.now());
//     setShowComplexSheet(true);
//   }, []);
//
//   return (
//     <GestureHandlerRootView style={styles.container}>
//       <BottomSheetModalProvider>
//         <View style={styles.buttonContainer}>
//           <Text style={styles.versionText}>
//             Bottom Sheet Version
//           </Text>
//           <Button
//             onPress={handleSimpleSheetPress}
//             title="Open Simple Sheet"
//             color="black"
//           />
//           <View style={styles.buttonSpacer} />
//           <Button
//             onPress={handleComplexSheetPress}
//             title="Open Complex Sheet"
//             color="black"
//           />
//         </View>
//         {showSimpleSheet && (
//           <SimpleBottomSheet
//             ref={simpleSheetRef}
//             onDismiss={handleSimpleSheetDismiss}
//           />
//         )}
//         {showComplexSheet && (
//           <ComplexBottomSheet
//             ref={complexSheetRef}
//             onDismiss={handleComplexSheetDismiss}
//           />
//         )}
//       </BottomSheetModalProvider>
//     </GestureHandlerRootView>
//   );
// };
//
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 24,
//     justifyContent: 'center',
//     backgroundColor: 'grey',
//   },
//   buttonContainer: {
//     width: '100%',
//   },
//   buttonSpacer: {
//     height: 16,
//   },
//   versionText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 16,
//     textAlign: 'center',
//     color: 'white',
//   },
// });
//
// export default App;

import React, { useCallback, useMemo, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import {PerformanceTracker} from "@d11/marco";

PerformanceTracker.configure({
  persistToFile: true,
});
const App = () => {
  // ref
  const bottomSheetRef = useRef<BottomSheet>(null);

  // callbacks
  const handleSheetChanges = useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  // renders
  return (
      <GestureHandlerRootView style={styles.container}>
        <BottomSheet
            ref={bottomSheetRef}
            onChange={handleSheetChanges}
        >
          <BottomSheetView style={styles.contentContainer}>
            <PerformanceTracker tagName={'Load_Time'} style={styles.container}>
            <Text>Awesome 🎉</Text>
              </PerformanceTracker>
          </BottomSheetView>
        </BottomSheet>
      </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'grey',
  },
  contentContainer: {
    flex: 1,
    padding: 36,
    alignItems: 'center',
  },
});

export default App;
