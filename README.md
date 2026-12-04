# WebGym — Gestão de Exercícios para Academia

Projeto de Desenvolvimento Web II baseado no esqueleto da N1. O sistema organiza grupos musculares e exercícios, com autenticação JWT e banco H2 local.

## Executar localmente

Requisitos: JDK 21, Node.js e npm.

1. Em um terminal na raiz deste projeto, inicie o back-end:

   ```powershell
   .\mvnw.cmd spring-boot:run
   ```

2. Em outro terminal, também na raiz, entre na pasta do front-end e inicie o React:

   ```powershell
   cd .\src\main\frontend
   npm.cmd install
   npm.cmd run dev
   ```

   Se o terminal já estiver em `src\main\frontend`, pule o `cd` e execute apenas `npm.cmd install` e `npm.cmd run dev`. No PowerShell, `npm.cmd` chama o executável do npm sem carregar o arquivo `npm.ps1`; não é necessário alterar a política de execução de scripts.

3. Abra `http://localhost:5173`.

   Para a conta administrativa inicial, use `admin` com a senha `admin123`.

O back-end cria essa conta na primeira inicialização do banco, caso ela ainda não exista. Ela usa o e-mail `admin@academia.local` e recebe o perfil **Dono da aplicação**. A senha é armazenada com BCrypt. Contas criadas pela tela começam com perfil **Aluno**. O banco H2 usa `jdbc:h2:file:./database.db` e fica na pasta de onde o Spring Boot foi iniciado. O console local fica em `http://localhost:8080/h2-console` (usuário `sa`, senha vazia, mesma URL JDBC).

Também é possível criar uma conta pela opção **Criar conta** na tela de login. Depois do cadastro, a aplicação retorna automaticamente à tela de autenticação e preenche o nome de usuário.

A chave JWT de demonstração está em `app.jwt.secret`. Para uma execução fora da demonstração local, configure a variável `JWT_SECRET_BASE64` com uma chave Base64 própria de pelo menos 32 bytes.

## Arquitetura

O React organiza as telas em `pages/` e os formulários, itens e listagens em `components/`. Os formulários mantêm o estado com `useState`; as páginas carregam as listas com `useEffect`. `services/api.ts` concentra o Axios, o endereço da API e o envio do token JWT. A página Treinos apresenta quatro fichas de exemplo: três com quatro sessões semanais e uma ficha de força com cinco sessões. A página Grupos musculares mostra os movimentos cadastrados em cada região.

No back-end, cada entidade segue o caminho `Controller → Service → Repository → Model`. O controller recebe as requisições HTTP, o service aplica as regras de negócio e o repository acessa o banco por JPA.

`GrupoMuscular` tem vários `Exercicio`; cada exercício pertence a um grupo. A lista de exercícios do grupo é ignorada na serialização JSON, e o exercício inclui os dados do grupo, evitando referência circular na API. O service rejeita nomes de exercícios duplicados (sem diferenciar maiúsculas de minúsculas) e impede excluir grupos que ainda tenham exercícios.

O login valida `Usuario` e senha BCrypt e devolve um JWT com validade de 12 horas e perfil salvo no banco. Há três perfis: **Dono**, **Administrador** e **Aluno**. O dono controla perfis; administradores podem cadastrar usuários e gerenciar exercícios e grupos; alunos consultam treinos, grupos e a loja sem alterar cadastros. O catálogo de produtos é somente para consulta por qualquer conta autenticada. Essas regras aparecem no menu e também são verificadas na API. Depois de mudar o perfil de uma conta, a pessoa deve sair e entrar novamente para receber um token com o novo acesso. O dono principal não pode ser rebaixado nem excluído pela interface.

Na página **Treinos**, selecione uma ficha, depois um dia e um exercício para abrir o guia com preparo, execução, dicas e séries/repetições. Em **Grupos musculares**, selecione uma região para ver os exercícios cadastrados e abra qualquer exercício para consultar o guia. As demonstrações animadas são arquivos locais incluídos no projeto, então também aparecem sem conexão com a internet. Nas telas de autenticação, o ícone de olho mostra ou oculta a senha digitada.

