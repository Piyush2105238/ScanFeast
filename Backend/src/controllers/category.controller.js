import {
  addCategoryService,
  getAllCategoryService,
} from "../services/category.service.js";

export const addCategory = async (req, res) => {
  const { restaurant } = req;
  const { name, description } = req.body;
  const category = await addCategoryService({
    restaurantId: restaurant.id,
    name,
    description,
  });
  return res.status(201).json(category);
};

export const getAllCategory = async (req, res) => {
  const { restaurant } = req;
  const categories = await getAllCategoryService(restaurant);
  return res.status(200).json({ categories });
};
