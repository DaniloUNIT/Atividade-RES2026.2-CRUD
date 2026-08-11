# Atividade-RES2026.2-CRUD
Atividade Prática Individual – Desenvolvimento de um CRUD de Usuários

---

## Tecnologias Utilizadas

### Back-end
- **Java 21** - Linguagem de programação
- **Spring Boot 4.1.0** - Framework para construção da API REST
  - `spring-boot-starter-webmvc` - Camada web (controladores REST)
  - `spring-boot-starter-data-jpa` - Persistência de dados com JPA/Hibernate
  - `spring-boot-starter-validation` - Validação de dados (Bean Validation)
  - `spring-boot-devtools` - Live reload em ambiente de desenvolvimento
- **MySQL 8.0** - Sistema de gerenciamento de banco de dados relacional
- **Maven** - Gerenciador de dependências e build
- **MySQL Connector/J** - Driver JDBC para conexão com MySQL

### Front-end
- **HTML5** - Estrutura das páginas
- **CSS3** - Estilização (Layout responsivo com CSS Grid e Flexbox)
- **JavaScript (ES6+)** - Lógica do cliente e comunicação com a API (Fetch API)

---

## Como Executar o Projeto

### Pré-requisitos
- JDK 21+ instalado
- Maven instalado (ou use o wrapper `mvnw` incluso no projeto)
- MySQL Server 8.0+ instalado e rodando na porta padrão (3306)

### Passo 1: Configurar o Banco de Dados

1. Crie o banco de dados no MySQL:
```sql
CREATE DATABASE atividade_crud;
```

2. (Opcional) Importe o dump da tabela `usuario` localizado em `DUMP-SQL/atividade_crud_usuario.sql`
   > Observação: O Spring Boot criará automaticamente a tabela na primeira execução, graças à propriedade `spring.jpa.hibernate.ddl-auto=update`.

3. Verifique as credenciais no arquivo `BACK-END/api_01/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/atividade_crud?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=xxxx
spring.datasource.password=xxxx
```
Ajuste `username` e `password` conforme sua instalação do MySQL.

---

### Passo 2: Executar o Back-end (API REST)

Abra um terminal na pasta `BACK-END/api_01` e execute:

**Windows (PowerShell/CMD):**
```cmd
mvnw.cmd spring-boot:run
```

**Linux/macOS (Git Bash ou terminal Unix):**
```bash
./mvnw spring-boot:run
```

Ou se tiver o Maven instalado globalmente:
```bash
mvn spring-boot:run
```

A API estará disponível em: **http://localhost:8080/usuarios**

---

### Passo 3: Executar o Front-end

1. Navegue até a pasta `FRONT-END/`
2. Abra o arquivo `index.html` diretamente no navegador (duplo clique).

> Recomenda-se usar um servidor estático simples para evitar problemas de CORS (embora a API esteja configurada com `@CrossOrigin(origins = "*")`).
>
> Exemplo com Python (caso tenha instalado):
> ```bash
> cd FRONT-END
> python -m http.server 5500
> ```
> Depois acesse: **http://localhost:5500**

---

### Endpoints da API

| Método HTTP | Endpoint          | Descrição                         |
|-------------|-------------------|-----------------------------------|
| POST        | `/usuarios`       | Cadastra um novo usuário          |
| GET         | `/usuarios`       | Lista todos os usuários           |
| GET         | `/usuarios/{id}`  | Busca um usuário por ID           |
| PUT         | `/usuarios/{id}`  | Atualiza os dados de um usuário   |
| DELETE      | `/usuarios/{id}`  | Exclui um usuário                 |

**Exemplo de payload (POST/PUT):**
```json
{
  "nome": "João Silva",
  "email": "joao@email.com",
  "cpf": "123.456.789-00",
  "telefone": "(11) 90000-0000",
  "dataNascimento": "1990-05-20"
}
```

---

## Estrutura da Aplicação

