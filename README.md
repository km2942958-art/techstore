# TechStore — E-commerce de Informática

Projeto acadêmico individual desenvolvido com HTML5, CSS3 e JavaScript puro.

## Funcionalidades
- Página inicial com banner, categorias e ofertas.
- Catálogo com pesquisa, filtro por categoria e ordenação por preço.
- Carrinho com adicionar, remover, alterar quantidades e cálculo automático.
- Frete demonstrativo fixo de R$ 25,00.
- Cadastro, login e recuperação de senha simulada.
- Painel do cliente com pedidos e dados cadastrais.
- Catálogo de serviços de TI.
- Locação de equipamentos por diária.
- Layout responsivo para desktop, tablet e celular.
- Persistência local usando LocalStorage.

## Como executar
1. Extraia o arquivo ZIP.
2. Abra a pasta `TechStore`.
3. Abra `index.html` no navegador.
4. Para melhor experiência de desenvolvimento, use a extensão Live Server do Visual Studio Code.

Não requer instalação de dependências nem servidor.

## Publicar no GitHub
1. Crie um repositório público chamado `techstore`.
2. Envie todos os arquivos desta pasta.
3. Ative GitHub Pages em Settings > Pages.
4. Selecione a branch `main` e a pasta `/root`.
5. O GitHub fornecerá o endereço público do site.

## Estrutura
- `index.html`: página inicial.
- `produtos.html`: catálogo de produtos.
- `servicos.html`: serviços de TI.
- `locacao.html`: equipamentos para locação.
- `carrinho.html`: carrinho e finalização simulada.
- `login.html`, `cadastro.html`, `recuperar-senha.html`: autenticação simulada.
- `minha-conta.html`: painel do cliente.
- `css/style.css`: identidade visual e responsividade.
- `js/data.js`: dados demonstrativos.
- `js/app.js`: lógica da aplicação.

## Observações importantes
Este é um protótipo acadêmico front-end. Login, cadastro, pedidos e carrinho utilizam LocalStorage no navegador. Não há backend, banco de dados remoto, gateway de pagamento, envio real de e-mails ou contratação efetiva. Não utilize senhas reais.
