import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TextInput, StatusBar, TouchableOpacity, ScrollView, FlatList, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const Home = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [restaurantItems, setRestaurantItems] = useState([]);

  const foodItems = [
    {
      id: 1, name: 'La Milano Pizzeria', category: 'Veg', rating: 4.5, price: 199, restaurantId: 4,
      image_url: 'https://img.freepik.com/free-photo/pizza-pizza-filled-with-tomatoes-salami-olives_140725-1200.jpg?semt=ais_hybrid&w=740&q=80'
    },
    {
      id: 2, name: 'Burger King', category: 'Non-Veg', rating: 4.2, price: 69, restaurantId: 3,
      image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400'
    },
  ];

  const mindItems = [
    { id: 1, image_url: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/6ef07bda-b707-48ea-9b14-2594071593d1_Pizzas.png' },
    { id: 2, image_url: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/6ef07bda-b707-48ea-9b14-2594071593d1_Dosa.png' },
    { id: 3, image_url: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/8f508de7-e0ac-4ba8-b54d-def9db98959e_burger.png' },
    { id: 4, image_url: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/f1263395-5d4a-4775-95dc-80ab6f3bbd89_pasta.png' },
    { id: 5, image_url: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/8f508de7-e0ac-4ba8-b54d-def9db98959e_cake.png'},
    { id: 6, image_url: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/6ef07bda-b707-48ea-9b14-2594071593d1_Biryani.png' },
    { id: 7, image_url: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2025/1/24/05a939eb-fd4e-4308-b989-d1c54f4421b3_northindian1.png' },
    { id: 8, image_url: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/6ef07bda-b707-48ea-9b14-2594071593d1_Noodles.png' },
    { id: 9, image_url: 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_288,h_360/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/2/8f508de7-e0ac-4ba8-b54d-def9db98959e_chocolate%20icecream.png' },
  ];

  const fetchRestaurants = async () => {
    try {
      const response = await fetch("http://10.0.2.2:5000/api/restaurants"); 
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      setRestaurantItems(data);
    } catch (error) {
      console.error("Restaurant Fetch Error:", error);
      setRestaurantItems([]);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);  
  
  const filteredItems = foodItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });  
  
  const renderMindItem = ({ item }) => (
    <View style={styles.mindCart}>
      <Image source={{ uri: item.image_url }} style={styles.mindImage} />
    </View>
  );

  // const renderRestaurantItem = ({ item }) => (
  //   <TouchableOpacity style={styles.restaurantCard}
  //   onPress={() => navigation.navigate('Restaurant', { restaurant: item, restaurantId: item.id || item._id })}>
  //     <Image source={{ uri: item.image_url || 'https://via.placeholder.com/160' }} style={styles.restaurantImage} />
  //     <View style={styles.restaurantDetails}>
  //       <Text style={styles.restaurantName}>{item.name}</Text>
  //       <View style={styles.restaurantInfo}>
  //         <Text style={styles.restaurantRating}>⭐{item.rating || 'N/A'}</Text>
  //         <Text style={styles.restaurantDeliveryTime}>{item.deliveryTime || ''}</Text>
  //       </View>
  //       <Text style={styles.restaurantOffer}>{item.offer || ''}</Text>
  //       <Text style={styles.restaurantDescription}>{item.description || ''}</Text>
  //     </View>
  //   </TouchableOpacity>
  // );
const renderRestaurantItem = ({ item }) => (
  <TouchableOpacity
    style={styles.restaurantCard}
    onPress={() =>
      navigation.navigate('Restaurant', {
        restaurant: item,
        restaurantId: item.id
      })
    }
  >
    <Image
      source={{ uri: item.image_url || 'https://via.placeholder.com/160' }}
      style={styles.restaurantImage}
    />

    <View style={styles.restaurantDetails}>
      <Text style={styles.restaurantName}>{item.name}</Text>

      <View style={styles.restaurantInfo}>
        <Text style={styles.restaurantRating}>⭐ {item.rating || 'N/A'}</Text>
        <Text style={styles.restaurantDeliveryTime}>
          {item.delivery_time || ''}
        </Text>
      </View>

      {item.offer ? (
        <Text style={styles.restaurantOffer}>{item.offer}</Text>
      ) : null}

      {item.description ? (
        <Text
          style={styles.restaurantDescription}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {item.description}
        </Text>
      ) : null}
    </View>
  </TouchableOpacity>
);

  const renderFoodItem = ({ item }) => (
    <TouchableOpacity>
      <View>
        <View style={styles.foodCard}>
          <View style={styles.foodImageContainer}>
            <Image source={{ uri: item.image_url }} style={styles.foodImage} />
            <View style={styles.priceOverlay}>
              <Text style={styles.priceText1}>STARTS</Text>
              <Text style={styles.priceText}>@ ₹{item.price}</Text>
            </View>
          </View>
        </View>
        <View style={styles.foodDetails}>
          <Text style={styles.foodName}>{item.name}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#cc4400" barStyle="light-content" />
      <View style={styles.header}>
        <View style={styles.topRow}>
          <Text style={styles.title}>Order Food</Text>
          <TouchableOpacity style={styles.profileButton}>
            <FontAwesome name="user-o" size={26} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.searchContainer}>
          <Icon name="search" size={22} color="#888" style={styles.searchIcon} />
          <TextInput
            placeholder="Search"
            placeholderTextColor="#888"
            value={searchText}
            onChangeText={setSearchText}
            style={styles.input}
          />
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
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>All Items</Text>
          <FlatList
            data={filteredItems}
            renderItem={renderFoodItem}
            keyExtractor={item => item.id.toString()}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            scrollEnabled={true}
          />
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle1}>What's on your mind?</Text>
          <FlatList
            data={mindItems}
            renderItem={renderMindItem}
            keyExtractor={item => item.id.toString()}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            scrollEnabled={true}
          />
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Restaurants ({restaurantItems.length})</Text>
          <FlatList 
            data={restaurantItems}
            renderItem={renderRestaurantItem}
            keyExtractor={item => item.id?.toString() || Math.random().toString()}
            horizontal={false}
            showsVerticalScrollIndicator={false}
            scrollEnabled={true}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#cc4400',
    padding: 16,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 10 : 50,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  profileButton: { position: 'relative', padding: 8 },
  title: { fontSize: 30, color: '#fff2e6', fontWeight: 'bold', marginBottom: 15 },
  searchContainer: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 30, paddingHorizontal: 12, paddingVertical: 8, elevation: 5
  },
  searchIcon: { marginRight: 8 },
  input: { flex: 1, fontSize: 16, color: '#000' },
  categories: { flexDirection: 'row', justifyContent: 'center', marginTop: 15, gap: 10 },
  categoryButton: { backgroundColor: '#ffffff', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 20, elevation: 3 },
  activeCategoryButton: { backgroundColor: '#ff6b35' },
  categoryText: { color: '#cc4400', fontWeight: 'bold', fontSize: 16 },
  activeCategoryText: { color: '#fff' },
  content: { flex: 1, padding: 15 },
  section: { marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#cc4400', marginBottom: 14 },
  sectionTitle1: { fontSize: 16, fontWeight: 'bold', color: '#cc4400', marginBottom: 6 },
  foodCard: { flexDirection: 'column', backgroundColor: '#fff', borderRadius: 15, marginRight: 12, width: 140, height: 160, alignItems: 'center', elevation: 3 },
  foodImage: { height: 160, width: '100%', borderRadius: 15, resizeMode: 'cover' },
  foodName: { fontSize: 15, fontWeight: 'bold', textAlign: 'center', marginTop: 4, color: '#333', marginBottom: 10 },
  foodDetails: { justifyContent: 'center', alignSelf: 'center' },
  foodImageContainer: { position: 'relative', width: '100%' },
  priceOverlay: { position: 'absolute', alignItems: 'flex-end', bottom: 4, right: 8 },
  priceText: { color: '#fff', fontWeight: 'bold', fontSize: 20 },
  priceText1: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  mindCart: { alignItems: 'center', marginRight: 15, marginBottom: 10, width: 70 },
  mindImage: { width: 80, height: 80, borderRadius: 10, resizeMode: 'cover' },
  restaurantCard: { backgroundColor: '#fff', borderRadius: 15, marginRight: 12, width: '100%', elevation: 3, shadowColor: '#000', flexDirection: 'row', gap: 20, padding: 5, marginBottom: 15, marginTop: 5 },
  restaurantImage: { height: 160, width: 160, borderRadius: 11, resizeMode: 'cover' },
  restaurantDetails: { padding: 10, flex: 1 },
  restaurantName: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, color: '#333' },
  restaurantInfo: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  restaurantRating: { color: '#ff6b35', marginRight: 8 },
  restaurantDeliveryTime: { color: '#888' },
  restaurantOffer: { color: '#ff6b35', fontWeight: 'bold' },
  restaurantDescription: { color: '#888', flexWrap: 'wrap', width: 150 },
});

export default Home;