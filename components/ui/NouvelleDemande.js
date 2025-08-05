import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useCallback, useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';

import CarteAvecRecherche from './CarteAvecRecherche';
import WithTabLayout from './WithTabLayout';

function NouvelleDemande({ navigation }) {
  const [adresseRecup, setAdresseRecup] = useState('');
  const [adresseLivr, setAdresseLivr] = useState('');
  const [positionRecup, setPositionRecup] = useState(null);
  const [positionLivr, setPositionLivr] = useState(null);
  const [descriptionObjet, setDescriptionObjet] = useState('');
  const [imageObjet, setImageObjet] = useState('');
  const [telephone, setTelephone] = useState('');
  const [heureLivraison, setHeureLivraison] = useState('');
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [envoiAutre, setEnvoiAutre] = useState(false);
  const [nomDestinataire, setNomDestinataire] = useState('');
  const [telDestinataire, setTelDestinataire] = useState('');

  const showToast = useCallback((message) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      Alert.alert('', message);
    }
  }, []);

  const isPhoneValid = (phone) => {
    // Validation simple: chiffres uniquement et longueur raisonnable
    const phoneRegex = /^[0-9]{6,15}$/;
    return phoneRegex.test(phone.replace(/\s+/g, ''));
  };

  const envoyerCommande = useCallback(() => {
    if (
      !adresseRecup.trim() ||
      !adresseLivr.trim() ||
      !descriptionObjet.trim() ||
      !telephone.trim() ||
      !heureLivraison.trim() ||
      (envoiAutre && (!nomDestinataire.trim() || !telDestinataire.trim()))
    ) {
      showToast('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    if (!isPhoneValid(telephone)) {
      showToast('Veuillez saisir un numéro de téléphone valide.');
      return;
    }
    if (envoiAutre && !isPhoneValid(telDestinataire)) {
      showToast('Veuillez saisir un numéro de téléphone valide pour le destinataire.');
      return;
    }

    showToast('Votre demande de livraison a été enregistrée.');
    navigation.navigate('SuiviDemande');
  }, [
    adresseRecup,
    adresseLivr,
    descriptionObjet,
    telephone,
    heureLivraison,
    envoiAutre,
    nomDestinataire,
    telDestinataire,
    navigation,
    showToast,
  ]);

  const choisirImage = useCallback(async () => {
    const permissionCam = await ImagePicker.requestCameraPermissionsAsync();
    const permissionMedias = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionCam.granted || !permissionMedias.granted) {
      Alert.alert('Permission requise', "Autorisez l'accès à la caméra et à la galerie.");
      return;
    }

    Alert.alert('Ajouter une image', 'Choisissez une méthode', [
      {
        text: 'Galerie',
        onPress: async () => {
          const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 1,
          });
          if (!result.canceled) setImageObjet(result.assets[0].uri);
        },
      },
      {
        text: 'Caméra',
        onPress: async () => {
          const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            quality: 1,
          });
          if (!result.canceled) setImageObjet(result.assets[0].uri);
        },
      },
      { text: 'Annuler', style: 'cancel' },
    ]);
  }, []);

  const onTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const hh = selectedTime.getHours().toString().padStart(2, '0');
      const mm = selectedTime.getMinutes().toString().padStart(2, '0');
      setHeureLivraison(`${hh}:${mm}`);
    }
  };

  const formatAdresse = (address) => {
    if (!address) return 'Adresse inconnue';
    return [
      address.name,
      address.street,
      address.city,
      address.region,
      address.postalCode,
      address.country,
    ]
      .filter(Boolean)
      .join(', ');
  };

  return (
    <WithTabLayout navigation={navigation}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 100 }}>
          <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back-outline" size={20} />
            <Text style={styles.backText}>Retour</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Nouvelle demande de livraison</Text>

          <View style={styles.formContainer}>
            <Text style={styles.label}>Adresse de récupération *</Text>
            <TextInput
              placeholder="Adresse de récupération"
              value={adresseRecup}
              onChangeText={setAdresseRecup}
              style={styles.input}
            />
            <CarteAvecRecherche
              onPositionChange={(coords) => {
                setPositionRecup(coords);
                Location.reverseGeocodeAsync(coords)
                  .then((addresses) => {
                    if (addresses?.length > 0) setAdresseRecup(formatAdresse(addresses[0]));
                    else setAdresseRecup('Adresse inconnue');
                  })
                  .catch(() => setAdresseRecup('Adresse inconnue'));
              }}
            />

            <Text style={styles.label}>Adresse de livraison *</Text>
            <TextInput
              placeholder="Adresse de livraison"
              value={adresseLivr}
              onChangeText={setAdresseLivr}
              style={styles.input}
            />
            <CarteAvecRecherche
              onPositionChange={(coords) => {
                setPositionLivr(coords);
                Location.reverseGeocodeAsync(coords)
                  .then((addresses) => {
                    if (addresses?.length > 0) setAdresseLivr(formatAdresse(addresses[0]));
                    else setAdresseLivr('Adresse inconnue');
                  })
                  .catch(() => setAdresseLivr('Adresse inconnue'));
              }}
            />

            <Text style={styles.label}>Description de l&apos;objet *</Text>
            <TextInput
              placeholder="Décrivez l'objet"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              style={[styles.input, styles.multilineInput]}
              value={descriptionObjet}
              onChangeText={setDescriptionObjet}
            />

            <Text style={styles.label}>Image de l&apos;objet (facultatif)</Text>
            <View style={styles.inputRow}>
              <TextInput
                placeholder="Nom ou aperçu"
                value={imageObjet}
                onChangeText={setImageObjet}
                style={styles.inputFlex}
              />
              <TouchableOpacity onPress={choisirImage}>
                <Ionicons name="camera-outline" size={24} color="#163300" />
              </TouchableOpacity>
            </View>
            {imageObjet ? (
              <Image
                source={{ uri: imageObjet }}
                style={{ width: 120, height: 120, marginTop: 8 }}
              />
            ) : null}

            <Text style={styles.label}>Téléphone *</Text>
            <TextInput
              keyboardType="phone-pad"
              placeholder="Numéro de téléphone"
              value={telephone}
              onChangeText={setTelephone}
              style={styles.input}
            />

            <Text style={styles.label}>Heure de livraison *</Text>
            <TouchableOpacity onPress={() => setShowTimePicker(true)}>
              <TextInput
                placeholder="HH:MM"
                value={heureLivraison}
                editable={false}
                style={styles.input}
              />
            </TouchableOpacity>

            {showTimePicker && (
              <DateTimePicker
                mode="time"
                value={new Date()}
                display="spinner"
                onChange={onTimeChange}
                is24Hour={true}
              />
            )}

            <View style={{ marginTop: 16 }}>
              <Text style={styles.label}>Voulez-vous envoyer cette livraison à quelqu&apos;un ? *</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity
                  style={styles.radioButton}
                  onPress={() => setEnvoiAutre(true)}
                >
                  <Ionicons
                    name={envoiAutre ? 'radio-button-on' : 'radio-button-off'}
                    size={20}
                    color="#163300"
                  />
                  <Text style={{ marginLeft: 8 }}>Oui</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.radioButton, { marginLeft: 20 }]}
                  onPress={() => setEnvoiAutre(false)}
                >
                  <Ionicons
                    name={!envoiAutre ? 'radio-button-on' : 'radio-button-off'}
                    size={20}
                    color="#163300"
                  />
                  <Text style={{ marginLeft: 8 }}>Non</Text>
                </TouchableOpacity>
              </View>

              {envoiAutre && (
                <>
                  <Text style={[styles.label, { marginTop: 12 }]}>Nom de la personne *</Text>
                  <TextInput
                    placeholder="Nom complet"
                    value={nomDestinataire}
                    onChangeText={setNomDestinataire}
                    style={styles.input}
                  />
                  <Text style={styles.label}>Téléphone de la personne *</Text>
                  <TextInput
                    placeholder="Numéro de téléphone"
                    keyboardType="phone-pad"
                    value={telDestinataire}
                    onChangeText={setTelDestinataire}
                    style={styles.input}
                  />
                </>
              )}
            </View>
          </View>

          <TouchableOpacity style={styles.buttonContainer} onPress={envoyerCommande}>
            <Text style={styles.buttonText}>Passer la demande</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </WithTabLayout>
  );
}

export default NouvelleDemande;



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4FFF0',
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  backText: {
    marginLeft: 6,
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    color: '#163300',
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0.8,
    borderColor: '#ccc',
    marginBottom: 10,
  },
  inputFlex: {
    flex: 1,
    paddingVertical: 8,
    fontSize: 15,
  },
  input: {
    borderBottomWidth: 0.8,
    borderColor: '#ccc',
    fontSize: 15,
    marginBottom: 12,
    paddingVertical: 8,
  },
  multilineInput: {
    minHeight: 80,
  },
  buttonContainer: {
    backgroundColor: '#163300',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    alignSelf: 'center',
    width: '90%',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  radioButton: {
  flexDirection: 'row',
  alignItems: 'center',
},

});
