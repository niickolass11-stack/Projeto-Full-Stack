🍔 Casa do Hambúrguer
Projeto de uma aplicação web para uma hamburgueria, desenvolvido com React, TypeScript e Tailwind CSS. Esta primeira etapa reúne a estrutura do front-end, as telas de login e cadastro e a navegação entre as páginas.

O projeto está em desenvolvimento. A próxima versão terá a implementação do back-end e do banco de dados, com a integração dos formulários à aplicação.
✨ Recursos da versão atual
- Página inicial com links para login e cadastro.
- Tela de login com campos de e-mail e senha.
- Tela de cadastro com nome, e-mail, senha, confirmação de senha e CEP.
- Captura dos dados dos formulários com o hook useState.
- Navegação entre páginas com React Router.
- Componentes reutilizáveis de botão, campo de entrada e cabeçalho.
- Botões com duas variantes de estilo.
- Layout compartilhado entre a página inicial e a página de pedidos.
- Rota de pedidos criada, com conteúdo provisório.
Nesta etapa, os formulários são demonstrativos: não há autenticação real, criação de contas ou armazenamento de dados. O envio registra os valores no console do navegador, e o botão de login exibe um alerta. Utilize apenas dados fictícios ao testar.

🛠️ Tecnologias e ferramentas
Tecnologia	Uso no projeto
React	Construção da interface em componentes
TypeScript	Tipagem dos componentes, propriedades e eventos
React Router	Definição de rotas e navegação
Tailwind CSS	Estilização das telas e dos componentes
Vite	Servidor de desenvolvimento e build
Oxlint	Análise estática do código
Prettier	Formatação, com plugin para classes do Tailwind CSS
🧭 Páginas
Rota	Descrição
/	Página inicial
/login	Formulário de login
/register	Formulário de cadastro
/pedidos	Página de pedidos em construção
📁 Organização do código
Caminho	Conteúdo
public/	Arquivos estáticos, incluindo a logo
src/components/	Componentes Button, Header e Input
src/pages/	Páginas Home, Login e Register
src/Pedidos.tsx	Componente inicial da página de pedidos
src/router.tsx	Rotas e layout compartilhado
src/main.tsx	Inicialização da aplicação
src/index.css	Estilos globais e importação do Tailwind CSS
vite.config.ts	Configuração do Vite e seus plugins
🚀 Como executar
Tenha o Node.js e o npm instalados em uma versão compatível com as dependências do projeto.
1. Baixe ou clone o repositório.
2. No terminal, entre na pasta Front-end, onde está o arquivo package.json:
   cd Front-end
3. Instale as dependências:
   npm install
4. Inicie o servidor de desenvolvimento:
   npm run dev
5. Abra no navegador o endereço informado pelo terminal.
Execute os comandos npm dentro da pasta que contém o package.json. Se você já estiver nessa pasta, não precisa executar cd Front-end.
📜 Scripts disponíveis
Comando	Descrição
npm run dev	Inicia o servidor de desenvolvimento
npm run build	Executa a checagem do TypeScript e gera o build de produção
npm run preview	Disponibiliza uma prévia local do build gerado
npm run lint	Analisa o código com Oxlint
🔜 Próxima versão
- [ ] Desenvolver o back-end.
- [ ] Implementar e conectar o banco de dados.
- [ ] Integrar os formulários de cadastro e login ao back-end.
- [ ] Implementar autenticação de usuários.
- [ ] Adicionar validações e mensagens de retorno aos formulários.
- [ ] Evoluir a página e as funcionalidades de pedidos.
As tecnologias do back-end e do banco de dados serão definidas nas próximas etapas.
📚 Aprendizados
O desenvolvimento permite praticar componentes reutilizáveis, tipagem de propriedades e eventos, gerenciamento de estado com useState, manipulação de formulários, navegação com React Router e estilização com Tailwind CSS.
👨‍💻 Autor
Desenvolvido por Nickolas Martins.
