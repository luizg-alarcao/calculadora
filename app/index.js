import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Calculadora() {
  const [valor, setValor] = useState('');

  function handlePress(v) {
    setValor((prev) => prev + v);
  }

  function limpar() {
    setValor('');
  }

  function apagar() {
    setValor((prev) => prev.slice(0, -1));
  }

  function calcular() {
    try {
      setValor(eval(valor).toString());
    } catch {
      setValor('Erro');
    }
  }

  const botoes = [
    ['C', '⌫', '/', '*'],
    ['7', '8', '9', '-'],
    ['4', '5', '6', '+'],
    ['1', '2', '3', '='],
    ['0', '.']
  ];

  return (
    <View style={styles.container}>
      <View style={styles.calculadora}>
        
        <Text style={styles.display}>{valor || '0'}</Text>

        {botoes.map((linha, i) => (
          <View key={i} style={styles.linha}>
            {linha.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.botao,
                  item === '=' && styles.botaoIgual,
                  ['/', '*', '-', '+'].includes(item) && styles.operador
                ]}
                onPress={() => {
                  if (item === 'C') limpar();
                  else if (item === '⌫') apagar();
                  else if (item === '=') calcular();
                  else handlePress(item);
                }}
              >
                <Text style={styles.texto}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    justifyContent: 'center',
    alignItems: 'center'
  },

  calculadora: {
    width: 350,
    backgroundColor: '#2d2d2d',
    padding: 15,
    borderRadius: 10
  },

  display: {
    height: 80,
    backgroundColor: '#000',
    color: '#0f0',
    fontSize: 36,
    textAlign: 'right',
    padding: 15,
    marginBottom: 10,
    borderRadius: 5
  },

  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8
  },

  botao: {
    flex: 1,
    height: 60,
    backgroundColor: '#3a3a3a',
    marginHorizontal: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5
  },

  operador: {
    backgroundColor: '#ff9500'
  },

  botaoIgual: {
    backgroundColor: '#007aff'
  },

  texto: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold'
  }
});