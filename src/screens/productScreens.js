import React from 'react';
import { StyleSheet, Image, FlatList, Pressable } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedProduct } from '../store/productSlice';

const handlePress = (id) => {
  dispatch(setSelectedProduct(id));
  navigation.navigate('Product Detail');
};

const ProductsScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.products);

  const handlePress = (id) => {
  dispatch(setSelectedProduct(id));
  navigation.navigate('Product Detail');
  };

  return (
    <FlatList
      data={products}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => handlePress(item.id)}
          style={styles.itemContainer}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
        </Pressable>
      )}
      numColumns={2}
      keyExtractor={(item) => item.id.toString()} // Assurez-vous que chaque element a un id unique
      contentContainerStyle={styles.listContainer}
    />
  );
};

const styles = StyleSheet.create({
  listContainer: {
    padding: 10,
  },
  itemContainer: {
    flex: 1,
    margin: 5,
    borderRadius: 10,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 10,
  },
});

export default ProductsScreen;
