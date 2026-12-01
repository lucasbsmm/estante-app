import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { criarLivro, atualizarLivro, mensagemDeErro } from '../services/api';
import { STATUS, cores } from '../tema';

export default function FormLivro({ route, navigation }) {
  const livroEditado = route.params?.livro;

  const [titulo, setTitulo] = useState(livroEditado?.titulo ?? '');
  const [autor, setAutor] = useState(livroEditado?.autor ?? '');
  const [genero, setGenero] = useState(livroEditado?.genero ?? '');
  const [status, setStatus] = useState(livroEditado?.status ?? 'quero_ler');
  const [nota, setNota] = useState(livroEditado?.nota ?? 0);
  const [salvando, setSalvando] = useState(false);

  async function salvar() {
    if (!titulo.trim() || !autor.trim()) {
      Alert.alert('Campos obrigatórios', 'Preencha o título e o autor.');
      return;
    }

    const dados = { titulo, autor, genero, status, nota };
    setSalvando(true);
    try {
      if (livroEditado) {
        await atualizarLivro(livroEditado._id, dados);
      } else {
        await criarLivro(dados);
      }
      navigation.goBack();
    } catch (err) {
      Alert.alert('Erro ao salvar', mensagemDeErro(err));
    } finally {
      setSalvando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={estilos.container} keyboardShouldPersistTaps="handled">
        <Text style={estilos.rotulo}>Título</Text>
        <TextInput
          style={estilos.campo}
          value={titulo}
          onChangeText={setTitulo}
          placeholder="Ex: Dom Casmurro"
          placeholderTextColor={cores.tintaSuave}
        />

        <Text style={estilos.rotulo}>Autor</Text>
        <TextInput
          style={estilos.campo}
          value={autor}
          onChangeText={setAutor}
          placeholder="Ex: Machado de Assis"
          placeholderTextColor={cores.tintaSuave}
        />

        <Text style={estilos.rotulo}>Gênero</Text>
        <TextInput
          style={estilos.campo}
          value={genero}
          onChangeText={setGenero}
          placeholder="Ex: Romance"
          placeholderTextColor={cores.tintaSuave}
        />

        <Text style={estilos.rotulo}>Situação</Text>
        <View style={estilos.linha}>
          {STATUS.map((op) => {
            const ativo = status === op.valor;
            return (
              <TouchableOpacity
                key={op.valor}
                style={[
                  estilos.opcao,
                  ativo && { backgroundColor: op.cor, borderColor: op.cor },
                ]}
                onPress={() => setStatus(op.valor)}
              >
                <Text style={[estilos.opcaoTexto, ativo && { color: '#fff', fontWeight: '600' }]}>
                  {op.rotulo}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={estilos.rotulo}>Nota</Text>
        <View style={estilos.linha}>
          {[1, 2, 3, 4, 5].map((n) => (
            <TouchableOpacity
              key={n}
              onPress={() => setNota(nota === n ? 0 : n)}
              hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}
            >
              <Text style={[estilos.estrela, n <= nota && estilos.estrelaCheia]}>
                {n <= nota ? '★' : '☆'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[estilos.botaoSalvar, salvando && { opacity: 0.6 }]}
          onPress={salvar}
          disabled={salvando}
        >
          <Text style={estilos.botaoSalvarTexto}>
            {salvando ? 'Salvando...' : livroEditado ? 'Salvar alterações' : 'Adicionar à estante'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const estilos = StyleSheet.create({
  container: { padding: 20 },
  rotulo: { fontSize: 14, fontWeight: '600', color: cores.tinta, marginTop: 18, marginBottom: 6 },
  campo: {
    backgroundColor: cores.papel,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 16,
    color: cores.tinta,
  },
  linha: { flexDirection: 'row', gap: 8 },
  opcao: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.papel,
  },
  opcaoTexto: { color: cores.tinta, fontSize: 14 },
  estrela: { fontSize: 34, color: cores.borda },
  estrelaCheia: { color: '#C98A1B' },
  botaoSalvar: {
    backgroundColor: cores.petroleo,
    borderRadius: 6,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 32,
  },
  botaoSalvarTexto: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
