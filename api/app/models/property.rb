class Property < ApplicationRecord
  has_many :photos, dependent: :destroy

  validates :name, presence: true, length: { minimum: 1, maximum: 255 }
  validates :price, presence: true, numericality: { greater_than: 0 }
  validates :address, presence: true, length: { minimum: 5, maximum: 255 }
  validates :city, presence: true, length: { minimum: 2, maximum: 100 }
  validates :state, presence: true, length: { minimum: 2, maximum: 50 }
  validates :zip_code, format: { with: /\A\d{5}(-\d{4})?\z/, message: "deve estar no formato 12345 ou 12345-6789" }, allow_blank: true
  validates :bedrooms, presence: true, numericality: { greater_than_or_equal_to: 0, only_integer: true }
  validates :bathrooms, presence: true, numericality: { greater_than_or_equal_to: 0, only_integer: true }
  validates :area, numericality: { greater_than: 0 }, allow_blank: true
  validates :property_type, presence: true, inclusion: { in: %w[house apartment condo townhouse] }

  scope :by_city, ->(city) { where(city: city) }
  scope :by_state, ->(state) { where(state: state) }
  scope :by_property_type, ->(type) { where(property_type: type) }
  scope :price_range, ->(min_price, max_price) { where(price: min_price..max_price) }
  scope :min_bedrooms, ->(bedrooms) { where('bedrooms >= ?', bedrooms) }
  scope :min_bathrooms, ->(bathrooms) { where('bathrooms >= ?', bathrooms) }
  scope :apartments, -> { where(property_type: 'apartment') }
  scope :houses, -> { where(property_type: 'house') }

  def cover_photo
    photos.order(:created_at).first
  end

  def cover_photo_url
    return nil unless cover_photo&.image&.attached?

    cover_photo.image_url
  end

  def photos_urls
    return [] if photos.empty?
    
    photos.includes(image_attachment: :blob).map(&:image_url).compact
  end

  def formatted_price
    ActionController::Base.helpers.number_to_currency(price, unit: 'R$ ', separator: ',', delimiter: '.')
  end

  def full_address
    "#{address}, #{city} - #{state}"
  end

  def property_type_humanized
    case property_type
    when 'house'
      'Casa'
    when 'apartment'
      'Apartamento'
    when 'condo'
      'Condomínio'
    when 'townhouse'
      'Sobrado'
    else
      property_type.humanize
    end
  end
end
