import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  FlatList,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'react-native';

const RestaurantManagement = ({ navigation }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newRestaurant, setNewRestaurant] = useState({ name: '', description: '', image_url: '', rating: '', delivery_time: '', offer: '' });

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await fetch('http://10.0.2.2:5000/api/restaurants');
      const data = await response.json();
      setRestaurants(data);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    }
  };

  const addRestaurant = async () => {
    if (!newRestaurant.name) {
      Alert.alert('Error', 'Please enter restaurant name');
      return;
    }
    
    try {
      const token = await AsyncStorage.getItem('userToken');
      const response = await fetch('http://10.0.2.2:5000/api/admin/restaurants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(newRestaurant)
      });
      const result = await response.json();
      if (response.ok) {
        fetchRestaurants(); 
        setNewRestaurant({ name: '', description: '', image_url: '', rating: '', delivery_time: '', offer: '' });
        setModalVisible(false);
        Alert.alert('Success', 'Restaurant added successfully');
      }else{
        Alert.alert('Error', result.message);
      }
    } catch (error) {
      console.error('Error adding restaurant:', error);
      Alert.alert('Error', 'Failed to add restaurant');
    }
  };

  const toggleStatus = async (id) => {
    const restaurant = restaurants.find(r => r.id === id);
    
    try {
      const token = await AsyncStorage.getItem('userToken');
      await fetch(`http://10.0.2.2:5000/api/admin/restaurants/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ ...restaurant, status: newStatus })
      });
      fetchRestaurants();
    } catch (error) {
      Alert.alert('Error', 'Failed to update status');
    }
  };

  const deleteRestaurant = (id) => {
    Alert.alert(
      'Delete Restaurant',
      'Are you sure you want to delete this restaurant?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', onPress: () => handleDelete(id) },
      ]
    );
  };

  const handleDelete = async (id) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      await fetch(`http://10.0.2.2:5000/api/admin/restaurants/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchRestaurants();
    } catch (error) {
      Alert.alert('Error', 'Failed to delete restaurant');
    }
  };


  const RestaurantItem = ({ item }) => (
    <View style={styles.restaurantItem}>

      <Image
      source={{ uri: item.image_url || 'https://via.placeholder.com/100' }}
      style={styles.restaurantImage}
    />

      <View style={styles.restaurantInfo}>
        <Text style={styles.restaurantName}>{item.name}</Text>
        <Text style={styles.restaurantDescription}>{item.description}</Text>
        <Text style={styles.restaurantDetails}>Orders: {item.orders} | Rating: {item.rating}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => deleteRestaurant(item.id)} style={styles.deleteBtn}>
          <Icon name="trash" size={20} color="#e74c3c" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#2c3e50" barStyle="light-content" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Restaurant Management</Text>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Icon name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={restaurants}
        renderItem={({ item }) => <RestaurantItem item={item} />}
        keyExtractor={item => item.id.toString()}
        style={styles.list}
      />

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Restaurant</Text>
            
            <TextInput
              placeholder="Restaurant Name"
              value={newRestaurant.name}
              onChangeText={(text) => setNewRestaurant({...newRestaurant, name: text})}
              style={styles.input}
            />
            
            <TextInput
              placeholder="Description"
              value={newRestaurant.description}
              onChangeText={(text) => setNewRestaurant({...newRestaurant, description: text})}
              style={styles.input}
              multiline
            />

            <TextInput
              placeholder="Image Url"
              value={newRestaurant.image_url}
              onChangeText={(text) => setNewRestaurant({...newRestaurant, image_url: text})}
              style={styles.input}
            />

            <TextInput
              placeholder="Rating"
              value={newRestaurant.rating}
              onChangeText={(text) => setNewRestaurant({...newRestaurant, rating: text})}
              style={styles.input}
            />

            <TextInput
              placeholder="Delivery Time"
              value={newRestaurant.delivery_time}
              onChangeText={(text) => setNewRestaurant({...newRestaurant, delivery_time: text})}
              style={styles.input}
            />

            <TextInput
              placeholder="Offer"
              value={newRestaurant.offer}
              onChangeText={(text) => setNewRestaurant({...newRestaurant, offer: text})}
              style={styles.input}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.addButton]}
                onPress={addRestaurant}
              >
                <Text style={styles.addText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
  header: {
    backgroundColor: '#2c3e50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 16 : 50,
  },
  headerTitle: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  list: {
    padding: 16,
  },
  restaurantItem: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
  },
  restaurantImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
  },
  restaurantInfo: {
    flex: 1,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  restaurantDescription: {
    fontSize: 14,
    color: '#363e3eff',
    marginTop: 4,
  },
  restaurantDetails: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 4,
  },
  status: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 15,
  },
  deleteBtn: {
    marginLeft: 10,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    width: '90%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 0.45,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#95a5a6',
  },
  addButton: {
    backgroundColor: '#27ae60',
  },
  cancelText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  addText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default RestaurantManagement;
