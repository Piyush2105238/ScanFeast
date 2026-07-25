import {
  addMenuItemService,
  getAllMenuItemService,
  updateMenuItemService,
  deleteMenuItemService,
} from "../services/menuItem.service.js";

const changeAvailability = async (req, res) => {
  const { restaurant } = req;
  const { id } = req.params;
  const { isAvailable } = req.body;
  try {
    const updated = await updateMenuItemService({
      restaurantId: restaurant.id,
      menuItemId: id,
      isAvailable,
    });
    if (!updated)
      return res.status(404).json({ message: "Menu item not found" });
    return res.status(200).json(updated);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

const editMenuItem = async (req, res) => {
  const { restaurant } = req;
  const { id } = req.params;
  const updateData = req.body;
  let imageBuffer = null;
  let imageName = null;
  if (req.file) {
    imageBuffer = req.file.buffer;
    imageName = req.file.originalname;
  }
  try {
    const updated = await updateMenuItemService({
      restaurantId: restaurant.id,
      menuItemId: id,
      ...updateData,
      ...(imageBuffer && { image: imageBuffer, imageName }),
    });
    if (!updated)
      return res.status(404).json({ message: "Menu item not found" });
    return res.status(200).json(updated);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

const deleteMenuItem = async (req, res) => {
  const { restaurant } = req;
  const { id } = req.params;
  try {
    const deleted = await deleteMenuItemService({
      restaurantId: restaurant.id,
      menuItemId: id,
    });
    if (!deleted)
      return res.status(404).json({ message: "Menu item not found" });
    return res.status(200).json({ message: "Menu item deleted" });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};
const addMenuItem = async (req, res) => {
  const { restaurant } = req;
  const { name, categoryId, description, price, isVegetarian } = req.body;
  let imageBuffer = null;
  let imageName = null;
  if (req.file) {
    imageBuffer = req.file.buffer;
    imageName = req.file.originalname;
  }
  const menuItem = await addMenuItemService({
    restaurantId: restaurant.id,
    name,
    categoryId,
    description,
    price,
    isVegetarian,
    ...(imageBuffer && { image: imageBuffer, imageName }),
  });
  return res.status(201).json(menuItem);
};

const getAllMenuItem = async (req, res) => {
  const { restaurant } = req;
  const menuItems = await getAllMenuItemService(restaurant);
  res.status(200).json({ menuItems });
};

export {
  addMenuItem,
  getAllMenuItem,
  editMenuItem,
  deleteMenuItem,
  changeAvailability,
};
