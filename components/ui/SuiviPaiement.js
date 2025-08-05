import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import WithTabLayout from './WithTabLayout';

function SuiviPaiement({ navigation }) {
  return (
    <WithTabLayout navigation={navigation}>
      <View style={styles.container}>

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.back}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} // zone tactile plus large
          >
            <Ionicons name='chevron-back-outline' color='#163300' size={24} />
            <Text style={styles.backText}>Retour</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Ionicons name="checkmark-circle-outline" size={90} color="#4CAF50" style={styles.icon} />
          <Text style={styles.title}>Paiement réussi</Text>
          <Text style={styles.message}>
            Votre demande de paiement a été envoyée.
          </Text>
          <Text style={styles.details}>
            Elle sera confirmée par le livreur prochainement.
          </Text>

          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => navigation.navigate('Service')}
            accessibilityRole="button"
          >
            <Text style={styles.homeButtonText}>Retour à l’accueil</Text>
          </TouchableOpacity>
        </View>

      </View>
    </WithTabLayout>
  );
}

export default SuiviPaiement;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4FFF0',
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6, 
  },
  backText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#163300',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingTop: 20, 
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    color: '#163300',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  message: {
    fontSize: 15,
    color: '#333',
    textAlign: 'center',
    marginBottom: 5,
  },
  details: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    marginBottom: 40,
  },
  homeButton: {
    backgroundColor: '#163300',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 10,
  },
  homeButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
