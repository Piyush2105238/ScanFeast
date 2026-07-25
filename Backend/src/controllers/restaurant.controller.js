import {
  loginRestaurantService,
  registerRestaurantService,
  restaurantDetailsService,
} from "../services/restaurant.service.js";
import { cookieOption } from "../utils/cookieOptions.js";

export const registerRestaurant = async (req, res, next) => {
  const { name, email, password } = req.body;
  const restaurant = await registerRestaurantService({
    name,
    email,
    password,
  });
  const token = restaurant.generateToken();
  res.cookie("token", token, cookieOption);

  res.status(201).json({ restaurant, token });
};

export const loginRestaurant = async (req, res, next) => {
  const { email, password } = req.body;
  const restaurant = await loginRestaurantService({ email, password });
  const token = restaurant.generateToken();
  res.cookie("token", token, cookieOption);
  res.status(200).json({ restaurant, token });
};

export const restaurantDetails = async (req, res, next) => {
  const restaurant = await restaurantDetailsService({
    id: req.restaurant.id,
  });

  res.status(200).json({ restaurant });
};
