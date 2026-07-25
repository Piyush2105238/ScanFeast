import { getMenu } from "../dao/customer.dao.js";
import { findTableById } from "../dao/table.dao.js";

export const getMenuService = async (tableId) => {
  try {
    const table = await findTableById(tableId);
    if (!table) {
      throw new Error("Table not found");
    }
    if (table.status !== "available") {
      throw new Error("Table is not available for ordering");
    }
    const restaurantId = table.restaurantId;
    if (!restaurantId) {
      throw new Error("Restaurant not found");
    }
    const menuItems = await getMenu(restaurantId);
    return menuItems;
  } catch (err) {
    throw err;
  }
};
