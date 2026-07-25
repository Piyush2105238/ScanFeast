import {
  createCategory,
  findCategoryByRestaurantId,
  findCategoryByRestaurantIdAndName,
} from "../dao/category.dao.js";

export const addCategoryService = async (categoryData) => {
  const categoryDetails = await findCategoryByRestaurantIdAndName(categoryData);
  if (categoryDetails) throw new Error("category already exists");
  const category = await createCategory(categoryData);

  return category;
};

export const getAllCategoryService = async (restaurant) => {
  const category = await findCategoryByRestaurantId(restaurant.id);

  return category;
};
