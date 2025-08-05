import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AlertConfirm from './AlertConfirm';
import WithTabLayout from './WithTabLayout';

function SuiviDemande({ navigation }) {
  const [showAlert, setShowAlert] = useState(false);

  const handleCancel = () => {
    setShowAlert(false);
  };

  const handleConfirm = () => {
    setShowAlert(false);
    navigation.navigate('NotificationSupp');
  };

  return (
    <WithTabLayout navigation={navigation}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()} accessibilityRole="button">
          <Ionicons name='chevron-back-outline' color='black' size={24} />
          <Text style={styles.backText}>Retour</Text>
        </TouchableOpacity>

        <View style={styles.messageContainer}>
          <Text style={styles.message}>
            Votre demande a bien été envoyée. Un livreur la prendra en charge sous peu.
          </Text>
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>🛒 Total des achats : <Text style={styles.amount}>-- dt</Text></Text>
          <Text style={styles.price}>🚚 Frais de livraison : <Text style={styles.amount}>-- dt</Text></Text>
          <Text style={styles.price}>💳 Prix total : <Text style={styles.amount}>-- dt</Text></Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SuiviLivraison')} accessibilityRole="button">
            <Text style={styles.buttonText}>Suivre la commande</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => setShowAlert(true)} accessibilityRole="button">
            <Text style={styles.buttonText}>Annuler la commande</Text>
          </TouchableOpacity>
        </View>

        <Modal
          transparent
          animationType="fade"
          visible={showAlert}
          onRequestClose={() => setShowAlert(false)}
        >
          <View style={styles.modalOverlay}>
            <AlertConfirm onCancel={handleCancel} onConfirm={handleConfirm} />
          </View>
        </Modal>
      </View>
    </WithTabLayout>
  );
}
export default SuiviDemande;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
    backgroundColor: '#fff',
    marginTop:20,
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  messageContainer: {
    marginBottom: 26,
    paddingHorizontal: 10,
  },
  message: {
    fontWeight: '600',
    fontSize: 17,
    textAlign: 'center',
    color: '#000',
    lineHeight: 22,
  },
  priceContainer: {
    marginVertical: 20,
  },
  price: {
    marginVertical: 4,
    fontSize: 18,
    fontWeight: '500',
    color: '#163300',
    textAlign: 'center',
  },
  amount: {
    fontWeight: 'bold',
    color: '#000',
  },
  buttonsContainer: {
  marginTop: 30,
  alignItems: 'center',
},

button: {
  backgroundColor: '#163300',
  borderRadius: 10,
  paddingVertical: 12,
  paddingHorizontal: 24,
  alignItems: 'center',
  width: '90%',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 2,
  elevation: 3,
  marginVertical: 6,  
},
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  cancelButton: {
    backgroundColor: '#A30000',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
  },
});

