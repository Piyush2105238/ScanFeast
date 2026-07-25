import { useCallback, useEffect, useMemo, useState } from "react";
import MenuItemCard from "../../Components/customer/MenuItemCard";
import Cart from "../../Components/customer/cart";
import { Search, ShoppingBasketIcon } from "lucide-react";
import { getRouteApi } from "@tanstack/react-router";
import { getAllMenuItemsByTableId } from "../../api/customer.api";

const route = getRouteApi("/menu/$id");

const CustomerMenu = () => {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const tableId = route.useParams().id;
  const fetchData = useCallback(async (tableId) => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllMenuItemsByTableId(tableId);
      setMenu(data);
    } catch (err) {
      setError("Failed to fetch menu items.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(tableId);
  }, [fetchData]);

  const filteredMenu = useMemo(
    () =>
      menu.filter(
        (item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.description?.toLowerCase().includes(search.toLowerCase())
      ),
    [menu, search]
  );

  const groupedMenu = useMemo(
    () =>
      filteredMenu.reduce((acc, item) => {
        const catId =
          item.categoryId?._id || item.categoryId || "uncategorized";
        if (!acc[catId]) acc[catId] = { category: item.categoryId, items: [] };
        acc[catId].items.push(item);
        return acc;
      }, {}),
    [filteredMenu]
  );

  // Cart state: { [itemId]: count }
  // Restore cart from sessionStorage if present
  const [cart, setCart] = useState(() => {
    const storedCart = sessionStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : {};
  });
  const [showCart, setShowCart] = useState(false);
  // Store cart, tableId, and menu in sessionStorage whenever cart or menu changes
  useEffect(() => {
    sessionStorage.setItem("cart", JSON.stringify(cart));
    sessionStorage.setItem("tableId", tableId);
    sessionStorage.setItem("menu", JSON.stringify(menu));
  }, [cart, tableId, menu]);

  // Open cart modal if returning from failed payment
  useEffect(() => {
    if (sessionStorage.getItem("showCartModal") === "true") {
      setShowCart(true);
      sessionStorage.removeItem("showCartModal");
    }
  }, []);

  const handleAdd = (itemId) => {
    setCart((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
  };
  const handleRemove = (itemId) => {
    setCart((prev) => {
      const count = prev[itemId] || 0;
      if (count <= 1) {
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: count - 1 };
    });
  };
  const cartCount = Object.values(cart).reduce((sum, n) => sum + n, 0);

  const handleClearCart = () => {
    setCart({});
    sessionStorage.removeItem("cart");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="container mx-auto p-4">
        {showCart && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="relative">
              <Cart
                cart={cart}
                menu={menu}
                tableId={tableId}
                setShowCart={setShowCart}
                setCart={setCart}
              />
            </div>
          </div>
        )}
        <div className="mt-8">
          <div className="p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b bg-white rounded-md">
            <h2 className="text-xl font-semibold">Menu Items</h2>
            <div className="flex flex-wrap gap-2 items-center">
              <input
                type="text"
                placeholder="Search items..."
                className="border px-3 py-2 rounded w-full md:w-64"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search menu items"
              />
              <button
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded flex items-center"
                tabIndex={-1}
                aria-hidden="true"
                disabled
              >
                <Search className="w-4 h-4 mr-2" /> Search
              </button>
              <button
                className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded flex items-center ml-2 relative"
                onClick={() => setShowCart(true)}
                disabled={cartCount === 0}
              >
                <ShoppingBasketIcon className="mr-2" />
                Order
                {cartCount > 0 && (
                  <span className="ml-2 bg-white text-blue-700 rounded-full px-2 py-0.5 text-xs font-bold border border-blue-600">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                className="px-4 py-2 bg-red-500 text-white hover:bg-red-600 rounded flex items-center ml-2"
                onClick={handleClearCart}
                disabled={cartCount === 0}
              >
                Clear Cart
              </button>
            </div>
          </div>
          <div className="p-4">
            {loading ? (
              <div className="text-center text-gray-500">
                Loading menu items...
              </div>
            ) : error ? (
              <div className="text-center text-red-500">{error}</div>
            ) : Object.entries(groupedMenu).length > 0 ? (
              Object.entries(groupedMenu).map(
                ([catId, { category, items }]) => (
                  <div key={catId} className="mb-10">
                    <h3 className="text-2xl font-bold mb-4 text-blue-700">
                      {category.name.toUpperCase() || "Uncategorized"}
                    </h3>
                    <div className="flex flex-wrap gap-4 pb-2 justify-normal items-stretch mx-auto w-full snap-x snap-mandatory">
                      {items.map((item) => {
                        const count = cart[item._id] || 0;
                        return (
                          <MenuItemCard
                            key={item._id}
                            item={item}
                            count={count}
                            onAdd={() => handleAdd(item._id)}
                            onRemove={() => handleRemove(item._id)}
                          />
                        );
                      })}
                    </div>
                  </div>
                )
              )
            ) : (
              <div className="col-span-full text-center text-gray-500">
                No menu items found.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerMenu;
