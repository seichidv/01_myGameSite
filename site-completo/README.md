# Gaming Atelier — Site Completo

Projeto full-stack com frontend React + Vite e backend Spring Boot + PostgreSQL.

```
.
├── frontend/   React 19 + Vite + Tailwind CSS + React Router
└── backend/    Spring Boot 3 + Spring Data JPA + PostgreSQL
```

---

## Pré-requisitos

| Ferramenta | Versão mínima |
|---|---|
| Node.js | 18+ |
| npm | 9+ |
| Java (JDK) | 21 |
| Maven | 3.9+ |
| PostgreSQL | 14+ |

---

## 1. Banco de dados

Crie o banco antes de rodar o backend:

```sql
CREATE DATABASE gaming_atelier;
```

Se seu usuário/senha do PostgreSQL for diferente de `postgres/postgres`,
edite `backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=SEU_USUARIO
spring.datasource.password=SUA_SENHA
```

---

## 2. Backend (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```

A API sobe em **http://localhost:8080**.
Na primeira execução, o `DataBootstrap` insere os 4 posts iniciais no banco.

### Endpoints disponíveis

| Método | URL | Descrição |
|---|---|---|
| GET | /api/posts | Lista todos os posts |
| GET | /api/posts/{slug} | Busca post por slug |
| POST | /api/posts | Cria um novo post |
| PUT | /api/posts/{id} | Atualiza um post |
| DELETE | /api/posts/{id} | Remove um post |
| POST | /api/contact-messages | Envia mensagem de contato |
| GET | /api/contact-messages | Lista mensagens recebidas |

---

## 3. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

O site abre em **http://localhost:5173**.

> O frontend espera o backend rodando em `localhost:8080`.
> A URL base da API está em `frontend/src/services/api.js`.

### Páginas

| Rota | Descrição |
|---|---|
| `/` | Home — Hero, AboutTeaser, JourneyGallery |
| `/about` | Sobre o estúdio |
| `/blog` | Listagem de posts (busca da API) |
| `/blog/:slug` | Post individual (busca da API) |
| `/contact` | Formulário de contato (POST real na API) |
| `/admin` | CRUD de posts + inbox de mensagens |

---

## Arquitetura do backend

```
backend/src/main/java/com/gamingatelier/backend/
├── BackendApplication.java      # @SpringBootApplication — ponto de entrada
├── config/
│   └── CorsConfig.java          # Libera localhost:5173 pra chamar a API
├── controller/
│   ├── PostController.java      # GET/POST/PUT/DELETE /api/posts
│   └── ContactMessageController.java # POST/GET /api/contact-messages
├── service/
│   ├── PostService.java         # Regras de negócio dos posts
│   └── ContactMessageService.java
├── repository/
│   ├── PostRepository.java      # extends JpaRepository<Post, Long>
│   └── ContactMessageRepository.java
├── model/
│   ├── Post.java                # @Entity → tabela "posts"
│   └── ContactMessage.java      # @Entity → tabela "contact_messages"
├── dto/
│   ├── PostRequestDTO.java      # Entrada (POST/PUT)
│   ├── PostResponseDTO.java     # Saída (GET)
│   ├── ContactMessageRequestDTO.java
│   └── ContactMessageResponseDTO.java
├── mapper/
│   ├── PostMapper.java          # Entity ↔ DTO
│   └── ContactMessageMapper.java
├── exception/
│   ├── ResourceNotFoundException.java  # → HTTP 404
│   ├── ConflictException.java          # → HTTP 409
│   └── GlobalExceptionHandler.java     # @RestControllerAdvice
└── bootstrap/
    └── DataBootstrap.java       # Seed inicial dos 4 posts
```
