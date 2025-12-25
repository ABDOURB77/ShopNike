import React from 'react';
import { FlatList, Image, StyleSheet, View, Text, useWindowDimensions,ScrollView, Pressable } from 'react-native';
import { useSelector } from 'react-redux';

const ProductDetailsScreen = () => {
  const product = useSelector((state) => state.products.selectedProduct)
  const {width} = useWindowDimensions();
  const addToCart = () => {
    alert('add to cart')
  };

  return (
    <View>
      <ScrollView>
        <FlatList
          data={product.images}
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={{ width, aspectRatio: 1 }} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
        />

        <View style={styles.details}>
          <Text style={styles.title}>{product.name}</Text>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>


      <Pressable  style={styles.button} onPress={addToCart}>
        <Text style={styles.buttonText}>Add to cart</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  details: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  price: {
    fontWeight: '600',
    fontSize: 18,
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '300',
    color: '#444',
  },
  button: {
    position: 'absolute',
    backgroundColor: 'black',
    bottom: 30,
    width: '90%',
    alignSelf: 'center',
    padding: 15,
    borderRadius: 50,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '500',
    fontSize: 16,
  },
});

export default ProductDetailsScreen;
