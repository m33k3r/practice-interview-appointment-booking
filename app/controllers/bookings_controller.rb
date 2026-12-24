class BookingsController < ApplicationController
  def index
    render json: Booking.order(:day, :start_minute)
  end

  def cancel
    Booking.find(params[:id]).destroy!
    render json: { cancelled: true }
  end
  def create
    booking = Booking.create!(params.permit(:day, :room, :start_minute))
    render json: booking, status: 201
  end
end
