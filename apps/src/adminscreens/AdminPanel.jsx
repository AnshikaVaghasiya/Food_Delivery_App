import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Alert,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const AdminPanel = ({ navigation }) => {
  const [stats] = useState({
    totalOrders: 156,
    totalRevenue: 45230,
    activeRestaurants: 12,
    totalUsers: 89,
  });

  const [recentOrders] = useState([
    { id: 1, user: 'John Doe', restaurant: 'McDonald\'s', amount: 299, status: 'Delivered' },
    { id: 2, user: 'Jane Smith', restaurant: 'Burger King', amount: 189, status: 'Preparing' },
    { id: 3, user: 'Mike Johnson', restaurant: 'Pizza Hut', amount: 399, status: 'On the way' },
  ]);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', onPress: () => navigation.navigate('Login') },
      ]
    );
  };

  const StatCard = ({ title, value, icon, color }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={styles.statContent}>
        <View>
          <Text style={styles.statValue}>{value}</Text>
          <Text style={styles.statTitle}>{title}</Text>
        </View>
        <Icon name={icon} size={30} color={color} />
      </View>
    </View>
  );

  const OrderItem = ({ item }) => (
    <View style={styles.orderItem}>
      <View style={styles.orderInfo}>
        <Text style={styles.orderUser}>{item.user}</Text>
        <Text style={styles.orderRestaurant}>{item.restaurant}</Text>
      </View>
      <View style={styles.orderDetails}>
        <Text style={styles.orderAmount}>₹{item.amount}</Text>
        <Text style={[styles.orderStatus, { color: getStatusColor(item.status) }]}>
          {item.status}
        </Text>
      </View>
    </View>
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return '#27ae60';
      case 'Preparing': return '#f39c12';
      case 'On the way': return '#3498db';
      default: return '#95a5a6';
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#2c3e50" barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Admin Dashboard</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Icon name="log-out" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.statsContainer}>
          <StatCard 
            title="Total Orders" 
            value={stats.totalOrders} 
            icon="receipt" 
            color="#3498db" 
          />
          <StatCard 
            title="Revenue" 
            value={`₹${stats.totalRevenue}`} 
            icon="cash" 
            color="#27ae60" 
          />
          <StatCard 
            title="Restaurants" 
            value={stats.activeRestaurants} 
            icon="restaurant" 
            color="#e74c3c" 
          />
          <StatCard 
            title="Users" 
            value={stats.totalUsers} 
            icon="people" 
            color="#9b59b6" 
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Management</Text>
          <View style={styles.managementGrid}>
            <TouchableOpacity 
              style={styles.managementCard}
              onPress={() => navigation.navigate('RestaurantManagement')}
            >
              <Icon name="restaurant" size={24} color="#e74c3c" />
              <Text style={styles.managementText}>Restaurants</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.managementCard}
              onPress={() => navigation.navigate('FoodManagement')}
            >
              <Icon name="fast-food" size={24} color="#f39c12" />
              <Text style={styles.managementText}>Food Items</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.managementCard}
              onPress={() => navigation.navigate('OrderManagement')}
            >
              <Icon name="receipt" size={24} color="#3498db" />
              <Text style={styles.managementText}>Orders</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.managementCard}
              onPress={() => navigation.navigate('UserManagement')}
            >
              <Icon name="people" size={24} color="#9b59b6" />
              <Text style={styles.managementText}>Users</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.managementCard}
              onPress={() => navigation.navigate('Analytics')}
            >
              <Icon name="analytics" size={24} color="#27ae60" />
              <Text style={styles.managementText}>Analytics</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          <FlatList
            data={recentOrders}
            renderItem={({ item }) => <OrderItem item={item} />}
            keyExtractor={item => item.id.toString()}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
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
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  statsContainer: {
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
    borderLeftWidth: 4,
  },
  statContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  statTitle: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  managementGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  managementCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    width: '48%',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 3,
  },
  managementText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  orderItem: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  orderInfo: {
    flex: 1,
  },
  orderUser: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  orderRestaurant: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 2,
  },
  orderDetails: {
    alignItems: 'flex-end',
  },
  orderAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  orderStatus: {
    fontSize: 12,
    marginTop: 2,
    fontWeight: 'bold',
  },
});

export default AdminPanel;
