// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   StatusBar,
//   FlatList,
//   TextInput,
//   Alert,
//   Modal,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/Ionicons';

// const FoodManagement = ({ navigation }) => {
//   const [foods, setFoods] = useState([]);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [newFood, setNewFood] = useState({ 
//     name: '', 
//     image_url: '',
//     restaurant_id: '1', 
//     description: '',
//     price: '', 
//     category: 'Veg' 
//   });

//   useEffect(() => {
//     fetchFoods();
//   }, []);

//   const fetchFoods = async () => {
//     try {
//       const response = await fetch(
//         'http://10.0.2.2:5000/api/admin/food-items',
//         {
//           headers: {
//             Authorization: 'Bearer your-admin-token',
//             'Content-Type': 'application/json',
//           },
//         },
//       );
//       const data = await response.json();
//       console.log('Fetched data : ', data);
//       if (Array.isArray(data)) {
//         setFoods(data);
//       } else {
//         setFoods([]);
//       }
//     } catch (error) {
//       console.error('Error:', error);
//       setFoods([]);
//     }
//   };

//   const addFood = async () => {
//     if (!newFood.name || !newFood.price || !newFood.image_url || !newFood.restaurant_id) {
//       Alert.alert('Error', 'Please fill all fields');
//       return;
//     }
    
//     try {
//       const response = await fetch('http://10.0.2.2:5000/api/admin/food-items', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json',
//           Authorization: 'Bearer your-admin-token',
//          },
//         body: JSON.stringify({
//           name: newFood.name,
//           restaurant_id: parseInt(newFood.restaurant_id),
//           image_url: newFood.image_url,
//           description: newFood.description,
//           price: parseFloat(newFood.price),
//           category: newFood.category
//         })
//       });
      
//       if (response.ok) {
//         fetchFoods();
//         setNewFood({ name: '', restaurant_id: '1', price: '', category: 'Veg' });
//         setModalVisible(false);
//         Alert.alert('Success', 'Food item added successfully');
//       }
//     } catch (error) {
//       Alert.alert('Error', 'Failed to add food item');
//     }
//   };

//   const toggleStatus = async (id) => {
//     const food = foods.find(f => f.id === id);
//     const newStatus = food.status === 'available' ? 'unavailable' : 'available';
    
//     try {
//       await fetch(`http://10.0.2.2:5000/api/admin/food-items/${id}`, {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ ...food, status: newStatus })
//       });
//       fetchFoods();
//     } catch (error) {
//       Alert.alert('Error', 'Failed to update status');
//     }
//   };

//   const deleteFood = (id) => {
//     Alert.alert(
//       'Delete Food Item',
//       'Are you sure you want to delete this food item?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         { text: 'Delete', onPress: () => handleDelete(id) },
//       ]
//     );
//   };

//   const handleDelete = async (id) => {
//     try {
//       await fetch(`http://10.0.2.2:5000/api/admin/food-items/${id}`, {
//         method: 'DELETE'
//       });
//       fetchFoods();
//     } catch (error) {
//       Alert.alert('Error', 'Failed to delete food item');
//     }
//   };

//   const FoodItem = ({ item }) => (
//     <View style={styles.foodItem}>
//       <View style={styles.foodInfo}>
//         <Text style={styles.foodName}>{item.name}</Text>
//         <Text style={styles.restaurantName}>{item.restaurant_id}</Text>
        
//         <Text style={styles.foodDetails}>₹{item.price} | {item.category}</Text>
//         <Text style={[styles.status, { color: item.status === 'Available' ? '#27ae60' : '#e74c3c' }]}>
//           {item.status}
//         </Text>
//       </View>
//       <View style={styles.actions}>
//         <TouchableOpacity onPress={() => deleteFood(item.id)} style={styles.deleteBtn}>
//           <Icon name="trash" size={20} color="#e74c3c" />
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <StatusBar backgroundColor="#2c3e50" barStyle="light-content" />
      
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Icon name="arrow-back" size={24} color="#fff" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Food Management</Text>
//         <TouchableOpacity onPress={() => setModalVisible(true)}>
//           <Icon name="add" size={24} color="#fff" />
//         </TouchableOpacity>
//       </View>

