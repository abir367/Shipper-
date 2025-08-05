import { Ionicons } from '@expo/vector-icons';
import { Alert, Dimensions, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import WithTabLayout from './WithTabLayout';

function SuiviLivraison({ navigation }) {
  const livreur = {
    nom: 'Mohamed',
    tel: '+216XXXXXXXX',
    statut: 'En route',
    position: {
      latitude: 34.739500, 
      longitude: 10.755845,
    },
  };

  const appelerLivreur = async () => {
    try {
      const supported = await Linking.canOpenURL(`tel:${livreur.tel}`);
      if (supported) {
        await Linking.openURL(`tel:${livreur.tel}`);
      } else {
        Alert.alert('Erreur', 'Impossible de passer l\'appel sur cet appareil');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Une erreur est survenue lors de l\'appel');
    }
  };

  return (
    <WithTabLayout navigation={navigation} >
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()} 
            accessibilityRole="button"
            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
          >
            <Ionicons name="chevron-back-outline" size={24} color="#163300" />
            <Text style={styles.backText}>Retour</Text>
          </TouchableOpacity>
          <Text style={styles.pageTitle}>Suivi de livraison</Text>
          {/* Un View vide pour équilibrer le header */}
          <View style={{width: 70}} />
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            {livreur.nom} a accepté votre demande. Il sera chez vous dans environ 10 minutes.
          </Text>
        </View>

        <MapView
          style={styles.map}
          initialRegion={{
            latitude: livreur.position.latitude,
            longitude: livreur.position.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          showsUserLocation={false}
          showsMyLocationButton={false}
          loadingEnabled={true}
          loadingIndicatorColor="#163300"
        >
          <Marker
            coordinate={livreur.position}
            title={livreur.nom}
            description="Position actuelle du livreur"
            pinColor="#163300"
          />
        </MapView>

        <View style={styles.contactBox}>
          <Text style={styles.label}>Numéro du livreur</Text>
          <Text style={styles.phoneNumber}>{livreur.tel}</Text>
        </View>

        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>Statut actuel</Text>
          <Text style={styles.statusValue}>{livreur.statut}</Text>
        </View>

        <TouchableOpacity 
          style={styles.callButton} 
          onPress={appelerLivreur} 
          activeOpacity={0.7}
          accessibilityRole="button"
        >
          <Ionicons name="call" size={20} color="#fff" style={{ marginRight: 10 }} />
          <Text style={styles.callButtonText}>Appeler le livreur</Text>
        </TouchableOpacity>
      </View>
    </WithTabLayout>
  );
}

export default SuiviLivraison;

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 40,
    marginTop: 10,
    justifyContent: 'space-between',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    justifyContent: 'space-between',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  backText: {
    color: '#163300',
    fontWeight: '600',
    fontSize: 16,
    marginLeft: 5,
  },
  pageTitle: {
    marginTop:40,
    fontSize: 20,
    fontWeight: '700',
    color: '#163300',
    textAlign: 'center',
    flex: 1,
    marginBottom:0,
  },

  infoBox: {
    backgroundColor: '#E9F1DB',
    padding: 20,
    borderRadius: 12,
    marginBottom: 10,
  },
  infoText: {
    fontSize: 16,
    color: '#163300',
    fontWeight: '600',
    textAlign: 'center',
  },

  map: {
    width: width - 40,
    height: 200,
    borderRadius: 12,
    marginBottom: 10,
  },

  contactBox: {
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },
  phoneNumber: {
    fontSize: 18,
    color: '#163300',
    fontWeight: '700',
  },

  statusBox: {
    alignItems: 'center',
    marginBottom: 10,
  },
  statusLabel: {
    fontSize: 14,
    color: '#888',
  },
  statusValue: {
    fontSize: 18,
    color: '#2E7D32',
    fontWeight: '700',
  },

  callButton: {
    flexDirection: 'row',
    backgroundColor: '#163300',
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 30,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    shadowColor: '#163300',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  callButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
