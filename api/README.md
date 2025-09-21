# API

API Rails para gerenciamento de propriedades imobiliárias.

## Requisitos do Sistema

- **Ruby**: 3.2.2
- **Rails**: 8.0.1
- **PostgreSQL**: 13+
- **Bundler**: 2.0+

## Configuração Rápida

Para configurar todo o ambiente de desenvolvimento automaticamente:

```bash
bundle exec rake setup:dev
```

Esta task irá:
- Instalar todas as dependências
- Configurar o banco de dados
- Executar as migrações
- Popular o banco com dados de exemplo
- Executar os testes para validar a instalação

### Configuração apenas do Banco de Dados

Se você já tem as dependências instaladas e quer configurar apenas o banco:

```bash
bundle exec rake setup:database
```

Esta task irá:
- Criar o banco de dados
- Executar as migrações
- Popular com dados de exemplo

## Configuração Manual

### 1. Instalação das Dependências

```bash
bundle install
```

### 2. Configuração do Banco de Dados

```bash
# Criar o banco de dados
rails db:create

# Executar as migrações
rails db:migrate

# Popular com dados de exemplo (opcional)
rails db:seed
```

### 3. Executar o Servidor

```bash
# Servidor de desenvolvimento (porta 3001)
rails server -p 3001

# Ou usando o comando padrão
rails s -p 3001
```

A API estará disponível em: `http://localhost:3001`

## Testes

### Executar Todos os Testes

```bash
bundle exec rspec
```

### Executar Testes Específicos

```bash
# Testes de models
bundle exec rspec spec/models/

# Testes de controllers
bundle exec rspec spec/controllers/

# Teste específico
bundle exec rspec spec/models/property_spec.rb
```

### Cobertura de Testes

Os testes cobrem:
- **Models**: Property e Photo (validações, associações, métodos)
- **Controllers**: PropertiesController (index, show)
- **Factories**: Dados de teste com FactoryBot

## Estrutura da API

### Endpoints Disponíveis

#### Propriedades

- `GET /api/v1/properties` - Lista todas as propriedades
- `GET /api/v1/properties/:id` - Exibe uma propriedade específica

### Exemplo de Resposta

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

## Models

### Property

Representa uma propriedade imobiliária com:
- Informações básicas (nome, preço, endereço)
- Características (quartos, banheiros, área)
- Relacionamento com fotos
- Validações de integridade

### Photo

Representa fotos das propriedades com:
- Anexo de imagem via Active Storage
- Relacionamento com Property
- URL de acesso à imagem

## Tecnologias Utilizadas

- **Rails 8.0.1** - Framework web
- **PostgreSQL** - Banco de dados
- **Active Storage** - Upload de arquivos
- **RSpec** - Framework de testes
- **FactoryBot** - Factories para testes
- **Shoulda Matchers** - Matchers para testes
- **Faker** - Dados fake para testes
- **Puma** - Servidor web
- **Rack CORS** - Configuração de CORS

## Comandos Úteis

```bash
# Console do Rails
rails console

# Verificar rotas
rails routes

# Executar migrações
rails db:migrate

# Reverter última migração
rails db:rollback

# Reset do banco de dados
rails db:reset

# Verificar status das migrações
rails db:migrate:status
```

## Estrutura do Projeto

```
app/
├── controllers/
│   └── api/
│       └── v1/
│           └── properties_controller.rb
├── models/
│   ├── property.rb
│   └── photo.rb
└── ...

spec/
├── controllers/
├── models/
├── factories/
└── ...
```

## Desenvolvimento

Para contribuir com o projeto:

1. Faça um fork do repositório
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Execute os testes (`bundle exec rspec`)
4. Faça commit das suas mudanças (`git commit -am 'Adiciona nova feature'`)
5. Faça push para a branch (`git push origin feature/nova-feature`)
6. Abra um Pull Request
