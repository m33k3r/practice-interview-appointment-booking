if Rails.env.development? && Booking.none?
  Booking.create!(room: "Oak", day: "2027-05-10", start_minute: 600)
  Booking.create!(room: "Ash", day: "2027-05-10", start_minute: 660)
  Booking.create!(room: "Oak", day: "2027-05-11", start_minute: 540)
end
