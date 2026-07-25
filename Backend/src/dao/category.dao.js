import categoryModel from "../models/category.model.js";

export const createCategory = async (categoryData) => {
  const category = await categoryModel.create(categoryData);
  return category;
};

export const findCategoryById = async (categoryId) => {
  const category = await categoryModel.findOne({ _id: categoryId });
  return category;
};

export const findCategoryByRestaurantId = async (restaurantId) => {
  const categories = await categoryModel.find({ restaurantId });
  return categories;
};
export const findCategoryByRestaurantIdAndName = async (categoryData) => {
  const { restaurantId, name } = categoryData;
  const category = await categoryModel.findOne({ restaurantId, name });
  return category;
};
