class Photo < ApplicationRecord
  belongs_to :property
  has_one_attached :image

  def image_url
    return nil unless image.attached?

    Rails.application.routes.url_helpers.rails_blob_url(image, host: 'http://localhost:3001')
  end
end