class CreatePhotos < ActiveRecord::Migration[8.0]
  def change
    create_table :photos do |t|
      t.references :property, null: false, foreign_key: true

      t.timestamps
    end

    add_index :photos, [:property_id, :created_at]
  end
end
