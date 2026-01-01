import React from 'react';
import { Image, ImageStyle, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';

/**
 * Component responsible only for the floating action button (FAB).
 * Position exactly equal to the original.
 * Prepared for future use with navigation.
 */
export function FabAddCity() {
  return (
    <TouchableOpacity style={styles.fab}>
      <Image
        source={require('../../assets/images/ui/Property 1=Variant2.png')}
        style={styles.imageButton}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  imageButton: {
    width: 104,
    height: 104,
    resizeMode: 'contain',
  } as ImageStyle,
});
