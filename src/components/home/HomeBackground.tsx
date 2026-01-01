import React from 'react';
import { ImageBackground, StyleSheet, ViewStyle } from 'react-native';

interface HomeBackgroundProps {
  children: React.ReactNode;
}

/**
 * Componente responsável pelo background principal da Home.
 * Contém apenas o ImageBackground sem lógica adicional.
 */
export function HomeBackground({ children }: HomeBackgroundProps) {
  return (
    <ImageBackground
      source={{
        uri: 'https://i.pinimg.com/736x/0d/eb/9e/0deb9ef5f3dbc8c00422889d8eb32062.jpg',
      }}
      style={styles.background}
      resizeMode="cover"
    >
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  } as ViewStyle,
});
