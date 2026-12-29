require_relative "../rails_helper"

RSpec.describe "Starter health", type: :request do
  it "confirms the API is reachable before any domain data exists" do
    get "/api/health"
    expect(response).to have_http_status(:ok)
    expect(response.parsed_body).to eq("status" => "ok")
  end
end