//       <View style={styles.stats}>
//         <View style={styles.statItem}>
//           <Text style={styles.statNumber}>{foods.length}</Text>
//           <Text style={styles.statLabel}>Total Items</Text>
//         </View>
//       </View>

//       <FlatList
//         data={foods}
//         renderItem={({ item }) => <FoodItem item={item} />}
//         keyExtractor={item => item.id.toString()}
//         style={styles.list}
//       />

//       <Modal visible={modalVisible} transparent animationType="slide">
//         <View style={styles.modalContainer}>
//           <View style={styles.modalContent}>
//             <Text style={styles.modalTitle}>Add New Food Item</Text>
            
//             <TextInput
//               placeholder="Food Name"
//               value={newFood.name}
//               onChangeText={(text) => setNewFood({...newFood, name: text})}
//               style={styles.input}
//             />
            
//             <TextInput
//               placeholder="Restaurant Name"
//               value={newFood.restaurant_id}
//               onChangeText={(text) => setNewFood({...newFood, restaurant_id: text})}
//               style={styles.input}
//             />

//             <TextInput
//               placeholder="Image URL"
//               value={newFood.image_url}
//               onChangeText={(text) => setNewFood({...newFood, image_url: text})}
//               style={styles.input}
//             />

//             <TextInput
//               placeholder="Description"
//               value={newFood.description}
//               onChangeText={(text) => setNewFood({...newFood, description: text})}
//               style={styles.input}
//             />
            
//             <TextInput
//               placeholder="Price"
//               value={newFood.price}
//               onChangeText={(text) => setNewFood({...newFood, price: text})}
//               style={styles.input}
//               keyboardType="numeric"
//             />
            
//             <View style={styles.categoryContainer}>
//               <Text style={styles.categoryLabel}>Category:</Text>
//               <View style={styles.categoryButtons}>
//                 <TouchableOpacity 
//                   style={[styles.categoryBtn, newFood.category === 'Veg' && styles.activeCategoryBtn]}
//                   onPress={() => setNewFood({...newFood, category: 'Veg'})}
//                 >
//                   <Text style={[styles.categoryBtnText, newFood.category === 'Veg' && styles.activeCategoryText]}>
//                     Veg
//                   </Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity 
//                   style={[styles.categoryBtn, newFood.category === 'Non-Veg' && styles.activeCategoryBtn]}
//                   onPress={() => setNewFood({...newFood, category: 'Non-Veg'})}
//                 >
//                   <Text style={[styles.categoryBtnText, newFood.category === 'Non-Veg' && styles.activeCategoryText]}>
//                     Non-Veg
//                   </Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
            
//             <View style={styles.modalButtons}>
//               <TouchableOpacity 
//                 style={[styles.modalButton, styles.cancelButton]}
//                 onPress={() => setModalVisible(false)}
//               >
//                 <Text style={styles.cancelText}>Cancel</Text>
//               </TouchableOpacity>
              
