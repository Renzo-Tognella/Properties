namespace :setup do
  desc "Configura todo o ambiente de desenvolvimento"
  task dev: :environment do
    puts "Iniciando configuração do ambiente de desenvolvimento..."
    puts

    begin
      puts "Instalando dependências..."
      system("bundle install") || raise("Erro ao instalar dependências")
      puts "Dependências instaladas com sucesso!"
      puts

      puts "Configurando banco de dados..."
      
      if Rails.env.development?
        puts "   Criando banco de dados..."
        Rake::Task["db:create"].invoke
        puts "Banco de dados criado!"
        
        puts "   Executando migrações..."
        Rake::Task["db:migrate"].invoke
        puts "Migrações executadas!"
        
        puts "   Populando banco com dados de exemplo..."
        Rake::Task["db:seed"].invoke
        puts "Dados de exemplo inseridos!"
      else
        puts "   Preparando banco de dados..."
        Rake::Task["db:prepare"].invoke
        puts "Banco de dados preparado!"
      end
      puts

      puts "Executando testes para validar instalação..."
      test_result = system("bundle exec rspec --format progress")
      
      if test_result
        puts "Todos os testes passaram!"
      else
        puts "Alguns testes falharam, mas o ambiente está configurado."
      end
      puts

      puts "Configuração concluída com sucesso!"
      puts
      puts "Para iniciar o servidor:"
      puts "   rails server -p 3001"
      puts
      puts "A API estará disponível em: http://localhost:3001"
      puts "Endpoints disponíveis:"
      puts "   GET /api/v1/properties"
      puts "   GET /api/v1/properties/:id"
      puts

    rescue => e
      puts "Erro durante a configuração: #{e.message}"
      puts
      puts "Tente executar os comandos manualmente:"
      puts "   bundle install"
      puts "   rails db:create"
      puts "   rails db:migrate"
      puts "   rails db:seed"
      puts "   bundle exec rspec"
      exit 1
    end
  end

  desc "Reset completo do ambiente de desenvolvimento"
  task reset: :environment do
    puts "Resetando ambiente de desenvolvimento..."
    puts

    begin
      puts "Resetando banco de dados..."
      Rake::Task["db:reset"].invoke
      puts "Banco de dados resetado!"
      puts

      puts "Reinstalando dependências..."
      system("bundle install") || raise("Erro ao reinstalar dependências")
      puts "Dependências reinstaladas!"
      puts

      puts "Executando testes..."
      test_result = system("bundle exec rspec --format progress")
      
      if test_result
        puts "Todos os testes passaram!"
      else
        puts "Alguns testes falharam."
      end
      puts

      puts "Reset concluído com sucesso!"
      puts

    rescue => e
      puts "Erro durante o reset: #{e.message}"
      exit 1
    end
  end

  desc "Configura apenas o banco de dados"
  task database: :environment do
    puts "Configurando banco de dados..."
    puts

    begin
      puts "   Criando banco de dados..."
      Rake::Task["db:create"].invoke
      puts "Banco de dados criado!"

      puts "   Executando migrações..."
      Rake::Task["db:migrate"].invoke
      puts "Migrações executadas!"

      puts "   Populando banco com dados de exemplo..."
      Rake::Task["db:seed"].invoke
      puts "Dados de exemplo inseridos!"

      puts
      puts "Banco de dados configurado com sucesso!"
      puts

    rescue => e
      puts "Erro durante a configuração do banco: #{e.message}"
      puts
      puts "Comandos para executar manualmente:"
      puts "   rails db:create"
      puts "   rails db:migrate"
      puts "   rails db:seed"
      exit 1
    end
  end

  desc "Verifica se o ambiente está configurado corretamente"
  task check: :environment do
    puts "Verificando configuração do ambiente..."
    puts

    errors = []

    required_ruby = "3.2.2"
    current_ruby = RUBY_VERSION
    if current_ruby == required_ruby
      puts "Ruby #{current_ruby} (correto)"
    else
      puts "Ruby #{current_ruby} (esperado: #{required_ruby})"
      errors << "Versão do Ruby incorreta"
    end

    required_rails = "8.0.1"
    current_rails = Rails.version
    if current_rails.start_with?(required_rails.split('.')[0..1].join('.'))
      puts "Rails #{current_rails} (compatível)"
    else
      puts "Rails #{current_rails} (esperado: ~#{required_rails})"
      errors << "Versão do Rails incompatível"
    end

    begin
      ActiveRecord::Base.connection.execute("SELECT 1")
      puts "Conexão com banco de dados funcionando"
    rescue => e
      puts "Erro na conexão com banco: #{e.message}"
      errors << "Problema na conexão com banco de dados"
    end

    begin
      if ActiveRecord::Base.connection.migration_context.needs_migration?
        puts "Existem migrações pendentes"
        errors << "Migrações pendentes"
      else
        puts "Todas as migrações estão atualizadas"
      end
    rescue => e
      puts "Erro ao verificar migrações: #{e.message}"
      errors << "Problema ao verificar migrações"
    end

    begin
      property_count = Property.count
      if property_count > 0
        puts "Banco possui #{property_count} propriedades"
      else
        puts "Banco não possui dados (execute: rails db:seed)"
      end
    rescue => e
      puts "Erro ao verificar dados: #{e.message}"
      errors << "Problema ao acessar dados"
    end

    puts

    if errors.empty?
      puts "Ambiente configurado corretamente!"
      puts "Execute 'rails server -p 3001' para iniciar o servidor"
    else
      puts "Problemas encontrados:"
      errors.each { |error| puts "   - #{error}" }
      puts
      puts "Execute 'rake setup:dev' para reconfigurar o ambiente"
    end
  end
end