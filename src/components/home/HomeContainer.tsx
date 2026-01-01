import React from 'react';
import { Image, ImageStyle, StyleSheet, View, ViewStyle } from 'react-native';
import { BottomPanel } from './BottomPanel';
import { HouseIllustration } from './HouseIllustration';

/**
 * Componente responsável pelo container principal e empilhamento dos elementos.
 * Mantém position: relative para permitir o posicionamento do Rectangle 364.
 *
 * Nota técnica: O Rectangle 364 usa position: absolute pois precisa ocupar
 * toda a largura e sobrepor outros elementos. Esta é a única exceção necessária
 * para manter o layout original.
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
