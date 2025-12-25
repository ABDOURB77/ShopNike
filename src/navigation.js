import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable, Text } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import ProductsScreen from './screens/productScreens';
import ProductDetailsScreen from './screens/productDetailsScreen';
import ShoppingCart from './screens/shoppingCart';

const Stack = createNativeStackNavigator();

const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Products"
          component={ProductsScreen}
          options={({ navigation }) => ({
            title: 'Produits',
            headerRight: () => (
              <Pressable
                style={{ flexDirection: 'row', alignItems: 'center', marginRight: 10 }}
                onPress={() => navigation.navigate('Cart')}
              >
                <FontAwesome5 name="shopping-cart" size={18} color="gray" />
                <Text style={{ marginLeft: 5, fontWeight: '500' }}>1</Text>
              </Pressable>
            ),
          })}
        />
        <Stack.Screen
          name="Product Detail"
          component={ProductDetailsScreen}
          options={{
            presentation: 'modal',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Cart"
          component={ShoppingCart}
          options={{ title: 'Panier' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
