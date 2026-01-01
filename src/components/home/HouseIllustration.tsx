import React from 'react';
import { ImageBackground, StyleSheet, ViewStyle } from 'react-native';

/**
 * Componente responsável apenas pela ilustração da casa.
 * Mantém centralização, altura e margem idênticas ao original.
 */
export function HouseIllustration() {
  return (
    <ImageBackground
      source={require('../../assets/images/illustrations/house/House.png')}
      style={styles.imageHouse}
      resizeMode="contain"
    />
  );
}

const styles = StyleSheet.create({
  imageHouse: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 300,
    alignSelf: 'center',
    marginBottom: 50,
  } as ViewStyle,
});
