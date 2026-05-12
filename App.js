import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, PaperProvider } from 'react-native-paper';

export default function App() {
  const [result, setResult] = useState('')

  const buttonRows = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0']
  ]

  const concatToExpression = (value) => setResult(result + value)

  return (
    <PaperProvider>
      <View style={styles.container}>
        <View style={styles.expressionViewer}>
          <Text style={{fontSize: 50}}>{result}</Text>
        </View>
        <View style={styles.keyboardContainer}>
          {buttonRows.map((row, rowId) => 
            <View key={'row' + rowId} style={styles.buttonRow}>
            {row.map((value, buttonId) =>
              <Button key={'btn' + buttonId} mode='contained' style={styles.button} onPress={() => concatToExpression(value)}>
                <Text style={{
                  fontSize: 30
                }}>{value}</Text>
              </Button>
            )}
            </View>
          )}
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
    padding: 15
  },
  expressionViewer: {
    alignItems: 'end',
    height: '50%',
    width: '100%',
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  keyboardContainer: {
    flex: 1,
    width: '100%',
    height: '50%',
    alignItems: 'center'
  },
  buttonRow: {
    display: 'flex',
    flexDirection: 'row',
    padding: 8,
    columnGap: 8
  },
  button: {
    height: 80,
    width: 80,
    borderRadius: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  }
});
