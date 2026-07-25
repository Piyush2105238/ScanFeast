import MenuItemModel from "../models/menuItem.model.js";

export const getMenu = async (restaurantId) => {
  try {
    const menuItems = await MenuItemModel.find(
      { restaurantId: restaurantId }
    ).populate({
    path: "categoryId",
    select: "name description",
  });
    return menuItems;
  } catch (err) {
    throw err;
  }
};
