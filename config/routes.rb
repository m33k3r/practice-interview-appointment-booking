Rails.application.routes.draw do
  scope :api do
    resources :bookings, only: [:index] do
      delete :cancel, on: :member
    end
    post "bookings", to: "bookings#create"
  end
end
