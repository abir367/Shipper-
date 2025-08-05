import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import WithTabLayout from './WithTabLayout';

function Service({ navigation }) {
  const services = [
    {
      icon: 'fast-food-outline',
      label: 'FastFood',
      onPress: () => navigation.navigate('Resto'),
    },
    {
      icon: 'cart-outline',
      label: 'Magasin',
      onPress: () => navigation.navigate('Menu'),
    },
    {
      icon: 'card-outline',
      label: 'Paiement\nfactures',
      onPress: () => navigation.navigate('Menu'),
    },
    {
      icon: 'briefcase-outline',
      label: 'Collecte\npaquet',
      onPress: () => navigation.navigate('NouvelleDemande'),
    },
  ];

  return (
    <WithTabLayout navigation={navigation}>
      <View style={styles.container}>
        <Text style={styles.title}>
          Découvrez les services variés proposés par{' '}
          <Text style={styles.bold}>Shipper</Text>
        </Text>

        <View style={styles.grid}>
          {services.map((service, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              onPress={service.onPress}
              activeOpacity={0.8}
            >
              <View style={styles.iconWrapper}>
                <Ionicons name={service.icon} size={30} color="#163300" />
              </View>
              <Text style={styles.label}>{service.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Menu')}
        >
          <Text style={styles.buttonText}>Nouvelle demande de livraison</Text>
        </TouchableOpacity>
      </View>
    </WithTabLayout>
  );
}

export default Service;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 50,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    textAlign: 'center',
    color: '#163300',
    marginBottom: 30,
    lineHeight: 24,
  },
  bold: {
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
    columnGap: 10,
  },
  card: {
    width: '47%',
    backgroundColor: '#F5FDEB',
    paddingVertical: 20,
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#C3E9A4',
    shadowColor: '#9EE96A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  iconWrapper: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#9EE96A',
    borderRadius: 30,
    padding: 12,
    marginBottom: 8,
  },
  label: {
    textAlign: 'center',
    color: '#163300',
    fontWeight: '600',
    fontSize: 14,
    lineHeight: 18,
  },
  button: {
    backgroundColor: '#163300',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
