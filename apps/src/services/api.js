import AsyncStorage from "@react-native-async-storage/async-storage";
// Update apps/src/services/api.js
const BASE_URL = __DEV__ 
  ? 'http://10.0.2.2:5000/api'  // Android emulator
  : 'http://localhost:5000/api'; // real device

const getAuthHeaders = async () => {
  const token = await AsyncStorage.getItem('userToken');
  return token ? { 
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  } : { 'Content-Type': 'application/json' };
};

export const api = {
  // Restaurants
  getRestaurants: () => fetch(`${BASE_URL}/restaurants`).then(res => res.json()),
  
  // Menu Items  
  getMenuItems: (restaurantId) => 
    fetch(`${BASE_URL}/menu-items/${restaurantId}`).then(res => res.json()),
  
  // Auth
  register: (userData) =>
    fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(userData)
    }).then(res => res.json()),
    
  login: (credentials) =>
    fetch(`${BASE_URL}/auth/login`, {
      method: 'POST', 
      headers: getAuthHeaders(),
      body: JSON.stringify(credentials)
    }).then(res => res.json()),
  
  // Orders
  createOrder: async (orderData) => {
    const headers = await getAuthHeaders();
    return fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers,
      body: JSON.stringify(orderData)
    }).then(res => res.json());
  },
    
  getUserOrders: async () => {
    const headers = await getAuthHeaders();
    return fetch(`${BASE_URL}/orders/user`, {
      headers
    }).then(res => res.json());
  },
};
