import React, { useCallback, useRef } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModal, BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { SimpleBottomSheet } from './src/components/SimpleBottomSheet';
import { ComplexBottomSheet } from './src/components/ComplexBottomSheet';

const App = () => {
  // refs
  const simpleSheetRef = useRef<BottomSheetModal>(null);
  const complexSheetRef = useRef<BottomSheetModal>(null);

  // callbacks
  const handleSimpleSheetPress = useCallback(() => {
    simpleSheetRef.current?.present();
  }, []);

  const handleComplexSheetPress = useCallback(() => {
    complexSheetRef.current?.present();
  }, []);

  return (
    <GestureHandlerRootView style={styles.container}>
      <BottomSheetModalProvider>
        <View style={styles.buttonContainer}>
          <Button
            onPress={handleSimpleSheetPress}
            title="Open Simple Sheet"
            color="black"
          />
          <View style={styles.buttonSpacer} />
          <Button
            onPress={handleComplexSheetPress}
            title="Open Complex Sheet"
            color="black"
          />
        </View>
        <SimpleBottomSheet ref={simpleSheetRef} />
        <ComplexBottomSheet ref={complexSheetRef} />
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: 'grey',
  },
  buttonContainer: {
    width: '100%',
  },
  buttonSpacer: {
    height: 16,
  },
});

export default App;
