Rails.application.routes.draw do
  get "/api/health", to: "health#show"
end
