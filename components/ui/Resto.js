import { Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Animatable from 'react-native-animatable';

const restos = [
  { name: 'Mechmecha', image: require('../../assets/images/mechmecha.png') },
  { name: 'L’Agora', image: require('../../assets/images/lagora.png') },
  { name: 'Plan B', image: require('../../assets/images/planb.png') },
  { name: 'Pringless', image: require('../../assets/images/pringless.png') },
  { name: 'Tonton', image: require('../../assets/images/Tonton.png') },
];

function Resto({ navigation }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back-outline" color="#163300" size={22} />
        <Text style={styles.backText}>Retour</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Restaurants disponibles</Text>

      <ScrollView contentContainerStyle={styles.grid}>
        {restos.map((resto, index) => (
          <Animatable.View
            key={index}
            animation="fadeInUp"
            delay={index * 150}//chaque carte apparait l'une après l'autre
            duration={500}
            style={styles.card}

          >
            <TouchableOpacity
              onPress={() => navigation.navigate('Menu', { nomResto: resto.name })}
              style={styles.touchable}
              activeOpacity={0.8}
            >
              <Image source={resto.image} style={styles.image} />
              <Text style={styles.name}>{resto.name}</Text>
            </TouchableOpacity>
          </Animatable.View>
        ))}
      </ScrollView>
    </View>
  );
}

export default Resto;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
    backgroundColor: '#F8FFF2',
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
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
    textAlign: 'center',
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  card: {
    width: '47%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  touchable: {
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: 'white',
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    color: '#163300',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
