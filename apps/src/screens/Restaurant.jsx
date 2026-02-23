import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, StatusBar, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useCart } from '../context/CartContext';

const Restaurant = ({ route, navigation }) => {
  const { restaurant } = route.params;
  const { cart, addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedItems, setExpandedItems] = useState({});
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMenuItems = async () => {
    try {
      const response = await fetch(`http://10.0.2.2:5000/api/menu-items/${restaurant.id}`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      setMenuItems(data);
    } catch (error) {
      console.error("Menu Fetch Error:", error);
      setMenuItems(getMenuByRestaurant(restaurant.id));
    } finally {
      setLoading(false);
    }
  };
  
  const getMenuByRestaurant = (restaurantId) => {
    const menus = {
      1: [
        { id: 1, name: 'Big Mac', price: 299, category: 'Non-Veg', image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
        { id: 2, name: 'McVeggie', price: 199, category: 'Veg', image_url: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400' },
      ],
      3: [
        { id: 1, name: 'Original Whopper Veg', price: 189, category: 'Veg', image_url: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/FOOD_CATALOG/IMAGES/CMS/2024/11/29/dc90cc06-f883-430d-be4b-75141c8064d9_6b832721-694c-4df4-96f0-308388144da0.jpg' },
        { id: 2, name: 'Original Whopper Chicken', price: 209, category: 'Non-Veg', image_url: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/FOOD_CATALOG/IMAGES/CMS/2024/11/29/523da59d-365f-47bc-bb93-5583508104e9_c9077a2b-eab2-4acf-85f0-d7a357c4757a.jpg' },
      ],
      4: [
        { id: 1, name: 'Italian Pizza', price: 299, category: 'Veg', image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400' },
        { id: 2, name: 'Chicken Pizza', price: 399, category: 'Non-Veg', image_url: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400' },
      ]
    };
    return menus[restaurantId] || [];
  };

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const filteredMenu = menuItems.filter(item => 
    selectedCategory === 'All' || item.category === selectedCategory
  );

  const toggleExpanded = (itemId) => {
    setExpandedItems(prevState => ({
      ...prevState,
      [itemId]: !prevState[itemId]
    }));
  };

  const handleAddToCart = (item) => {
    addToCart(item, restaurant);
  };

  const getItemQuantity = (itemId) => {
    const cartItem = cart.items.find(item => item.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  const renderMenuItem = ({ item }) => {
    const isExpanded = expandedItems[item.id];
    const shouldTruncate = item.description && item.description.length > 100;
    const displayDescription = shouldTruncate && !isExpanded 
      ? item.description.substring(0, 100) + '...' 
      : item.description;
    const quantity = getItemQuantity(item.id);

    return (
      <View style={styles.menuItem}>
        <View style={styles.menuDetails}>
          <Text style={styles.menuName}>{item.name}</Text>
          <Text style={styles.menuPrice}>₹{item.price}</Text>
          {item.description && (
            <View style={styles.descriptionContainer}>
              <Text style={styles.menuDescription}>
                {displayDescription}
                {shouldTruncate && (
                  <TouchableOpacity onPress={() => toggleExpanded(item.id)}>
                    <Text style={styles.moreText}>
                      {isExpanded ? ' less' : ' more'}
                    </Text>
                  </TouchableOpacity>
                )}
              </Text>
            </View>
          )}
        </View>
        <View style={styles.menuImageContainer}>
          <Image source={{ uri: item.image_url }} style={styles.menuImage} />
          <TouchableOpacity style={styles.addButton}
           onPress={() => handleAddToCart(item)}>
            <Text style={styles.addButtonText}>
              {quantity > 0 ? `ADD (${quantity})` : 'ADD'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#cc4400" barStyle="light-content" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{restaurant.name}</Text>
        {cart.items.length > 0 && (
          <TouchableOpacity 
            style={styles.cartButton}
            onPress={() => navigation.navigate('Cart')}
          >
            <Icon name="cart" size={24} color="#fff" />
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cart.items.length}</Text>
            </View>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView>
        <Image source={{ uri: restaurant.image_url || 'https://via.placeholder.com/400' }} style={styles.restaurantImage} />
        
        <View style={styles.restaurantInfo}>
          <Text style={styles.restaurantName}>{restaurant.name}</Text>
          <Text style={styles.restaurantDescription}>{restaurant.description || ''}</Text>
          <View style={styles.infoRow}>
            <Text style={styles.rating}>⭐ {restaurant.rating || 'N/A'}</Text>
            <Text style={styles.deliveryTime}>{restaurant.deliveryTime || ''}</Text>
            <Text style={styles.offer}>{restaurant.offer || ''}</Text>
          </View>
        </View>

        <View style={styles.categories}>
          {['All', 'Veg', 'Non-Veg'].map(category => (
            <TouchableOpacity
              key={category}
              style={[styles.categoryButton, selectedCategory === category && styles.activeCategoryButton]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[styles.categoryText, selectedCategory === category && styles.activeCategoryText]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <FlatList
          data={filteredMenu}
          renderItem={renderMenuItem}
          keyExtractor={item => item.id?.toString() || Math.random().toString()}
          scrollEnabled={false}
        />
      </ScrollView>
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
  headerTitle: { fontSize: 20, color: '#fff', fontWeight: 'bold', marginLeft: 16, flex: 1 },
  cartButton: { position: 'relative' },
  cartBadge: { position: 'absolute', top: -8, right: -8, backgroundColor: '#ff4444', borderRadius: 10,
    minWidth: 20, height: 20, justifyContent: 'center', alignItems: 'center'},
  cartBadgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  restaurantImage: { width: '100%', height: 200, resizeMode: 'cover' },
  restaurantInfo: { padding: 16 },
  restaurantName: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  restaurantDescription: { fontSize: 16, color: '#666', marginBottom: 8 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between' },
  rating: { color: '#ff6b35', fontWeight: 'bold' },
  deliveryTime: { color: '#666' },
  offer: { color: '#ff6b35', fontWeight: 'bold' },
  categories: { flexDirection: 'row', justifyContent: 'center', padding: 16, gap: 10 },
  categoryButton: { backgroundColor: '#f0f0f0', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 16 },
  activeCategoryButton: { backgroundColor: '#cc4400' },
  categoryText: { color: '#666', fontWeight: 'bold' },
  activeCategoryText: { color: '#fff' },
  menuItem: { flexDirection: 'row', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  menuDetails: { flex: 1, paddingRight: 16 },
  menuName: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  menuPrice: { fontSize: 16, color: '#cc4400', fontWeight: 'bold', marginBottom: 8 },
  descriptionContainer: { flex: 1 },
  menuDescription: { fontSize: 14, color: '#666', lineHeight: 20 },
  moreText: { color: '#cc4400', fontWeight: 'bold' },
  menuImageContainer: { position: 'relative' },
  menuImage: { width: 100, height: 100, borderRadius: 8 },
  addButton: { position: 'absolute', bottom: 8, right: 8, backgroundColor: '#cc4400', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 4 },
  addButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
});

export default Restaurant;