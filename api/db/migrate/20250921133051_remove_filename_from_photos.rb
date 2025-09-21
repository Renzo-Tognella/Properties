class RemoveFilenameFromPhotos < ActiveRecord::Migration[8.0]
  def change
    remove_column :photos, :filename, :string
  end
end
