import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as Animatable from 'react-native-animatable';
import Rechercher from './Rechercher';
import WithTabLayout from './WithTabLayout';

function Service({ navigation }) {

  const services = [
    {
      icon: 'fast-food-outline',
      label: 'FastFood',
      route: 'Resto',
    },
    {
      icon: 'cart-outline',
      label: 'Magasin',
      route: 'Shop',
    },
    {
      icon: 'card-outline',
      label: 'Paiement\nfactures',
      route: 'Paiement',
    },
    {
      icon: 'briefcase-outline',
      label: 'Collecte du\npaquet',
      route: 'NouvelleDemande',
    },
  ];
  const [searchQuery,setSearchQuery]=useState('');
  
  function handleSearch(text) {
  const resultat = Rechercher(text);

  if (resultat) {
    navigation.navigate(resultat.route);
  } else {
    alert("Aucun résultat trouvé !");
  }
}

  return (
    <WithTabLayout navigation={navigation}>
      <View style={styles.container}>

        <View style={styles.header}>
          <View style={styles.searchBox}>
            <Ionicons name="search-outline" size={20} color="#163300" style={styles.searchIcon} />
            <TextInput
              placeholder="Rechercher un service..."
              style={styles.searchInput}
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={() => handleSearch(searchQuery)}
            />
          </View>

          <TouchableOpacity onPress={() => navigation.navigate('Notification')}>
            <Ionicons name="notifications-outline" size={26} color="#163300" />
          </TouchableOpacity>
        </View>

        <View style={styles.centerBox}>
          <View style={styles.content}>
            <Text style={styles.title}>Découvrez nos services</Text>
          </View>

          <View style={styles.servicesRow}>
            {services.map((service, index) => (
              <Animatable.View
                key={index}
                animation="fadeInUp"
                delay={index * 150}
                duration={500}
                style={styles.serviceItemWrapper}
              >
                <TouchableOpacity
                  style={styles.serviceItem}
                  onPress={() => navigation.navigate(service.route)}
                  activeOpacity={0.85}
                >
                  <View style={styles.iconCircle}>
                    <Ionicons name={service.icon} size={36} color="#163300" />
                  </View>
                  <Text style={styles.textCenter}>{service.label}</Text>
                </TouchableOpacity>
              </Animatable.View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Menu')}
        >
          <Text style={styles.buttonText}>📦 Nouvelle demande de livraison</Text>
        </TouchableOpacity>
      </View>
    </WithTabLayout>
  );
}

export default Service;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FFF5',
    paddingHorizontal: 20,
    paddingVertical: 20,
    justifyContent: 'space-between',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    marginTop:20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flex: 1,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  searchIcon: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },

  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    textAlign: 'center',
    color: '#163300',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  servicesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  serviceItemWrapper: {
    width: '45%',
    alignItems: 'center',
    marginBottom: 25,
  },
  serviceItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: '#9EE96A',
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 5,
  },
  textCenter: {
    textAlign: 'center',
    fontSize: 14,
    color: '#163300',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#163300',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    alignSelf: 'center',
    width: '90%',
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
