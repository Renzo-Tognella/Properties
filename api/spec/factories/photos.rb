FactoryBot.define do
  factory :photo do
    association :property

    after(:build) do |photo|
      photo.image.attach(
        io: StringIO.new("fake image content"),
        filename: "test_image.jpg",
        content_type: "image/jpeg"
      )
    end
  end
end