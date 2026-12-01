import axios from 'axios';
import { URL_API } from '../config';

const api = axios.create({ baseURL: URL_API, timeout: 8000 });

export function mensagemDeErro(err) {
  return err.response?.data?.erro || 'Não foi possível falar com o servidor.';
}

export async function listarLivros(status) {
  const { data } = await api.get('/livros', { params: status ? { status } : {} });
  return data;
}

export async function criarLivro(livro) {
  const { data } = await api.post('/livros', livro);
  return data;
}

export async function atualizarLivro(id, livro) {
  const { data } = await api.put(`/livros/${id}`, livro);
  return data;
}

export async function excluirLivro(id) {
  await api.delete(`/livros/${id}`);
}
