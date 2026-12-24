require_relative "boot"
require "rails"
require "active_record/railtie"
require "action_controller/railtie"

Bundler.require(*Rails.groups)

module Practice
  class Application < Rails::Application
    config.load_defaults 8.1
    config.api_only = true
    config.active_record.schema_format = :ruby
  end
end
