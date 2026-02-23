// apps/src/screens/Cart.jsx
import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, StatusBar, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Cart = ({ navigation }) => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

  // apps/src/screens/Cart.jsx
const handlePlaceOrder = async () => {
  const token = await AsyncStorage.getItem('userToken');
  const user = await AsyncStorage.getItem('user');
  
  console.log('🔑 Token:', token ? 'Present' : 'Missing');
  console.log('👤 User:', user ? JSON.parse(user) : 'Missing');
  
  if (!token) {
    Alert.alert('Error', 'Please login first');
    navigation.navigate('Login');
    return;
  }
  if (cart.items.length === 0) {
    Alert.alert('Empty Cart', 'Please add items to cart before placing order');
    return;
  }
  
  try {
    console.log('🛒 Cart data:', cart);
    console.log('🏪 Restaurant:', cart.restaurant);
    console.log('📦 Items:', cart.items);
    
    const orderData = {
       restaurant_id: Number(cart.restaurant.id),
      total_amount: Number(cart.total),
      items: cart.items.map(item => ({
        id: Number(item.id),
        quantity: Number(item.quantity),
        price: Number(item.price)
      })),
      delivery_address: "Default Address"
    };
    
    console.log('📤 Sending order data:', orderData);
    
    const result = await api.createOrder(orderData);
    console.log('📥 Order result:', result);
    
    if (result.orderId) {
     Alert.alert('Success', 'Order placed successfully!', [
        {
          text: 'OK',
          onPress: () => {
            clearCart();
            navigation.navigate('Main', 
              {screen: 'Orders'}
            ); 
          }
        }
      ]);
    } else {
      Alert.alert('Error', result.error || result.message || 'Failed to place order');
    }
  } catch (error) {
    console.error('❌ Order error:', error);
    Alert.alert('Error', `Failed to place order: ${error.message}`);
  }
};


  const renderCartItem = ({ item }) => (
    <View style={styles.cartItem}>
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>₹{item.price}</Text>
      </View>
      <View style={styles.quantityControls}>
        <TouchableOpacity 
          style={styles.quantityButton}
          onPress={() => updateQuantity(item.id, item.quantity - 1)}
        >
          <Text style={styles.quantityButtonText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{item.quantity}</Text>
        <TouchableOpacity 
          style={styles.quantityButton}
          onPress={() => updateQuantity(item.id, item.quantity + 1)}
        >
          <Text style={styles.quantityButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={() => removeFromCart(item.id)}>
        <Icon name="trash-outline" size={20} color="#ff4444" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#cc4400" barStyle="light-content" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cart</Text>
      </View>

      {cart.items.length === 0 ? (
        <View style={styles.emptyCart}>
          <Icon name="cart-outline" size={80} color="#ccc" />
          <Text style={styles.emptyCartText}>Your cart is empty</Text>
        </View>
      ) : (
        <>
          {cart.restaurant && (
            <View style={styles.restaurantInfo}>
              <Text style={styles.restaurantName}>{cart.restaurant.name}</Text>
            </View>
          )}
          
          <FlatList
            data={cart.items}
            renderItem={renderCartItem}
            keyExtractor={item => item.id.toString()}
            style={styles.cartList}
          />
          
          <View style={styles.footer}>
            <View style={styles.totalContainer}>
              <Text style={styles.totalText}>Total: ₹{cart.total}</Text>
            </View>
            <TouchableOpacity style={styles.placeOrderButton} onPress={handlePlaceOrder}>
              <Text style={styles.placeOrderText}>Place Order</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#cc4400',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 10 : 50,
  },
  headerTitle: { fontSize: 20, color: '#fff', fontWeight: 'bold', marginLeft: 16 },
  restaurantInfo: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  restaurantName: { fontSize: 18, fontWeight: 'bold' },
  cartList: { flex: 1 },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  itemDetails: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  itemPrice: { fontSize: 14, color: '#cc4400' },
  quantityControls: { flexDirection: 'row', alignItems: 'center', marginRight: 16 },
  quantityButton: {
    backgroundColor: '#cc4400',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center'
  },
  quantityButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  quantity: { marginHorizontal: 16, fontSize: 16, fontWeight: 'bold' },
  emptyCart: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyCartText: { fontSize: 18, color: '#ccc', marginTop: 16 },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  totalContainer: { marginBottom: 16 },
  totalText: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  placeOrderButton: {
    backgroundColor: '#cc4400',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center'
  },
  placeOrderText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});

export default Cart;
