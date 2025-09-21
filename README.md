# Sistema de Propriedades

Sistema completo para gerenciamento de propriedades imobiliárias, composto por uma API Rails e um frontend React.

## Estrutura do Projeto

```
Site/
├── api/          # Backend Rails API
├── frontend/     # Frontend React
└── README.md     # Este arquivo
```

## Requisitos do Sistema

### Backend (API)
- **Ruby**: 3.2.2
- **Rails**: 8.0.1
- **PostgreSQL**: 13+
- **Bundler**: 2.0+

### Frontend
- **Node.js**: 16+
- **npm**: 8+

## Configuração Rápida - Projeto Completo

### 1. Configurar Backend (API)

```bash
# Navegar para a pasta da API
cd Site/api

# Configurar ambiente automaticamente
bundle exec rake setup:dev

# OU apenas configurar o banco de dados (se dependências já estão instaladas)
bundle exec rake setup:database
```

A task `setup:dev` irá:
- Instalar todas as dependências Ruby
- Configurar o banco PostgreSQL
- Executar migrações
- Popular com dados de exemplo
- Executar testes para validar

A task `setup:database` irá apenas:
- Configurar o banco PostgreSQL
- Executar migrações  
- Popular com dados de exemplo

### 2. Configurar Frontend

```bash
# Navegar para a pasta do frontend
cd Site/frontend

# Instalar dependências
npm install
```

### 3. Executar o Sistema Completo

#### Terminal 1 - Backend (API)
```bash
cd Site/api
rails server -p 3001
```

#### Terminal 2 - Frontend
```bash
cd Site/frontend
npm start
```

### 4. Acessar o Sistema

- **Frontend**: http://localhost:3000
- **API**: http://localhost:3001
- **Endpoints da API**:
  - `GET /api/v1/properties` - Lista propriedades
  - `GET /api/v1/properties/:id` - Detalhes de uma propriedade

## Configuração Manual Detalhada

### Backend (API Rails)

```bash
cd Site/api

# 1. Instalar dependências
bundle install

# 2. Configurar banco de dados
rails db:create
rails db:migrate
rails db:seed

# 3. Executar testes
bundle exec rspec

# 4. Iniciar servidor
rails server -p 3001
```

### Frontend (React)

```bash
cd Site/frontend

# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm start
```

## Comandos Úteis

### Backend

```bash
# Verificar configuração do ambiente
bundle exec rake setup:check

# Reset completo do ambiente
bundle exec rake setup:reset

# Console do Rails
rails console

# Executar testes específicos
bundle exec rspec spec/models/
bundle exec rspec spec/controllers/

# Verificar rotas
rails routes
```

### Frontend

```bash
# Executar testes
npm test

# Build para produção
npm run build

# Verificar dependências
npm list
```

## Estrutura da API

### Endpoints Disponíveis

- `GET /api/v1/properties` - Lista todas as propriedades
- `GET /api/v1/properties/:id` - Detalhes de uma propriedade específica

### Exemplo de Resposta da API

```json
{
  "id": 1,
  "name": "Apartamento Moderno",
  "cover_photo_url": "http://localhost:3001/rails/active_storage/blobs/...",
  "photos_urls": ["url1", "url2", "url3"],
  "photos_count": 3,
  "price": 450000.0,
  "address": "Rua das Flores, 123",
  "city": "São Paulo",
  "state": "SP",
  "zip_code": "01234-567",
  "bedrooms": 2,
  "bathrooms": 1,
  "area": 85.5,
  "description": "Apartamento moderno com vista para o parque",
  "property_type": "apartment"
}
```

## Tecnologias Utilizadas

### Backend
- **Rails 8.0.1** - Framework web
- **PostgreSQL** - Banco de dados
- **Active Storage** - Upload de arquivos
- **RSpec** - Framework de testes
- **FactoryBot** - Factories para testes
- **Shoulda Matchers** - Matchers para testes
- **Faker** - Dados fake para testes

### Frontend
- **React** - Biblioteca JavaScript
- **Create React App** - Configuração inicial
- **Axios** - Cliente HTTP
- **React Router** - Roteamento
- **CSS Modules** - Estilização

## Testes

### Backend
```bash
cd Site/api
bundle exec rspec
```

### Frontend
```bash
cd Site/frontend
npm test
```

## Solução de Problemas

### Problemas Comuns no Backend

1. **Erro de conexão com PostgreSQL**
   ```bash
   # Verificar se PostgreSQL está rodando
   brew services start postgresql
   
   # Ou no Linux
   sudo service postgresql start
   ```

2. **Migrações pendentes**
   ```bash
   rails db:migrate
   ```

3. **Dependências desatualizadas**
   ```bash
   bundle update
   ```

### Problemas Comuns no Frontend

1. **Porta 3000 ocupada**
   ```bash
   # Usar porta diferente
   PORT=3002 npm start
   ```

2. **Dependências desatualizadas**
   ```bash
   npm update
   ```

3. **Cache do npm**
   ```bash
   npm cache clean --force
   rm -rf node_modules
   npm install
   ```

## Desenvolvimento

### Contribuindo com o Projeto

1. Fork o repositório
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Execute os testes em ambos os projetos
4. Faça commit das mudanças (`git commit -am 'Adiciona nova feature'`)
5. Push para a branch (`git push origin feature/nova-feature`)
6. Abra um Pull Request

### Padrões de Código

- **Backend**: Seguir convenções Rails e Ruby Style Guide
- **Frontend**: Seguir convenções React e ESLint
- **Testes**: Cobertura mínima de 80%
- **Commits**: Usar conventional commits

## Scripts de Automação

### Iniciar Projeto Completo (macOS/Linux)

Crie um script `start.sh` na raiz do projeto:

```bash
#!/bin/bash

echo "Iniciando..."

# Terminal para API
osascript -e 'tell app "Terminal" to do script "cd '$(pwd)'/Site/api && rails server -p 3001"'

# Aguardar um pouco
sleep 3

# Terminal para Frontend
osascript -e 'tell app "Terminal" to do script "cd '$(pwd)'/Site/frontend && npm start"'

echo "✅ Sistema iniciado!"
echo "Frontend: http://localhost:3000"
echo "API: http://localhost:3001"
```

Tornar executável:
```bash
chmod +x start.sh
./start.sh
```

## Documentação Adicional

- [README da API](./api/README.md) - Documentação detalhada do backend
- [README do Frontend](./frontend/README.md) - Documentação detalhada do frontend

## Suporte

Para dúvidas ou problemas:

1. Verifique a documentação específica de cada componente
2. Execute `bundle exec rake setup:check` para verificar a configuração da API
3. Consulte os logs de erro nos terminais
4. Verifique se todas as dependências estão instaladas