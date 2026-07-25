import { getMenuService } from "../services/customer.service.js";

export const getMenuController = async (req, res) => {
  const tableId = req.params.tableId;
  const menuItems = await getMenuService(tableId);
  res.status(200).json({
    success: true,
    data: menuItems,
  });
};
