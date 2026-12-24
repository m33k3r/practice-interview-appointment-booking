require_relative "../rails_helper"

RSpec.describe "Consultations", type: :request do
  let!(:record) { Booking.create!(room: "Oak", day: "2027-05-10", start_minute: 600) }


  it "lists the saved booking" do
    get "/api/bookings"
    expect(response).to have_http_status(:ok)
    expect(response.parsed_body.first.fetch("id")).to eq(record.id)
  end

  it "cancels a consultation" do
    delete "/api/bookings/#{record.id}/cancel"
    expect(Booking.exists?(record.id)).to be(false)
  end
end
