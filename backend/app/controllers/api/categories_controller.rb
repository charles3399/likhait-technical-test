class Api::CategoriesController < ApplicationController
  def index
    categories = Category.order(:name)
    render json: categories
  end

  # added an api endpoint to create categories
  def create
    category = Category.new(category_params)

    if category.save
      render json: category, status: :created
    else
      render json: { errors: category.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  # require category name in params and permit only name to prevent mass assignment vulnerabilities
  def category_params
    params.require(:category).permit(:name)
  end
end
