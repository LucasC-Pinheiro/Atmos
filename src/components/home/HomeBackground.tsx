import React from 'react';
import { Image, ImageBackground, ImageStyle, StyleSheet, ViewStyle } from 'react-native';

interface HomeBackgroundProps {
  children: React.ReactNode;
}

/**
 * Component responsible for the main Home background.
 * Contains only the ImageBackground without additional logic.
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
      <Image
        source={require('../../assets/images/ui/LinearGradient.png')}
        style={styles.linearGradientOverlay}
      />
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
  linearGradientOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 180,
    left: 0,
  } as ImageStyle,
});

