import { Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Animatable from 'react-native-animatable';
import WithTabLayout from './WithTabLayout';

function Shop({ navigation }) {
  const Produits = [
    { name: 'Eau', image: require('../../assets/images/eau.png'), prix: '0.800dt' },
    { name: 'Pain', image: require('../../assets/images/Pain.png'), prix: '0.300dt' },
    { name: 'Couche bébé', image: require('../../assets/images/couche.png'), prix: '15.000dt' },
    { name: 'Lait', image: require('../../assets/images/Lait.png'), prix: '1.500dt' },
  ];

  return (
    <WithTabLayout navigation={navigation}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        {/* En-tête avec retour et panier */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back-outline" color="#163300" size={22} />
            <Text style={styles.backText}>Retour</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => console.log('Panier appuyé')}>
            <Ionicons name="cart-outline" color="#163300" size={26} />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Magasin de Produits</Text>

        {/* Liste des produits */}
        <View style={styles.grid}>
          {Produits.map((produit, index) => (
            <Animatable.View
              key={index}
              animation="fadeInUp"
              delay={index * 150}
              duration={500}
              style={styles.card}
            >
              <TouchableOpacity
                onPress={() => navigation.navigate('SuiviDemande', { nomProduit: produit.name })}
                activeOpacity={0.8}
              >
                <Image source={produit.image} style={styles.image} />
                <Text style={styles.name}>{produit.name}</Text>
                <Text style={styles.price}>{produit.prix}</Text>
              </TouchableOpacity>
            </Animatable.View>
          ))}
        </View>

        {/* Bouton commander */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('SuiviDemande')}
        >
          <Text style={styles.buttonText}>Commander des produits</Text>
        </TouchableOpacity>

      </ScrollView>
    </WithTabLayout>
  );
}

export default Shop;

const styles = StyleSheet.create({
  scrollContainer: {
    paddingTop: 40,
    paddingBottom: 100,
    paddingHorizontal: 20,
    backgroundColor: '#F8FFF2',
    height:'100%'
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  backText: {
    marginLeft: 8,
    fontWeight: '600',
    fontSize: 16,
    color: '#163300',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#163300',
    marginBottom: 20,
    textAlign: 'center',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    width: '47%',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 1,
    borderColor: '#9EE96A',
    marginBottom: 10,
  },

  name: {
    fontSize: 16,
    color: '#163300',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },

  price: {
    fontSize: 14,
    color: '#7DA453',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  button: {
    backgroundColor: '#163300',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    width: '100%',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
