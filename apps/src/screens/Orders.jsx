import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute } from '@react-navigation/native'; 
import { api } from '../services/api'; 

const Orders = () => {
  const [activeTab, setActiveTab] = useState('Current');
  const [currentOrders, setCurrentOrders] = useState([]);
  const [pastOrders, setPastOrders] = useState([]);
  const route = useRoute(); 

  const fetchOrders = async () => {
  try {
    const data = await api.getUserOrders();
    console.log('USER ORDERS RESPONSE:', data);
    
    // Backend returns array directly, not {current, past}
    const current = data.filter(order => 
      ['pending', 'preparing', 'on_the_way'].includes(order.status)
    );
    const past = data.filter(order => 
      ['delivered', 'cancelled'].includes(order.status)
    );
    
    setCurrentOrders(current);
    setPastOrders(past);
  } catch (error) {
    console.log('Order fetch error:', error);
  }
};

  useEffect(() => {
  fetchOrders();
}, []);
  
  useEffect(() => {
  if (route.params?.refresh) {
    fetchOrders();
  }
}, [route.params]);


  const renderOrderItem = ({ item }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.restaurantName}>{item.restaurant_name}</Text>
        <Text style={[styles.status, { color: getStatusColor(item.status) }]}>
          {item.status.replace('_', ' ').toUpperCase()}
        </Text>
      </View>
      <Text style={styles.orderItems}>{item.items}</Text>
      <View style={styles.orderFooter}>
        <Text style={styles.total}>₹{item.total_amount}</Text>
        <Text style={styles.time}>
          {new Date(item.created_at).toLocaleTimeString()}
        </Text>
      </View>
      {activeTab === 'Current' && (
        <TouchableOpacity style={styles.trackButton}>
          <Text style={styles.trackText}>Track Order</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Preparing': return '#ff9500';
      case 'On the way': return '#007aff';
      case 'Delivered': return '#34c759';
      default: return '#666';
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#cc4400" barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.title}>My Orders</Text>
      </View>

      <View style={styles.tabContainer}>
        {['Current', 'Past'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={activeTab === 'Current' ? currentOrders : pastOrders}
        renderItem={renderOrderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.ordersList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📦</Text>
            <Text style={styles.emptyText}>No {activeTab.toLowerCase()} orders</Text>
            <Text style={styles.emptySubtext}>Your orders will appear here</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffeee6',
  },
  header: {
    backgroundColor: '#cc4400',
    padding: 16,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 20 : 60,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    elevation: 6,
  },
  title: {
    fontSize: 30,
    color: '#fff2e6',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 25,
    padding: 4,
    elevation: 3,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: '#cc4400',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#fff',
  },
  ordersList: {
    padding: 16,
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
  },
  orderItems: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  total: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#cc4400',
  },
  time: {
    fontSize: 14,
    color: '#666',
  },
  trackButton: {
    backgroundColor: '#cc4400',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  trackText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
  },
});

export default Orders;