Nos formulários **Catálogo de exercícios**, **Gerenciar grupos musculares**, é possível anexar uma imagem ou GIF opcional (GIF, PNG, JPG ou WebP, até 10 MB). Os arquivos enviados são gravados em `uploads/catalogo/` na raiz do projeto e continuam disponíveis após reiniciar o servidor. As mídias aparecem nos itens cadastrados e nas páginas de detalhe; inclua essa pasta ao transferir o projeto caso queira levar junto os arquivos enviados. As imagens dos produtos ficam em src/main/resources/static/products/.

As 30 animações WebP usadas nas fichas e no catálogo vêm da prévia gratuita da RepDB e são usadas com a licença CC BY-NC 4.0, para projeto acadêmico não comercial. Crédito: **RepDB — https://repdb.co/**, licença [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). A relação completa de arquivos está em `src/main/frontend/public/exercises/ATTRIBUTION.md`.

Os cadastros iniciais de grupos musculares e exercícios são criados automaticamente e não são duplicados em inicializações seguintes. Na primeira inicialização após esta atualização, os exercícios de exemplo antigos que não fazem parte da prévia são substituídos pelos 30 movimentos catalogados; exercícios cadastrados manualmente com outros nomes são preservados. Os CRUDs seguem disponíveis na seção de gerenciamento das páginas.

A loja recebe 24 produtos de exemplo, agrupados por categoria e com preço, estoque, descrição resumida e descrição detalhada. A inicialização atualiza as fichas sem duplicar os registros. Qualquer conta autenticada consulta o catálogo, e as imagens ficam armazenadas localmente no projeto.

## Rotas principais

| Método | Rota | Ação |
| --- | --- | --- |
| `POST` | `/api/auth/login` | Validar usuário e emitir token |
| `POST` | `/api/auth/registrar` | Criar conta com nome, usuário, e-mail e senha |
| `GET`, `POST` | `/api/grupos-musculares` | Listar e cadastrar grupos |
| `GET`, `PUT`, `DELETE` | `/api/grupos-musculares/{id}` | Consultar, editar e excluir um grupo |
| `GET`, `POST` | `/api/exercicios` | Listar e cadastrar exercícios |
| `GET`, `PUT`, `DELETE` | `/api/exercicios/{id}` | Consultar, editar e excluir um exercício |
| GET | /api/produtos | Consultar o catálogo (qualquer conta autenticada) |
| GET | /api/produtos/{id} | Consultar detalhes, descrição, preço e estoque |
| `PUT`, `DELETE` | `/api/exercicios/{id}/midia` | Anexar/substituir ou remover a imagem/GIF do exercício |
| `PUT`, `DELETE` | `/api/grupos-musculares/{id}/midia` | Anexar/substituir ou remover a imagem/GIF do grupo |
| `GET`, `POST` | `/api/usuarios` | Consultar e cadastrar contas (equipe) |
| `PUT` | `/api/usuarios/{id}/perfil` | Alterar entre Aluno e Administrador (dono) |
| `GET`, `POST` | `/api/permissoes` | CRUD genérico legado da N1 (dono); a interface de Perfis altera o acesso pela conta do usuário |

As demais operações dos CRUDs existentes usam `PUT` e `DELETE` com `/{id}`. Após o login, o Axios inclui o token automaticamente nas chamadas.

## Registro de commits sugerido

1. `feat: adiciona grupos musculares e exercícios com relacionamento JPA`
2. `feat: implementa regras de negócio e CRUDs da API`
3. `feat: adiciona login JWT e proteção das rotas`
4. `feat: cria telas CRUD de grupos e exercícios com navegação`
5. `docs: registra execução local e fluxo de demonstração`
