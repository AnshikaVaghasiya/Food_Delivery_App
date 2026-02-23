import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  StatusBar,
  Alert 
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

 const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert('Error', 'Please fill all fields');
    return;
  }

  try {
    const response = await fetch('http://10.0.2.2:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    console.log('LOGIN RESPONSE DATA:', data);

    if (!response.ok) {
      Alert.alert('Error', data.message || 'Login failed');
      return;
    }

    // ✅ SAVE TOKEN CONSISTENTLY
    await AsyncStorage.setItem('userToken', data.accessToken);
    await AsyncStorage.setItem('user', JSON.stringify(data.user));

    console.log('Saved Token:', data.accessToken);

    Alert.alert('Success', 'Login successful');

    if (data.user.role === 'admin') {
      navigation.replace('AdminPanel');
    } else {
      navigation.replace('Main');
    }

  } catch (error) {
    console.error('Login error:', error);
    Alert.alert('Error', 'Network error. Please try again.');
  }
};


  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#cc4400" barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.logo}>🍕</Text>
        <Text style={styles.title}>FOODLAND</Text>
        <Text style={styles.subtitle}>Welcome back!</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Icon name="mail" size={20} color="#cc4400" style={styles.inputIcon} />
          <TextInput
            placeholder="Email / Admin ID"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="lock-closed" size={20} color="#cc4400" style={styles.inputIcon} />
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Icon 
              name={showPassword ? "eye-off" : "eye"} 
              size={20} 
              color="#888" 
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
        style={styles.guestButton} 
        onPress={() => navigation.navigate('Main')}
        >
        <Text style={styles.guestText}>Continue as Guest</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>Don't have an account? </Text>
          <TouchableOpacity 
          onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.signupLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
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
    paddingTop: StatusBar.currentHeight + 40,
    paddingBottom: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },
  logo: {
    fontSize: 60,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff2e6',
    opacity: 0.9,
  },
  form: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    elevation: 3,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  loginButton: {
    backgroundColor: '#cc4400',
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
    elevation: 3,
  },
  loginText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  forgotPassword: {
    alignItems: 'center',
    marginTop: 20,
  },
  forgotText: {
    color: '#cc4400',
    fontSize: 14,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  signupText: {
    color: '#666',
    fontSize: 14,
  },
  signupLink: {
    color: '#cc4400',
    fontSize: 14,
    fontWeight: 'bold',
  },
  guestButton: {
  borderWidth: 2,
  borderColor: '#cc4400',
  borderRadius: 25,
  paddingVertical: 15,
  alignItems: 'center',
  marginTop: 15,
},
guestText: {
  color: '#cc4400',
  fontSize: 16,
  fontWeight: 'bold',
},

});

export default Login;
