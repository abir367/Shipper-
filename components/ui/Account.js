import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useState } from 'react';
import {
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import CarteAvecRecherche from './CarteAvecRecherche';
import WithTabLayout from './WithTabLayout';

const screenWidth = Dimensions.get('window').width;

function Account({ navigation }) {
  const user = {
    FirstName: 'x',
    Lastname: '',
  };

  const [nom, setNom] = useState('');
  const [tel, setTel] = useState('');
  const [adresseUser, setAdresseUser] = useState('');
  const [positionRecup, setPositionRecup] = useState(null);
  const [carte, setCarte] = useState('');

  return (
    <WithTabLayout navigation={navigation}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.topContainer}>
          <View style={styles.headerContent}>
            <View style={styles.avatarWrapper}>
              <View style={styles.iconBox}>
                <Ionicons name="person-outline" size={28} color="#163300" />
              </View>
              <TouchableOpacity
                style={styles.editIcon}
                onPress={() => navigation.navigate('EditProfile')}
              >
                <Ionicons name="pencil" size={14} color="#fff" />
              </TouchableOpacity>
            </View>

            <Text style={styles.userName}>{user.FirstName} {user.Lastname}</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.body}>
          <Text style={styles.sectionTitle}>Informations personnelles</Text>

         
          <View style={styles.form}>
            <Text style={styles.label}>Nom:</Text>
            <TextInput
              placeholder="Votre nom"
              style={styles.input}
              value={nom}
              onChangeText={setNom}
            />
          </View>

          
          <View style={styles.form}>
            <Text style={styles.label}>Numéro de téléphone:</Text>
            <TextInput
              style={styles.input}
              placeholder="Votre numéro de téléphone"
              keyboardType="phone-pad"
              value={tel}
              onChangeText={setTel}
            />
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Adresse:</Text>
            <TextInput
              placeholder="Adresse sélectionnée"
              style={[styles.input, { marginBottom: 10 }]}
              value={adresseUser}
              onChangeText={setAdresseUser}
            />
            <CarteAvecRecherche
              onPositionChange={(coords) => {
                setPositionRecup(coords);
                Location.reverseGeocodeAsync(coords).then(([address]) => {
                  const parts = [
                    address.name,
                    address.street,
                    address.city,
                    address.region,
                    address.postalCode,
                    address.country,
                  ].filter(Boolean);
                  setAdresseUser(parts.join(', '));
                });
              }}
            />
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Numéro de carte bancaire :</Text>
            <TextInput
              style={styles.input}
              placeholder="0000 0000 0000 0000"
              keyboardType="number-pad"
              value={carte}
              onChangeText={setCarte}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </WithTabLayout>
  );
}

export default Account;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FFF2',
  },
  topContainer: {
    width: screenWidth,
    marginTop:40,
    backgroundColor: '#163300',
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrapper: {
    position: 'relative',
    marginRight: 15,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editIcon: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#163300',
    borderRadius: 10,
    padding: 3,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  body: {
    padding: 20,
    paddingBottom: 120,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#163300',
    marginBottom: 10,
  },
  form: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    color: '#4A4A4A',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: '#fff',
  },
});
