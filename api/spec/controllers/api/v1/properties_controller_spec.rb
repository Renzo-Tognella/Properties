require 'rails_helper'

RSpec.describe Api::V1::PropertiesController, type: :controller do
  describe 'GET #index' do
    let!(:properties) { create_list(:property, 3, :with_photos) }

    before { get :index }

    it 'returns http success' do
      expect(response).to have_http_status(:success)
    end

    it 'returns all properties' do
      json_response = JSON.parse(response.body)
      expect(json_response.size).to eq(3)
    end

    it 'returns properties with correct structure' do
      json_response = JSON.parse(response.body)
      property_keys = %w[
        id name cover_photo_url photos_urls photos_count price
        address city state zip_code bedrooms bathrooms area
        description property_type
      ]

      expect(json_response.first.keys).to match_array(property_keys)
    end

    it 'includes photos information' do
      json_response = JSON.parse(response.body)
      property = json_response.first

      expect(property['photos_count']).to eq(3)
      expect(property['photos_urls']).to be_an(Array)
      expect(property['cover_photo_url']).to be_present
    end
  end

  describe 'GET #show' do
    let!(:property) { create(:property, :with_photos) }

    context 'when property exists' do
      before { get :show, params: { id: property.id } }

      it 'returns http success' do
        expect(response).to have_http_status(:success)
      end

      it 'returns the correct property' do
        json_response = JSON.parse(response.body)
        expect(json_response['id']).to eq(property.id)
        expect(json_response['name']).to eq(property.name)
      end

      it 'returns property with correct structure' do
        json_response = JSON.parse(response.body)
        property_keys = %w[
          id name cover_photo_url photos_urls photos_count price
          address city state zip_code bedrooms bathrooms area
          description property_type
        ]

        expect(json_response.keys).to match_array(property_keys)
      end

      it 'includes photos information' do
        json_response = JSON.parse(response.body)

        expect(json_response['photos_count']).to eq(3)
        expect(json_response['photos_urls']).to be_an(Array)
        expect(json_response['cover_photo_url']).to be_present
      end
    end

    context 'when property does not exist' do
      before { get :show, params: { id: 999999 } }

      it 'returns not found status' do
        expect(response).to have_http_status(:not_found)
      end

      it 'returns error message' do
        json_response = JSON.parse(response.body)
        expect(json_response['error']).to eq('Property not found')
      end
    end
  end
end