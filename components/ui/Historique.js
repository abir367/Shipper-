import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import WithTabLayout from './WithTabLayout';

function Historique({ navigation }) {
  return (
    <WithTabLayout navigation={navigation}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back-outline" color="#163300" size={22} />
          <Text style={styles.backText}>Retour</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Historique des dernières livraisons</Text>

        <View style={styles.notificationBox}>
          <Text style={styles.notificationText}>
            Vous n&apos;avez pas encore de livraisons 
          </Text>
        </View>
      </View>
    </WithTabLayout>
  );
}

export default Historique;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 40,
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
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#163300',
    marginBottom: 25,
  },
  notificationBox: {
    backgroundColor: '#F4FFF0',
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#9EE96A',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  notificationText: {
    fontSize: 16,
    color: '#4A4A4A',
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 22,
  },
});
