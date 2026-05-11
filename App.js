import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Button, PaperProvider } from 'react-native-paper';

export default function App() {
  return (
    <PaperProvider>
      <View style={styles.container}>
        {/* <View style={styles.expressionViewer}> */}
          <Text style={styles.expressionViewer}>Aa</Text>
        {/* </View> */}
        <View style={styles.buttonRow}>
          <Button mode='contained'>7</Button>
          <Button mode='contained'>8</Button>
          <Button mode='contained'>9</Button>
        </View>
        <View style={styles.buttonRow}>
          <Button mode='contained'>4</Button>
          <Button mode='contained'>5</Button>
          <Button mode='contained'>6</Button>
        </View>
        <View style={styles.buttonRow}>
          <Button mode='contained'>1</Button>
          <Button mode='contained'>2</Button>
          <Button mode='contained'>3</Button>
        </View>
        <View style={styles.buttonRow}>
          <Button mode='contained'>0</Button>
        </View>
        <StatusBar style="auto" />
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 30
  },
  expressionViewer: {
    alignItems: 'end'
  },
  buttonRow: {
    display: 'flex',
    flexDirection: 'row',
    fontSize: 30
  }
});
