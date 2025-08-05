import { Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Toast from 'react-native-root-toast';
import WithTabLayout from './WithTabLayout';

function Menu({ navigation }) {
  const showToast = () => {
    Toast.show('✅ Commande confirmée avec succès\n💳 Total : -- DT', {
      duration: Toast.durations.LONG,
      position: Toast.positions.BOTTOM,
      animation: true,
      hideOnPress: true,
      shadow: true,
      backgroundColor: '#1a3c0d',
      textColor: '#ffffff',
      opacity: 0.95,
      delay: 100,
      containerStyle: {
        marginBottom: 70,
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingVertical: 12,
      },
      textStyle: {
        fontSize: 15,
        fontWeight: '600',
        textAlign: 'center',
        lineHeight: 22,
      },
    });
  };

  const plats = [
    { name: 'Pizza Pepperoni', price: '20dt', img: require('../../assets/images/pizza.png') },
    { name: 'Burger', price: '15dt', img: require('../../assets/images/burger.png') },
    { name: 'Sandwich', price: '7dt', img: require('../../assets/images/sandwich.png') },
  ];

  const boissons = [
    { name: 'Boga', price: '1,800dt', img: require('../../assets/images/b1.png') },
    { name: 'Fanta', price: '2,000dt', img: require('../../assets/images/b2.png') },
    { name: 'Jus', price: '2,000dt', img: require('../../assets/images/b5.png') },
    { name: 'Eau', price: '0,800dt', img: require('../../assets/images/eau.png') },
  ];

  return (
    <WithTabLayout navigation={navigation}>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back-outline" color="#163300" size={22} />
            <Text style={styles.backText}>Retour</Text>
          </TouchableOpacity>

          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>FastFood</Text>
            <Ionicons name="cart-outline" color="#163300" size={26} style={styles.cartIcon} />
          </View>

          <Text style={styles.sectionTitle}>Plats</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalList}>
            <View style={styles.itemsRow}>
              {plats.map((item, index) => (
                <View style={styles.itemBox} key={index}>
                  <Image source={item.img} style={styles.image} />
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.price}>{item.price}</Text>
                  <TouchableOpacity>
                    <Ionicons name="add-circle-outline" size={24} color="#163300" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </ScrollView>

          <Text style={styles.sectionTitle}>Boissons</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalList}>
            <View style={styles.itemsRow}>
              {boissons.map((item, index) => (
                <View style={styles.itemBox} key={index}>
                  <Image source={item.img} style={styles.image} />
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.price}>{item.price}</Text>
                  <TouchableOpacity>
                    <Ionicons name="add-circle-outline" size={24} color="#163300" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.button} onPress={showToast}>
            <Text style={styles.buttonText}>Commander</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </WithTabLayout>
  );
}

export default Menu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backText: {
    marginLeft: 8,
    fontWeight: '600',
    fontSize: 16,
    color: '#163300',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  cartIcon: {
    position: 'absolute',
    right: 0,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#163300',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginVertical: 10,
    color: '#163300',
  },
  horizontalList: {
    marginBottom: 25,
  },
  itemsRow: {
    flexDirection: 'row',
  },
  itemBox: {
    width: 130,
    backgroundColor: 'white',
    borderRadius: 14,
    padding: 10,
    marginRight: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 2,
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
    color: '#163300',
  },
  price: {
    fontSize: 14,
    color: '#7DA453',
    marginBottom: 6,
  },
  button: {
    backgroundColor: '#163300',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    width: '75%',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
