import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { HomeBackground } from '../components/home/HomeBackground';
import { HomeContainer } from '../components/home/HomeContainer';

/**
 * Tela principal (Home) - Refatorada com componentes isolados.
 * 
 * Esta tela agora apenas compõe os componentes da home, sem conter
 * lógica visual, estilos ou assets diretamente.
 */
export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <HomeBackground>
        <HomeContainer />
      </HomeBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});
