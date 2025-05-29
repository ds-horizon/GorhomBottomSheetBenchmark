import React, {forwardRef} from 'react';
import {StyleSheet, Text} from 'react-native';
import {BottomSheetModal, BottomSheetView} from '@gorhom/bottom-sheet';
import {PerformanceTracker} from "@d11/marco";

interface SimpleBottomSheetProps {
  onDismiss: () => void;
}

export const SimpleBottomSheet = forwardRef<BottomSheetModal, SimpleBottomSheetProps>(({ onDismiss }, ref) => {
  // useEffect(() => {
  //   PerformanceTracker.track('simple_sheet_load_end', Date.now());
  // }, []);

  return (
    <PerformanceTracker tagName={'Load_Time_Simple'} style={styles.container}>
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={['50%']}
        enablePanDownToClose
        onDismiss={onDismiss}>
        <BottomSheetView style={styles.contentContainer}>
          <Text style={styles.title}>Simple Bottom Sheet</Text>
          <Text style={styles.description}>
            This is a simple bottom sheet with minimal content for benchmarking.
          </Text>
        </BottomSheetView>
      </BottomSheetModal>
    </PerformanceTracker>
  );
});

const styles = StyleSheet.create({
  container:{
    flex: 1,
    alignItems: 'center',
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    padding: 24,
    borderColor:'redr'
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
