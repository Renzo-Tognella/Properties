class Api::V1::PropertiesController < ApplicationController
  def index
    properties = Property.includes(photos: { image_attachment: :blob }).all
    
    render json: properties.map { |property|
      {
        id: property.id,
        name: property.name,
        cover_photo_url: property.cover_photo_url,
        photos_urls: property.photos_urls,
        photos_count: property.photos.count,
        price: property.price,
        address: property.address,
        city: property.city,
        state: property.state,
        zip_code: property.zip_code,
        bedrooms: property.bedrooms,
        bathrooms: property.bathrooms,
        area: property.area,
        description: property.description,
        property_type: property.property_type
      }
    }
  end

  def show
    property = Property.includes(photos: { image_attachment: :blob }).find(params[:id])
    
    render json: {
      id: property.id,
      name: property.name,
      cover_photo_url: property.cover_photo_url,
      photos_urls: property.photos_urls,
      photos_count: property.photos.count,
      price: property.price,
      address: property.address,
      city: property.city,
      state: property.state,
      zip_code: property.zip_code,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      area: property.area,
      description: property.description,
      property_type: property.property_type
    }
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Property not found' }, status: :not_found
  end
end
