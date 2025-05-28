import React, {forwardRef} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {BottomSheetModal, BottomSheetView} from '@gorhom/bottom-sheet';

export const SimpleBottomSheet = forwardRef<BottomSheetModal>((_, ref) => {
  return (
    <BottomSheetModal
      ref={ref}
      index={0}
      snapPoints={['50%']}
      enablePanDownToClose>
      <BottomSheetView style={styles.contentContainer}>
        <Text style={styles.title}>Simple Bottom Sheet</Text>
        <Text style={styles.description}>
          This is a simple bottom sheet with minimal content for benchmarking.
        </Text>
      </BottomSheetView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
  },
});
