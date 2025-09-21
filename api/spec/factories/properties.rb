FactoryBot.define do
  factory :property do
    name { Faker::Lorem.words(number: 3).join(' ') }
    price { Faker::Number.between(from: 100000, to: 1000000) }
    address { Faker::Address.street_address }
    city { Faker::Address.city }
    state { Faker::Address.state }
    zip_code { Faker::Address.zip_code }
    bedrooms { Faker::Number.between(from: 1, to: 5) }
    bathrooms { Faker::Number.between(from: 1, to: 3) }
    area { Faker::Number.between(from: 50, to: 500) }
    description { Faker::Lorem.paragraph }
    property_type { %w[apartment house condo].sample }

    trait :with_photos do
      after(:create) do |property|
        create_list(:photo, 3, property: property)
      end
    end
  end
end