class Expense < ApplicationRecord
  belongs_to :category
  validates :date, presence: true
  validate :date_cannot_be_future

  private

  # added validation in backend if frontend validation bypassed
  def date_cannot_be_future
    if date.present? && date > Date.today
      errors.add(:date, "cannot be a future date. Please select a valid date.")
    end
  end
end
