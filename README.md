# Estante - Aplicativo

Aplicativo mobile para organizar leituras. Permite cadastrar livros, acompanhar o que está
sendo lido e dar notas. Consome a API do repositório **estante-backend**.

## Tecnologias

- React Native
- Expo
- React Navigation
- Axios

## Estrutura

```
src/
├── screens/
│   ├── ListaLivros.js   listagem, filtro e exclusão
│   └── FormLivro.js     cadastro e edição
├── services/api.js      chamadas à API
├── config.js            endereço da API
└── tema.js              cores e situações dos livros
```

## Funcionalidades

- Cadastrar livro (botão **Adicionar livro**)
- Listar livros, com filtro por situação e atualização ao puxar a lista para baixo
- Editar livro (toque no item da lista)
- Excluir livro (botão **Excluir** no item, com confirmação)

## Como executar

Pré-requisitos: Node.js 18 ou superior e o backend (`estante-backend`) rodando.

```bash
npm install
```

Edite o arquivo `src/config.js` e coloque o endereço da API de acordo com o ambiente:

- Celular físico com Expo Go: IP do computador na mesma rede Wi-Fi, por exemplo `http://192.168.0.15:3000`
- Emulador Android: `http://10.0.2.2:3000`
- Simulador iOS: `http://localhost:3000`

Depois, inicie o app:

```bash
npx expo start
```

Escaneie o QR code com o Expo Go ou abra em um emulador.
