class CreateBookings < ActiveRecord::Migration[8.1]
  def change
    create_table :bookings do |t|
      t.string :room, null: false
      t.string :day, null: false
      t.integer :start_minute, null: false
      t.timestamps
    end

  end
end
