

import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function MenuCard({
  name,
  price,
  details,
  onPress
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View>

        <Text style={styles.name}>
          {name}
        </Text>

        <Text style={styles.price}>
          Rs. {price}
        </Text>

        <Text style={styles.details}>
          {details || 'No details yet'}
        </Text>

      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#B7C9C4',
    borderRadius: 14,
    padding: 15,
    marginHorizontal: 4,
    marginVertical: 7,
    elevation: 3
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#174B46'
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D97736',
    marginTop: 6
  },

  details: {
    fontSize: 14,
    color: '#66736F',
    marginTop: 6
  }

});
