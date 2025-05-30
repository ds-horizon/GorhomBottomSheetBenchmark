import React, {forwardRef, useCallback, useMemo, useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {BottomSheetFlatList, BottomSheetModal} from '@gorhom/bottom-sheet';
import {PerformanceTracker} from "@d11/marco";

interface ComplexBottomSheetProps {
  onDismiss: () => void;
}

export const ComplexBottomSheet = forwardRef<BottomSheetModal, ComplexBottomSheetProps>(({ onDismiss }, ref) => {
  // useEffect(() => {
  //   PerformanceTracker.track('complex_sheet_load_end', Date.now());
  // }, []);

  const data = useMemo(
    () =>
      Array(50)
        .fill(0)
        .map((_, index) => `index-${index}`),
    []
  );

  const renderItem = useCallback(
    ({item}: {item: string}) => (
      <View style={styles.itemContainer}>
        <Text>{item}</Text>
      </View>
    ),
    []
  );

  const renderHeader = useCallback(() => (
    <Text style={styles.title}>Complex Bottom Sheet</Text>
  ), []);

  return (
    <PerformanceTracker tagName={'Load_Time_Complex'} style={styles.container}>
      <BottomSheetModal
        ref={ref}
        index={1}
        snapPoints={["25%", "50%", "90%"]}
        enablePanDownToClose
        onDismiss={onDismiss}>
        <BottomSheetFlatList
          data={data}
          keyExtractor={(i) => i}
          renderItem={renderItem}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.listContentContainer}
        />
      </BottomSheetModal>
    </PerformanceTracker>
  );
});

const styles = StyleSheet.create({
  container:{
    flex: 1,
  },
  listContentContainer: {
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  itemContainer: {
    padding: 16,
    marginVertical: 8,
    backgroundColor: "#eee",
    borderRadius: 8,
  },
});