//               <TouchableOpacity 
//                 style={[styles.modalButton, styles.addButton]}
//                 onPress={addFood}
//               >
//                 <Text style={styles.addText}>Add</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#ecf0f1',
//   },
//   header: {
//     backgroundColor: '#2c3e50',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: 16,
//     paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 16 : 50,
//   },
//   headerTitle: {
//     fontSize: 18,
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   stats: {
//     flexDirection: 'row',
//     backgroundColor: '#fff',
//     margin: 16,
//     borderRadius: 10,
//     elevation: 3,
//   },
//   statItem: {
//     flex: 1,
//     alignItems: 'center',
//     padding: 16,
//   },
//   statNumber: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#2c3e50',
//   },
//   statLabel: {
//     fontSize: 12,
//     color: '#7f8c8d',
//     marginTop: 4,
//   },
//   list: {
//     paddingHorizontal: 16,
//   },
//   foodItem: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 16,
//     marginBottom: 12,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     elevation: 3,
//   },
//   foodInfo: {
//     flex: 1,
//   },
//   foodName: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#2c3e50',
//   },
//   restaurantName: {
//     fontSize: 14,
//     color: '#7f8c8d',
//     marginTop: 2,
//   },
//   foodDetails: {
//     fontSize: 12,
//     color: '#95a5a6',
//     marginTop: 4,
//   },
//   status: {
//     fontSize: 12,
//     fontWeight: 'bold',
//     marginTop: 4,
//   },
//   actions: {
//     flexDirection: 'row',
//     gap: 15,
//   },
//   deleteBtn: {
//     marginLeft: 10,
//   },
//   modalContainer: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 20,
//     width: '90%',
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     textAlign: 'center',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 15,
//     fontSize: 16,
//   },
//   categoryContainer: {
//     marginBottom: 15,
//   },
//   categoryLabel: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 8,
//     color: '#2c3e50',
//   },
//   categoryButtons: {
//     flexDirection: 'row',
//     gap: 10,
//   },
//   categoryBtn: {
//     flex: 1,
//     padding: 10,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#ddd',
//     alignItems: 'center',
//   },
//   activeCategoryBtn: {
//     backgroundColor: '#3498db',
//     borderColor: '#3498db',
//   },
//   categoryBtnText: {
//     fontSize: 14,
//     color: '#7f8c8d',
//   },
//   activeCategoryText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   modalButtons: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   modalButton: {
//     flex: 0.45,
//     padding: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   cancelButton: {
//     backgroundColor: '#95a5a6',
//   },
//   addButton: {
//     backgroundColor: '#27ae60',
//   },
//   cancelText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   addText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
// });

// export default FoodManagement;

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

const FoodManagement = ({ navigation }) => {
  const [foods, setFoods] = useState([]);
  const [restaurants, setRestaurants] = useState([]);

  const [modalVisible, setModalVisible] = useState(false);
  const [restaurantModal, setRestaurantModal] = useState(false);

  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const [newFood, setNewFood] = useState({
    name: '',
    description: '',
    image_url: '',
    price: '',
    category: 'Veg',
    restaurant_id: null,
  });

  useEffect(() => {
    fetchFoods();
    fetchRestaurants();
  }, []);

  // ================= FETCH FOODS =================
  const fetchFoods = async () => {
  try {
    const token = await AsyncStorage.getItem('userToken');

    const response = await fetch(
      'http://10.0.2.2:5000/api/admin/food-items',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();
    setFoods(data);
  } catch (error) {
    console.error('Error fetching foods:', error);
  }
};


  // ================= FETCH RESTAURANTS =================
  const fetchRestaurants = async () => {
    try {
      const response = await fetch('http://10.0.2.2:5000/api/restaurants');
      const data = await response.json();
      setRestaurants(data);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    }
  };

  // ================= ADD FOOD =================
  const addFood = async () => {
    if (
      !newFood.name ||
      !newFood.price ||
      !newFood.restaurant_id
    ) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    try {
      const token = await AsyncStorage.getItem('userToken');

      const response = await fetch(
        'http://10.0.2.2:5000/api/admin/food-items',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            restaurant_id: newFood.restaurant_id,
            name: newFood.name,
            description: newFood.description || null,
            image_url: newFood.image_url || null,
            price: parseFloat(newFood.price),
            category: newFood.category,
            
          }),
        }
      );

      const result = await response.json();

      // if (response.ok) {
      //   console.log("Backend error",result);
      //   Alert.alert("Error", JSON.stringify(result));
      //   return;
      // }
      Alert.alert('Success', 'Food item added successfully');

        fetchFoods();
        setModalVisible(false);
        setSelectedRestaurant(null);
        setNewFood({
          name: '',
          description: '',
          image_url: '',
          price: '',
          category: 'Veg',
          restaurant_id: null,
        });
        
      // } else {
      //   Alert.alert('Error', result.message || 'Failed to add food');
      // }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    }
  };

  // ================= DELETE FOOD =================
  const deleteFood = (id) => {
    Alert.alert(
      'Delete Food',
      'Are you sure you want to delete this food item?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', onPress: () => handleDelete(id) },
      ]
    );
  };

  const handleDelete = async (id) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      await fetch(`http://10.0.2.2:5000/api/admin/food-items/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchFoods();
    } catch (error) {
      Alert.alert('Error', 'Failed to delete food');
    }
  };

  // ================= FOOD ITEM =================
  const FoodItem = ({ item }) => (
    <View style={styles.foodItem}>
      <Image
        source={{ uri: item.image_url || 'https://via.placeholder.com/100' }}
        style={styles.foodImage}
      />

      <View style={styles.foodInfo}>
        <Text style={styles.foodName}>{item.name}</Text>
        <Text style={styles.foodDesc}>{item.description}</Text>
        <Text style={styles.foodDetails}>
          ₹{item.price} | {item.category}
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => deleteFood(item.id)}
        style={styles.deleteBtn}
      >
        <Icon name="trash" size={20} color="#e74c3c" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#2c3e50" barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Food Management</Text>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Icon name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={foods}
        renderItem={({ item }) => <FoodItem item={item} />}
        keyExtractor={(item) => item.id.toString()}
        style={styles.list}
      />

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Food</Text>

            <TextInput
              placeholder="Food Name"
              value={newFood.name}
              onChangeText={(text) =>
                setNewFood({ ...newFood, name: text })
              }
              style={styles.input}
            />

            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setRestaurantModal(true)}
            >
              <Text style={styles.dropdownText}>
                {selectedRestaurant
                  ? selectedRestaurant.name
                  : 'Select Restaurant'}
              </Text>
              <Icon name="chevron-down" size={20} color="#555" />
            </TouchableOpacity>

            <TextInput
              placeholder="Description"
              value={newFood.description}
              onChangeText={(text) =>
                setNewFood({ ...newFood, description: text })
              }
              style={styles.input}
            />

            <TextInput
              placeholder="Image URL"
              value={newFood.image_url}
              onChangeText={(text) =>
                setNewFood({ ...newFood, image_url: text })
              }
              style={styles.input}
            />

            <TextInput
              placeholder="Price"
              value={newFood.price}
              onChangeText={(text) =>
                setNewFood({ ...newFood, price: text })
              }
              keyboardType="numeric"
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
                onPress={addFood}
              >
                <Text style={styles.addText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={restaurantModal} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.selectModal}>
            <Text style={styles.modalTitle}>Select Restaurant</Text>

            <FlatList
              data={restaurants}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.selectItem}
                  onPress={() => {
                    setSelectedRestaurant(item);
                    setNewFood(prev => ({ 
                      ...prev,
                      restaurant_id: Number(item.id),
                    }));
                    setRestaurantModal(false);
                  }}
                >
                  <Text style={styles.selectText}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setRestaurantModal(false)}
            >
              <Text style={{ color: '#fff' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ecf0f1' },

  header: {
    backgroundColor: '#2c3e50',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 16 : 50,
  },

  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },

  list: { padding: 16 },

  foodItem: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
  },

  foodImage: { width: 70, height: 70, borderRadius: 8, marginRight: 12 },

  foodInfo: { flex: 1 },

  foodName: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50' },

  foodDesc: { fontSize: 14, color: '#555', marginTop: 4 },

  foodDetails: { fontSize: 12, color: '#7f8c8d', marginTop: 4 },

  deleteBtn: { marginLeft: 10 },

  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContent: {
    backgroundColor: '#fff',
    width: '90%',
    borderRadius: 10,
    padding: 20,
  },

  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },

  dropdown: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  dropdownText: { fontSize: 16, color: '#555' },

  modalButtons: { flexDirection: 'row', justifyContent: 'space-between' },

  modalButton: {
    flex: 0.45,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  cancelButton: { backgroundColor: '#95a5a6' },

  addButton: { backgroundColor: '#27ae60' },

  cancelText: { color: '#fff', fontWeight: 'bold' },

  addText: { color: '#fff', fontWeight: 'bold' },

  selectModal: {
    backgroundColor: '#fff',
    width: '85%',
    maxHeight: '70%',
    borderRadius: 10,
    padding: 20,
  },

  selectItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },

  selectText: { fontSize: 16, color: '#2c3e50' },

  closeBtn: {
    marginTop: 15,
    backgroundColor: '#2c3e50',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
});

export default FoodManagement;
