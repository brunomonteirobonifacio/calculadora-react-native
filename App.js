import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, PaperProvider } from 'react-native-paper';

export default function App() {
  const [currentValue, setCurrentValue] = useState('');
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [expression, setExpression] = useState('');

  const operations = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => a / b,
  };

  const handleNumber = (val) => {
    setCurrentValue(currentValue + val);
  };

  const handleOperation = (op) => {
    if (currentValue === '' && previousValue === null) return;

    // Permite encadear operações (ex: 5 + 5 + ... calcula o primeiro 5+5)
    if (previousValue !== null && currentValue !== '') {
      const result = operations[operator](parseFloat(previousValue), parseFloat(currentValue));
      setPreviousValue(result.toString());
      setCurrentValue('');
      setOperator(op);
      setExpression(`${result} ${op}`);
    } else {
      setPreviousValue(currentValue || previousValue);
      setCurrentValue('');
      setOperator(op);
      setExpression(`${currentValue || previousValue} ${op}`);
    }
  };

  const calculate = () => {
    if (!operator || !previousValue || !currentValue) return;
    
    const result = operations[operator](parseFloat(previousValue), parseFloat(currentValue));
    setCurrentValue(result.toString());
    setPreviousValue(null);
    setOperator(null);
    setExpression('');
  };

  const buttonRows = [
    [
      {value: '7', onclick: () => handleNumber('7')},
      {value: '8', onclick: () => handleNumber('8')},
      {value: '9', onclick: () => handleNumber('9')},
      {value: '/', onclick: () => handleOperation('/')},
    ],
    [
      {value: '4', onclick: () => handleNumber('4')},
      {value: '5', onclick: () => handleNumber('5')},
      {value: '6', onclick: () => handleNumber('6')},
      {value: '*', onclick: () => handleOperation('*')},
    ],
    [
      {value: '1', onclick: () => handleNumber('1')},
      {value: '2', onclick: () => handleNumber('2')},
      {value: '3', onclick: () => handleNumber('3')},
      {value: '-', onclick: () => handleOperation('-')},
    ],
    [
      {value: '0', onclick: () => handleNumber('0')},
      {value: '.', onclick: () => handleNumber('.')},
      {value: '=', onclick: () => calculate()},
      {value: '+', onclick: () => handleOperation('+')},
    ]
  ];

  return (
    <PaperProvider>
      <View style={styles.container}>
        <View style={styles.expressionViewer}>
          <Text style={{fontSize: 20, color: 'gray'}}>{expression}</Text>
          <Text style={{fontSize: 50}}>{currentValue}</Text>
        </View>
        <View style={styles.keyboardContainer}>
          {buttonRows.map((row, rowId) => 
            <View key={'row' + rowId} style={styles.buttonRow}>
            {row.map((button, buttonId) =>
              <Button key={'btn' + buttonId} mode='contained' style={styles.button} onPress={button.onclick}>
                <Text style={{ fontSize: 30 }}>{button.value}</Text>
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
    height: '50%',
    width: '100%',
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    paddingBottom: 20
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
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center'
  }
});