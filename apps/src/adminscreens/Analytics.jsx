import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const Analytics = ({ navigation }) => {
  const [timeFrame, setTimeFrame] = useState('Today');
  
  const analyticsData = {
    Today: {
      revenue: 5420,
      orders: 23,
      newUsers: 5,
      topRestaurant: 'McDonald\'s',
    },
    Week: {
      revenue: 32150,
      orders: 156,
      newUsers: 28,
      topRestaurant: 'Pizza Hut',
    },
    Month: {
      revenue: 145230,
      orders: 687,
      newUsers: 124,
      topRestaurant: 'Burger King',
    },
  };

  const currentData = analyticsData[timeFrame];

  const MetricCard = ({ title, value, icon, color, change }) => (
    <View style={styles.metricCard}>
      <View style={styles.metricHeader}>
        <Icon name={icon} size={24} color={color} />
        <Text style={[styles.change, { color: change > 0 ? '#27ae60' : '#e74c3c' }]}>
          {change > 0 ? '+' : ''}{change}%
        </Text>
      </View>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricTitle}>{title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#2c3e50" barStyle="light-content" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Analytics</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.timeFrameSelector}>
          {['Today', 'Week', 'Month'].map((frame) => (
            <TouchableOpacity
              key={frame}
              style={[styles.timeFrameButton, timeFrame === frame && styles.activeTimeFrame]}
              onPress={() => setTimeFrame(frame)}
            >
              <Text style={[styles.timeFrameText, timeFrame === frame && styles.activeTimeFrameText]}>
                {frame}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.metricsGrid}>
          <MetricCard
            title="Revenue"
            value={`₹${currentData.revenue}`}
            icon="cash"
            color="#27ae60"
            change={12.5}
          />
          <MetricCard
            title="Orders"
            value={currentData.orders}
            icon="receipt"
            color="#3498db"
            change={8.3}
          />
          <MetricCard
            title="New Users"
            value={currentData.newUsers}
            icon="person-add"
            color="#9b59b6"
            change={15.2}
          />
          <MetricCard
            title="Avg Order"
            value={`₹${Math.round(currentData.revenue / currentData.orders)}`}
            icon="trending-up"
            color="#f39c12"
            change={-2.1}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Performing Restaurant</Text>
          <View style={styles.topRestaurant}>
            <Icon name="trophy" size={30} color="#f39c12" />
            <Text style={styles.topRestaurantName}>{currentData.topRestaurant}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Insights</Text>
          <View style={styles.insightsList}>
            <View style={styles.insightItem}>
              <Icon name="trending-up" size={16} color="#27ae60" />
              <Text style={styles.insightText}>Revenue increased by 12.5% compared to last {timeFrame.toLowerCase()}</Text>
            </View>
            <View style={styles.insightItem}>
              <Icon name="people" size={16} color="#3498db" />
              <Text style={styles.insightText}>User acquisition is up by 15.2%</Text>
            </View>
            <View style={styles.insightItem}>
              <Icon name="restaurant" size={16} color="#e74c3c" />
              <Text style={styles.insightText}>Peak ordering time: 7-9 PM</Text>
            </View>
          </View>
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
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  placeholder: {
    width: 24,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  timeFrameSelector: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 4,
    marginBottom: 20,
    elevation: 3,
  },
  timeFrameButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 20,
  },
  activeTimeFrame: {
    backgroundColor: '#2c3e50',
  },
  timeFrameText: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: 'bold',
  },
  activeTimeFrameText: {
    color: '#fff',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  metricCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    elevation: 3,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  change: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  metricTitle: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  topRestaurant: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
  },
  topRestaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginLeft: 12,
  },
  insightsList: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    elevation: 3,
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  insightText: {
    fontSize: 14,
    color: '#2c3e50',
    marginLeft: 8,
    flex: 1,
  },
});

export default Analytics;
