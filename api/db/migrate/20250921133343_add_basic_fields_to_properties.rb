class AddBasicFieldsToProperties < ActiveRecord::Migration[8.0]
  def change
    add_column :properties, :price, :decimal, precision: 10, scale: 2
    add_column :properties, :address, :string
    add_column :properties, :city, :string
    add_column :properties, :state, :string
    add_column :properties, :zip_code, :string
    add_column :properties, :bedrooms, :integer, default: 0
    add_column :properties, :bathrooms, :integer, default: 0
    add_column :properties, :area, :decimal, precision: 8, scale: 2
    add_column :properties, :description, :text
    add_column :properties, :property_type, :string, default: 'house'

    reversible do |dir|
      dir.up do
        Property.reset_column_information
        Property.update_all(
          price: 500000.00,
          address: 'Endereço não informado',
          city: 'São Paulo',
          state: 'SP',
          bedrooms: 2,
          bathrooms: 1,
          property_type: 'house'
        )
      end
    end

    change_column_null :properties, :price, false
    change_column_null :properties, :address, false
    change_column_null :properties, :city, false
    change_column_null :properties, :state, false
    change_column_null :properties, :bedrooms, false
    change_column_null :properties, :bathrooms, false
    change_column_null :properties, :property_type, false

    add_index :properties, :city
    add_index :properties, :state
    add_index :properties, :property_type
    add_index :properties, :price
  end
end
