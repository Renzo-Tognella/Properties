require 'rails_helper'

RSpec.describe Property, type: :model do
  describe 'associations' do
    it { should have_many(:photos).dependent(:destroy) }
  end

  describe 'validations' do
    it { should validate_presence_of(:name) }
    it { should validate_presence_of(:price) }
    it { should validate_presence_of(:address) }
    it { should validate_presence_of(:city) }
    it { should validate_presence_of(:state) }
    it { should validate_presence_of(:bedrooms) }
    it { should validate_presence_of(:bathrooms) }
    it { should validate_presence_of(:property_type) }

    it { should validate_numericality_of(:price).is_greater_than(0) }
    it { should validate_numericality_of(:bedrooms).is_greater_than_or_equal_to(0).only_integer }
    it { should validate_numericality_of(:bathrooms).is_greater_than_or_equal_to(0).only_integer }
    it { should validate_numericality_of(:area).is_greater_than(0).allow_nil }
  end

  describe 'scopes' do
    let!(:apartment) { create(:property, property_type: 'apartment') }
    let!(:house) { create(:property, property_type: 'house') }

    describe '.apartments' do
      it 'returns only apartments' do
        expect(Property.apartments).to include(apartment)
        expect(Property.apartments).not_to include(house)
      end
    end

    describe '.houses' do
      it 'returns only houses' do
        expect(Property.houses).to include(house)
        expect(Property.houses).not_to include(apartment)
      end
    end
  end

  describe '#cover_photo' do
    context 'when property has photos' do
      let(:property) { create(:property, :with_photos) }

      it 'returns the first photo' do
        expect(property.cover_photo).to eq(property.photos.first)
      end
    end

    context 'when property has no photos' do
      let(:property) { create(:property) }

      it 'returns nil' do
        expect(property.cover_photo).to be_nil
      end
    end
  end

  describe '#cover_photo_url' do
    context 'when property has a cover photo' do
      let(:property) { create(:property, :with_photos) }

      it 'returns the cover photo URL' do
        expect(property.cover_photo_url).to be_present
      end
    end

    context 'when property has no photos' do
      let(:property) { create(:property) }

      it 'returns nil' do
        expect(property.cover_photo_url).to be_nil
      end
    end
  end

  describe '#photos_urls' do
    context 'when property has photos' do
      let(:property) { create(:property, :with_photos) }

      it 'returns an array of photo URLs' do
        expect(property.photos_urls).to be_an(Array)
        expect(property.photos_urls.size).to eq(3)
      end
    end

    context 'when property has no photos' do
      let(:property) { create(:property) }

      it 'returns an empty array' do
        expect(property.photos_urls).to eq([])
      end
    end
  end

  describe '#formatted_price' do
    let(:property) { create(:property, price: 250000) }

    it 'returns formatted price in Brazilian currency' do
      expect(property.formatted_price).to eq('R$ 250.000,00')
    end
  end

  describe '#full_address' do
    let(:property) { create(:property, address: 'Rua das Flores, 123', city: 'São Paulo', state: 'SP') }

    it 'returns the full address' do
      expect(property.full_address).to eq('Rua das Flores, 123, São Paulo - SP')
    end
  end

  describe '#property_type_humanized' do
    context 'when property type is apartment' do
      let(:property) { create(:property, property_type: 'apartment') }

      it 'returns Apartamento' do
        expect(property.property_type_humanized).to eq('Apartamento')
      end
    end

    context 'when property type is condo' do
      let(:property) { create(:property, property_type: 'condo') }

      it 'returns Condomínio' do
        expect(property.property_type_humanized).to eq('Condomínio')
      end
    end

    context 'when property type is house' do
      let(:property) { create(:property, property_type: 'house') }

      it 'returns Casa' do
        expect(property.property_type_humanized).to eq('Casa')
      end
    end

    context 'when property type is unknown' do
      let(:property) { build(:property, property_type: 'unknown_type') }

      before do
        property.save(validate: false)
      end

      it 'returns humanized version' do
        expect(property.property_type_humanized).to eq('Unknown type')
      end
    end
  end
end