class Booking < ApplicationRecord
  validates :room, inclusion: { in: %w[Oak Ash] }
  validates :day, format: { with: /\A\d{4}-\d{2}-\d{2}\z/ }
  validates :start_minute, inclusion: { in: 540..990 }
  validate :room_available, on: :create

  def room_available
    return unless start_minute

    if Booking.where(day: day, start_minute: start_minute).exists?
      errors.add(:base, "Slot already booked")
    end
  end
end
