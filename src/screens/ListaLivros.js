import { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { listarLivros, excluirLivro, mensagemDeErro } from '../services/api';
import { STATUS, cores, infoStatus } from '../tema';

function estrelas(nota) {
  return '★'.repeat(nota) + '☆'.repeat(5 - nota);
}

export default function ListaLivros({ navigation }) {
  const [livros, setLivros] = useState([]);
  const [filtro, setFiltro] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);

  const carregar = useCallback(async () => {
    try {
      setLivros(await listarLivros(filtro));
    } catch (err) {
      Alert.alert('Erro ao carregar', mensagemDeErro(err));
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, [filtro]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  function pedirExclusao(livro) {
    Alert.alert('Excluir livro', `Deseja remover "${livro.titulo}" da estante?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await excluirLivro(livro._id);
            setLivros((atual) => atual.filter((l) => l._id !== livro._id));
          } catch (err) {
            Alert.alert('Erro ao excluir', mensagemDeErro(err));
          }
        },
      },
    ]);
  }

  function renderLivro({ item }) {
    const status = infoStatus(item.status);
    return (
      <TouchableOpacity
        style={estilos.livro}
        activeOpacity={0.7}
        onPress={() => navigation.navigate('Form', { livro: item })}
      >
        <View style={[estilos.lombada, { backgroundColor: status.cor }]} />
        <View style={estilos.livroCorpo}>
          <Text style={estilos.titulo} numberOfLines={2}>
            {item.titulo}
          </Text>
          <Text style={estilos.autor}>{item.autor}</Text>
          <View style={estilos.rodape}>
            <Text style={[estilos.status, { color: status.cor }]}>{status.rotulo}</Text>
            {item.nota > 0 && <Text style={estilos.nota}>{estrelas(item.nota)}</Text>}
            {!!item.genero && <Text style={estilos.genero}>{item.genero}</Text>}
          </View>
        </View>
        <TouchableOpacity
          style={estilos.botaoExcluir}
          onPress={() => pedirExclusao(item)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={estilos.textoExcluir}>Excluir</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  }

  return (
    <View style={estilos.container}>
      <View style={estilos.filtros}>
        {[{ valor: null, rotulo: 'Todos' }, ...STATUS].map((op) => {
          const ativo = filtro === op.valor;
          return (
            <TouchableOpacity
              key={op.rotulo}
              style={[estilos.filtro, ativo && estilos.filtroAtivo]}
              onPress={() => setFiltro(op.valor)}
            >
              <Text style={[estilos.filtroTexto, ativo && estilos.filtroTextoAtivo]}>
                {op.rotulo}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {carregando ? (
        <ActivityIndicator style={{ marginTop: 40 }} size="large" color={cores.petroleo} />
      ) : (
        <FlatList
          data={livros}
          keyExtractor={(l) => l._id}
          renderItem={renderLivro}
          contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={() => {
                setAtualizando(true);
                carregar();
              }}
            />
          }
          ListEmptyComponent={
            <Text style={estilos.vazio}>
              {filtro
                ? 'Nenhum livro nessa categoria.'
                : 'Sua estante está vazia. Toque em "Adicionar livro" para começar.'}
            </Text>
          }
        />
      )}

      <TouchableOpacity style={estilos.botaoNovo} onPress={() => navigation.navigate('Form')}>
        <Text style={estilos.botaoNovoTexto}>Adicionar livro</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1 },
  filtros: { flexDirection: 'row', paddingHorizontal: 16, paddingTop: 14, gap: 8 },
  filtro: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.papel,
  },
  filtroAtivo: { backgroundColor: cores.petroleo, borderColor: cores.petroleo },
  filtroTexto: { color: cores.tinta, fontSize: 14 },
  filtroTextoAtivo: { color: '#fff', fontWeight: '600' },
  livro: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.papel,
    borderRadius: 6,
    marginBottom: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: cores.borda,
  },
  lombada: { width: 10, alignSelf: 'stretch' },
  livroCorpo: { flex: 1, paddingVertical: 12, paddingHorizontal: 14 },
  titulo: { fontSize: 17, fontWeight: '700', color: cores.tinta },
  autor: { fontSize: 14, color: cores.tintaSuave, marginTop: 2 },
  rodape: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 },
  status: { fontSize: 13, fontWeight: '600' },
  nota: { fontSize: 13, color: '#C98A1B' },
  genero: { fontSize: 13, color: cores.tintaSuave },
  botaoExcluir: { paddingHorizontal: 14 },
  textoExcluir: { color: cores.perigo, fontSize: 13 },
  vazio: { textAlign: 'center', color: cores.tintaSuave, marginTop: 50, paddingHorizontal: 30, lineHeight: 22 },
  botaoNovo: {
    position: 'absolute',
    bottom: 24,
    alignSelf: 'center',
    backgroundColor: cores.petroleo,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 28,
    elevation: 4,
  },
  botaoNovoTexto: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
