# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

require 'faker'

class LocalImageManager
  def self.front_photos_path
    Rails.root.join('db', 'front_photos')
  end

  def self.inside_photos_path
    Rails.root.join('db', 'inside_photos')
  end

  def self.get_front_photos
    Dir.glob(File.join(front_photos_path, '*.{jpg,jpeg,png}')).shuffle
  end

  def self.get_inside_photos
    Dir.glob(File.join(inside_photos_path, '*.{jpg,jpeg,png}')).shuffle
  end

  def self.attach_photos_to_property(property)
    front_photos = get_front_photos
    inside_photos = get_inside_photos
    
    return if front_photos.empty?

    photos_count = rand(3..5)
    
    cover_photo_path = front_photos.sample
    property.photos.create!.tap do |photo|
      photo.image.attach(
        io: File.open(cover_photo_path),
        filename: File.basename(cover_photo_path),
        content_type: 'image/jpeg'
      )
    end
    
    (photos_count - 1).times do
      next if inside_photos.empty?
      
      photo_path = inside_photos.sample
      property.photos.create!.tap do |photo|
        photo.image.attach(
          io: File.open(photo_path),
          filename: File.basename(photo_path),
          content_type: 'image/jpeg'
        )
      end
    end
  end
end

puts "Limpando dados existentes..."
Property.destroy_all

puts "Criando 50 propriedades com fotos reais..."

property_types = %w[house apartment condo townhouse]
brazilian_states = %w[SP RJ MG RS PR SC BA GO DF ES]

50.times do |i|
  property = Property.create!(
    name: Faker::Address.street_address,
    price: Faker::Number.decimal(l_digits: 3, r_digits: 2) * 1000,
    address: Faker::Address.street_address,
    city: Faker::Address.city,
    state: brazilian_states.sample,
    zip_code: Faker::Address.zip_code.gsub(/\D/, '')[0..4],
    bedrooms: rand(1..5),
    bathrooms: rand(1..4),
    area: Faker::Number.decimal(l_digits: 2, r_digits: 2) * 10,
    description: Faker::Lorem.paragraph(sentence_count: rand(3..6)),
    property_type: property_types.sample
  )
  
  LocalImageManager.attach_photos_to_property(property)
  
  print "." if (i + 1) % 10 == 0
end

puts "\nSeed concluído!"
puts "Criadas #{Property.count} propriedades"
puts "Total de imagens anexadas: #{ActiveStorage::Attachment.count}"

puts "\nEstatísticas das propriedades:"
puts "Preço médio: R$ #{Property.average(:price).to_f.round(2)}"
puts "Propriedades por tipo:"
Property.group(:property_type).count.each do |type, count|
  puts "  #{type.humanize}: #{count}"
end
puts "Propriedades por estado:"
Property.group(:state).count.each do |state, count|
  puts "  #{state}: #{count}"
end
