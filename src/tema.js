export const cores = {
  fundo: '#EDF0F2',
  papel: '#FFFFFF',
  tinta: '#1E2933',
  tintaSuave: '#66737F',
  borda: '#D5DBE0',
  petroleo: '#1F5F5B',
  perigo: '#B3402E',
};

export const STATUS = [
  { valor: 'quero_ler', rotulo: 'Quero ler', cor: '#5B7C99' },
  { valor: 'lendo', rotulo: 'Lendo', cor: '#C98A1B' },
  { valor: 'lido', rotulo: 'Lido', cor: '#3F7D4E' },
];

export function infoStatus(valor) {
  return STATUS.find((s) => s.valor === valor) || STATUS[0];
}