```
Atividade-RES2026.2-CRUD/
├── BACK-END/
│   └── api_01/                                    # Projeto Spring Boot (Maven)
│       ├── .mvn/                                  # Maven Wrapper
│       ├── src/
│       │   ├── main/
│       │   │   ├── java/br/unit/atividadeCrud/api_01/
│       │   │   │   ├── Api01Application.java      # Classe principal (ponto de entrada)
│       │   │   │   ├── controller/                # Camada de Controle (REST)
│       │   │   │   │   └── UsuarioController.java # Endpoints /usuarios (CRUD)
│       │   │   │   ├── service/                   # Camada de Regras de Negócio
│       │   │   │   │   └── UsuarioService.java    # Lógica: criar, buscar, atualizar, deletar
│       │   │   │   ├── repository/                # Camada de Acesso a Dados
│       │   │   │   │   └── UsuarioRepository.java # JpaRepository<Usuario, Long>
│       │   │   │   ├── model/                     # Camada de Domínio (Entidades)
│       │   │   │   │   └── Usuario.java           # Entidade JPA (@Entity) tabela 'usuario'
│       │   │   │   ├── dto/                       # Data Transfer Objects (Records)
│       │   │   │   │   ├── UsuarioRequestDTO.java # DTO de entrada (com validações)
│       │   │   │   │   └── UsuarioResponseDTO.java# DTO de saída (resposta da API)
│       │   │   │   └── exception/                 # Tratamento Global de Exceções
│       │   │   │       ├── GlobalExceptionHandler.java  # @RestControllerAdvice
│       │   │   │       ├── BusinessException.java       # Ex.: CPF/e-mail duplicado (409)
│       │   │   │       └── ResourceNotFoundException.java# Ex.: usuário não existe (404)
│       │   │   └── resources/
│       │   │       └── application.properties     # Configurações da aplicação
│       │   └── test/                              # Testes unitários
│       └── pom.xml                                # Dependências Maven do projeto
│
├── FRONT-END/                                      # Interface do usuário (HTML/CSS/JS puro)
│   ├── index.html                                 # Página principal: formulário + tabela
│   ├── style.css                                  # Estilização (tema, layout, responsivo)
│   ├── app.js                                     # Lógica principal: CRUD via Fetch API
│   └── overlays.js                                # Modal de confirmação de exclusão
│
└── DUMP-SQL/
    └── atividade_crud_usuario.sql                 # Script de criação da tabela 'usuario'
```

---

### Fluxo da Aplicação

```
Usuário (Navegador)
       │
       ▼
FRONT-END (index.html / app.js)
  ├── Renderiza formulário de cadastro/edição
  ├── Exibe lista de usuários em tabela
  └── Comunica via Fetch API → http://localhost:8080/usuarios
       │
       ▼
BACK-END Spring Boot
  ├── UsuarioController (@RestController)   → Recebe requisições HTTP
  ├── UsuarioService     (@Service)         → Regras de negócio (valida duplicidade, etc.)
  ├── UsuarioRepository  (@Repository)      → Acesso ao banco via JPA/Hibernate
  └── GlobalExceptionHandler                → Retorna erros padronizados (400, 404, 409)
       │
       ▼
Banco MySQL (atividade_crud.usuario)
```

---

### Camadas do Back-end

| Camada        | Arquivo(s)                                  | Responsabilidade                                                                 |
|---------------|---------------------------------------------|----------------------------------------------------------------------------------|
| **Controller** | `UsuarioController.java`                    | Expor os endpoints REST, receber requisições e delegar para o `Service`.         |
| **Service**    | `UsuarioService.java`                       | Implementar as regras de negócio (ex.: verificação de CPF/e-mail duplicado).    |
| **Repository** | `UsuarioRepository.java`                    | Interface de acesso ao banco de dados, herdando de `JpaRepository`.              |
| **Model**      | `Usuario.java`                              | Entidade JPA que mapeia a tabela `usuario` do MySQL.                            |
| **DTO**        | `UsuarioRequestDTO`, `UsuarioResponseDTO`  | Transferência de dados entre cliente e API, com separação entre entrada e saída.|
| **Exception**  | `GlobalExceptionHandler.java` e classes de exceção | Tratamento centralizado de erros, retornando respostas HTTP padronizadas.     |
