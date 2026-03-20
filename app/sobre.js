import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Sobre() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Calculadora feita por Luiz Gustavo</Text>
      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}