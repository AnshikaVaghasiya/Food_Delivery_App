import mysql from 'mysql2/promise';
import 'dotenv/config';

const seedData = async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'orderfood'
  });

  // Insert restaurants
  const restaurants = [
    ['McDonald\'s', 'Fast food restaurant', 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400', '20-30 mins', '20% OFF'],
    ['Burger King', 'Home of the Whopper', 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400', '25-35 mins', 'Buy 1 Get 1'],
    ['Pizza Hut', 'Pizza delivery', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400', '30-40 mins', 'Free Delivery']
  ];

  for (const restaurant of restaurants) {
    await connection.execute(
      'INSERT INTO restaurants (name, description, image_url, delivery_time, offer) VALUES (?, ?, ?, ?, ?)',
      restaurant
    );
  }

  // Insert food items
  const foods = [
    [1, 'Big Mac', 'Iconic burger', 299, 'Non-Veg', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400'],
    [1, 'McVeggie', 'Vegetarian burger', 199, 'Veg', 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400'],
    [2, 'Whopper', 'Flame grilled', 209, 'Non-Veg', 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400'],
    [3, 'Margherita Pizza', 'Classic pizza', 399, 'Veg', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400']
  ];

  for (const food of foods) {
    await connection.execute(
      'INSERT INTO food_items (restaurant_id, name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?, ?)',
      food
    );
  }

  console.log('Sample data inserted successfully');
  await connection.end();
};

seedData();
