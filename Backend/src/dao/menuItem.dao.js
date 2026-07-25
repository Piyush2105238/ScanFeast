import MenuItemModel from "../models/menuItem.model.js";

export const updateMenuItem = async ({
  restaurantId,
  menuItemId,
  updateData,
}) => {
  return await MenuItemModel.findOneAndUpdate(
    { _id: menuItemId, restaurantId },
    updateData,
    { new: true }
  ).populate({
    path: "categoryId",
    select: "name description",
  });
};

export const deleteMenuItem = async ({ restaurantId, menuItemId }) => {
  return await MenuItemModel.findOneAndDelete({
    _id: menuItemId,
    restaurantId,
  });
};

export const createMenuItem = async (menuItemData) => {
  const menuItem = await MenuItemModel.create(menuItemData);
  return menuItem;
};

export const findMenuItemByRestaurantId = async (restaurantId) => {
  return await MenuItemModel.find({ restaurantId }).populate({
    path: "categoryId",
    select: "name description",
  });
};

export const findMenuItem = async (categoryData) => {
  const { restaurantId, name, categoryId } = categoryData;
  const menuItem = await MenuItemModel.findOne({
    restaurantId,
    name,
    categoryId,
  });
  return menuItem;
};
