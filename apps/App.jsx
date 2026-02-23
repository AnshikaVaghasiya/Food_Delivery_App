import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Home from './src/screens/Home.jsx';
import Orders from './src/screens/Orders.jsx';
import Profile from './src/screens/Profile.jsx';
import Login from './src/screens/Login.jsx';
import SignUp from './src/screens/SignUp.jsx';
import Restaurant from './src/screens/Restaurant.jsx';
import Cart from './src/screens/Cart.jsx';
import AdminPanel from './src/adminscreens/AdminPanel.jsx';
import RestaurantManagement from './src/adminscreens/RestaurantManagement.jsx';
import OrderManagement from './src/adminscreens/OrderManagement.jsx';
import UserManagement from './src/adminscreens/UserManagement.jsx';
import Analytics from './src/adminscreens/Analytics.jsx';
import FoodManagement from './src/adminscreens/FoodManagement.jsx';
import { CartProvider } from './src/context/CartContext.js';
import { AuthProvider } from './src/context/AuthContext.js';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: '#cc4400',
        headerShown: false,
        tabBarStyle: {
          height: 80,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: () => <Ionicons name="home" size={26} />,
        }}
      />
      <Tab.Screen
        name="Orders"
        component={Orders}
        options={{
          tabBarIcon: () => (
            <MaterialCommunityIcons name="food-outline" size={26} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: () => <Ionicons name="user" size={26} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Login"
            screenOptions={{ headerShown: false }}
          >
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Main" component={TabNavigator} />
            <Stack.Screen name="SignUp" component={SignUp} />
            <Stack.Screen
              name="Restaurant"
              component={Restaurant}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Cart"
              component={Cart}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="AdminPanel"
              component={AdminPanel}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="RestaurantManagement"
              component={RestaurantManagement}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="OrderManagement"
              component={OrderManagement}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="UserManagement"
              component={UserManagement}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Analytics"
              component={Analytics}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="FoodManagement"
              component={FoodManagement}
              options={{ headerShown: false }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </AuthProvider>
  );
}
