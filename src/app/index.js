
import { useState } from 'react';

import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

import MenuCard from '../../components/MenuCard';

// Cafe menu items
const MENU_ITEMS = [
  {
    id: '1',
    name: 'Zinger Burger',
    price: 180,
    details: 'Crispy chicken burger'
  },
  {
    id: '2',
    name: 'Chicken Sandwich',
    price: 120,
    details: 'Fresh chicken sandwich'
  },
  {
    id: '3',
    name: 'French Fries',
    price: 80
  },
  {
    id: '4',
    name: 'Pizza Slice',
    price: 150,
    details: 'Cheese pizza slice'
  },
  {
    id: '5',
    name: 'Cold Coffee',
    price: 100
  }
];

export default function HomeScreen() {

  // Order count and total price
  const [orderCount, setOrderCount] = useState(0);
  const [total, setTotal] = useState(0);

  // Add selected item to order
  const handleAddToOrder = (item) => {

    setOrderCount(previous => previous + 1);

    setTotal(previous => previous + item.price);

  };

  // Clear order
  const handleClear = () => {

    setOrderCount(0);

    setTotal(0);

  };

  return (

    <View style={styles.container}>

      <Text style={styles.heading}>
        Campus Bites Cafe
      </Text>

      <Text style={styles.subtitle}>
        Fresh Food, Fresh Taste!
      </Text>

      <Text style={styles.itemCount}>
        {MENU_ITEMS.length} items on the menu
      </Text>

      <FlatList
        data={MENU_ITEMS}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (

          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item)}
          />

        )}

        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No items found
          </Text>
        }

        contentContainerStyle={styles.listContent}
      />

      <View style={styles.orderBox}>

        <Text style={styles.orderHeading}>
          Your Order
        </Text>

        <Text style={styles.orderText}>
          Items: {orderCount}
        </Text>

        <Text style={styles.orderText}>
          Total: Rs. {total}
        </Text>

        <TouchableOpacity
          style={styles.clearButton}
          onPress={handleClear}
        >

          <Text style={styles.clearButtonText}>
            Clear Order
          </Text>

        </TouchableOpacity>

      </View>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3F6F2',
    paddingHorizontal: 16,
    paddingTop: 55
  },

  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#174B46',
    textAlign: 'center'
  },

  subtitle: {
    fontSize: 14,
    color: '#71817B',
    textAlign: 'center',
    marginTop: 5,
    marginBottom: 20
  },

  itemCount: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#174B46',
    marginBottom: 8
  },

  listContent: {
    paddingBottom: 10
  },

  emptyText: {
    fontSize: 17,
    color: '#D97736',
    textAlign: 'center',
    marginTop: 25
  },

  orderBox: {
    backgroundColor: '#174B46',
    padding: 16,
    borderRadius: 14,
    marginTop: 8,
    marginBottom: 12
  },

  orderHeading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8
  },

  orderText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 5
  },

  clearButton: {
    backgroundColor: '#E9A15B',
    padding: 12,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 9
  },

  clearButtonText: {
    color: '#173D38',
    fontWeight: 'bold',
    fontSize: 16
  }

});
