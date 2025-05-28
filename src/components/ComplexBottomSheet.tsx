import React, {forwardRef, useCallback, useMemo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {BottomSheetFlatList, BottomSheetModal} from '@gorhom/bottom-sheet';

export const ComplexBottomSheet = forwardRef<BottomSheetModal>((_, ref) => {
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
    <BottomSheetModal
      ref={ref}
      index={1}
      snapPoints={["25%", "50%", "90%"]}
      enablePanDownToClose>
      <BottomSheetFlatList
        data={data}
        keyExtractor={(i) => i}
        renderItem={renderItem}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContentContainer}
      />
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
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
