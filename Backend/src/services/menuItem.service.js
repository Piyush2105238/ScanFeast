import {
  createMenuItem,
  findMenuItem,
  findMenuItemByRestaurantId,
  updateMenuItem,
  deleteMenuItem,
} from "../dao/menuItem.dao.js";
const { uploadImageToCloudinary } = await import("../utils/uploadImage.js");


export const updateMenuItemService = async ({ restaurantId, menuItemId, ...updateData }) => {
  if (updateData.image) {
    const imageUrl = await uploadImageToCloudinary(updateData.image, updateData.imageName);
    updateData.image_url = imageUrl;
    delete updateData.image;
    delete updateData.imageName;
  }
  const updated = await updateMenuItem({ restaurantId, menuItemId, updateData });
  return updated;
};

export const deleteMenuItemService = async ({ restaurantId, menuItemId }) => {
  const deleted = await deleteMenuItem({ restaurantId, menuItemId });
  return deleted;
};

export const addMenuItemService = async (menuItemData) => {
  const menuItemDetails = await findMenuItem(menuItemData);
  if (menuItemDetails) throw new Error("menu item already exists");

  if (menuItemData.image) {
    const imageUrl = await uploadImageToCloudinary(menuItemData.image, menuItemData.imageName);
    menuItemData.image_url = imageUrl;
    delete menuItemData.image;
    delete menuItemData.imageName;
  }

  const menuItem = await createMenuItem(menuItemData);

  return menuItem;
};

export const getAllMenuItemService = async (restaurant) => {
  const { id } = restaurant;
  const menuItems = await findMenuItemByRestaurantId(id);
  return menuItems;
};
