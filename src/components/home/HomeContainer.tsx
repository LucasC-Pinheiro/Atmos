import React from 'react';
import { Image, ImageStyle, StyleSheet, View, ViewStyle } from 'react-native';
import { BottomPanel } from './BottomPanel';
import { HouseIllustration } from './HouseIllustration';

/**
 * Component responsible for the main container and element stacking.
 * Maintains position: relative to allow positioning of Rectangle 364.
 *
 * Technical note: Rectangle 364 uses position: absolute as it needs to occupy
 * the entire width and overlay other elements. This is the only necessary exception
 * to maintain the original layout.
 */
export function HomeContainer() {
  return (
    <View style={styles.containerImg}>
      <Image
        source={require('../../assets/images/ui/Rectangle 364.png')}
        style={styles.imageRectangle}
      />

      <HouseIllustration />

      <BottomPanel />
    </View>
  );
}

const styles = StyleSheet.create({
  containerImg: {
    flex: 1,
    position: 'relative',
    justifyContent: 'flex-end',
  } as ViewStyle,
  imageRectangle: {
    position: 'absolute',
    width: '100%',
  } as ImageStyle,
});
