import { getDB } from '../../config/connect.js';

export const getFoodsByRestaurant = async (request, reply) => {
  try {
    const { restaurantId } = request.params;
    const db = getDB();
    const [foods] = await db.execute(
      'SELECT * FROM food_items WHERE restaurant_id = ? AND status = "available"',
      [restaurantId]
    );
    reply.send(foods);
  } catch (error) {
    reply.code(500).send({ error: 'Failed to fetch food items' });
  }
};

export const createFoodItem = async (request, reply) => {
  try {
    const { restaurant_id, name, description, price, category, image_url } = request.body;
    const db = getDB();
    
    const [result] = await db.execute(
      'INSERT INTO food_items (restaurant_id, name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?, ?)',
      [restaurant_id, name, description, price, category, image_url]
    );
    
    reply.send({ id: result.insertId, message: 'Food item created successfully' });
  } catch (error) {
    reply.code(500).send({ error: 'Failed to create food item' });
  }
};
