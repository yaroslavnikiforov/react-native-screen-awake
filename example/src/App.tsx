import { View, StyleSheet, Button } from 'react-native';
import { activate, deactivate } from '@strollerapp/react-native-screen-awake';

export default function App() {
  return (
    <View style={styles.container}>
      <Button onPress={() => activate()} title="Activate" />

      <Button onPress={() => deactivate()} title="Deactivate" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
