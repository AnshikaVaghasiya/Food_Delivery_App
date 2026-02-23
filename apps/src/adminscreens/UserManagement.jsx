import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  FlatList,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const UserManagement = ({ navigation }) => {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', orders: 15, status: 'Active', joined: '2024-01-15' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', orders: 8, status: 'Active', joined: '2024-02-20' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', orders: 22, status: 'Blocked', joined: '2023-12-10' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', orders: 5, status: 'Active', joined: '2024-03-05' },
  ]);

  const toggleUserStatus = (userId) => {
    const user = users.find(u => u.id === userId);
    const newStatus = user.status === 'Active' ? 'Blocked' : 'Active';
    
    Alert.alert(
      `${newStatus === 'Blocked' ? 'Block' : 'Unblock'} User`,
      `Are you sure you want to ${newStatus === 'Blocked' ? 'block' : 'unblock'} ${user.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: newStatus === 'Blocked' ? 'Block' : 'Unblock', 
          onPress: () => {
            setUsers(users.map(u => 
              u.id === userId ? { ...u, status: newStatus } : u
            ));
            Alert.alert('Success', `User ${newStatus === 'Blocked' ? 'blocked' : 'unblocked'} successfully`);
          }
        },
      ]
    );
  };

  const sendNotification = (userId) => {
    const user = users.find(u => u.id === userId);
    Alert.alert('Send Notification', `Send notification to ${user.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Send', onPress: () => Alert.alert('Success', 'Notification sent successfully') },
    ]);
  };

  const UserItem = ({ item }) => (
    <View style={styles.userItem}>
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userEmail}>{item.email}</Text>
        <Text style={styles.userDetails}>Orders: {item.orders} | Joined: {item.joined}</Text>
        <Text style={[styles.userStatus, { color: item.status === 'Active' ? '#27ae60' : '#e74c3c' }]}>
          {item.status}
        </Text>
      </View>
      
      <View style={styles.userActions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => sendNotification(item.id)}
        >
          <Icon name="notifications" size={18} color="#3498db" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => toggleUserStatus(item.id)}
        >
          <Icon 
            name={item.status === 'Active' ? 'ban' : 'checkmark-circle'} 
            size={18} 
            color={item.status === 'Active' ? '#e74c3c' : '#27ae60'} 
          />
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
        <Text style={styles.headerTitle}>User Management</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{users.filter(u => u.status === 'Active').length}</Text>
          <Text style={styles.statLabel}>Active Users</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{users.filter(u => u.status === 'Blocked').length}</Text>
          <Text style={styles.statLabel}>Blocked Users</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{users.length}</Text>
          <Text style={styles.statLabel}>Total Users</Text>
        </View>
      </View>

      <FlatList
        data={users}
        renderItem={({ item }) => <UserItem item={item} />}
        keyExtractor={item => item.id.toString()}
        style={styles.list}
      />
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
  placeholder: {
    width: 24,
  },
  stats: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 10,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 4,
  },
  list: {
    paddingHorizontal: 16,
  },
  userItem: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  userEmail: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 2,
  },
  userDetails: {
    fontSize: 11,
    color: '#95a5a6',
    marginTop: 4,
  },
  userStatus: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 4,
  },
  userActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    padding: 8,
  },
});

export default UserManagement;
