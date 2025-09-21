require 'rails_helper'

RSpec.describe Photo, type: :model do
  describe 'associations' do
    it { should belong_to(:property) }
    it { should have_one_attached(:image) }
  end

  describe '#image_url' do
    let(:property) { create(:property) }
    let(:photo) { create(:photo, property: property) }

    it 'returns the image URL when image is attached' do
      expect(photo.image_url).to be_present
    end

    context 'when no image is attached' do
      let(:photo_without_image) { build(:photo, property: property) }

      before do
        photo_without_image.image = nil
        photo_without_image.save(validate: false)
      end

      it 'returns nil' do
        expect(photo_without_image.image_url).to be_nil
      end
    end
  end
end