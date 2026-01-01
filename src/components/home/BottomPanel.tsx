import React from 'react';
import { ImageBackground, StyleSheet, ViewStyle } from 'react-native';
import { FabAddCity } from './FabAddCity';

/**
 * Componente responsável pelo painel inferior (Subtract.png).
 * Mantém exatamente a mesma posição visual do original.
 * 
 * Nota técnica: O Subtract.png é usado como ImageBackground para permitir
 * que o FAB seja posicionado dentro dele. O layout usa flexbox para
 * centralizar o conteúdo sem precisar de position: absolute.
 */
export function BottomPanel() {
  return (
    <ImageBackground
      source={require('../../assets/images/ui/Subtract.png')}
      style={styles.subtractContainer}
      resizeMode="contain"
    >
      <FabAddCity />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  subtractContainer: {
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
});
