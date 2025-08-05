import { Ionicons } from "@expo/vector-icons";
import { Picker } from '@react-native-picker/picker';
import { useState } from "react";
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import * as ImagePicker from 'expo-image-picker';
import WithTabLayout from "./WithTabLayout";

function Paiement({ navigation }) {
  const [selectedFacture, setSelectedFacture] = useState('electricite');
  const [selectedType, setSelectedType] = useState('carte');
  const [numeroFacture, setNumeroFacture] = useState('');
  const [montant, setMontant] = useState('');
  const [nomTitulaire, setNomTitulaire] = useState('');
  const [imageFacture, setImageFacture] = useState('');

  const choisirImage = async () => {
    // Demande les permissions caméra et galerie
    const permCam = await ImagePicker.requestCameraPermissionsAsync();
    const permLib = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permCam.granted || !permLib.granted) {
      Alert.alert(
        'Permission requise',
        'Autorisez l’accès à la caméra ET à la galerie pour importer une image.'
      );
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
          if (!result.canceled) setImageFacture(result.assets[0].uri);
        },
      },
      {
        text: 'Caméra',
        onPress: async () => {
          const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            quality: 1,
          });
          if (!result.canceled) setImageFacture(result.assets[0].uri);
        },
      },
      { text: 'Annuler', style: 'cancel' },
    ]);
  };

  const validerEtPayer = () => {
    if (!numeroFacture || !montant) {
      Alert.alert("Champs requis", "Veuillez remplir le numéro de facture et le montant.");
      return;
    }

    if (isNaN(parseFloat(montant))) {
      Alert.alert("Montant invalide", "Veuillez saisir un montant valide.");
      return;
    }

    // Ici tu pourrais ajouter la logique d’envoi/validation réelle...

    navigation.navigate('SuiviPaiement');
  };

  return (
    <WithTabLayout navigation={navigation}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

          <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
            <Ionicons name='chevron-back-outline' color='#163300' size={24} />
            <Text style={styles.backText}>Retour</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Payer votre facture rapidement</Text>

          <View style={styles.section}>
            <Text style={styles.label}>Type de facture :</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedFacture}
                onValueChange={(itemValue) => setSelectedFacture(itemValue)}
                style={styles.picker}
              >
                <Picker.Item label="Électricité" value="electricite" />
                <Picker.Item label="Eau" value="eau" />
                <Picker.Item label="CNAM" value="cnam" />
                <Picker.Item label="Téléphone" value="tel" />
                <Picker.Item label="Internet" value="wifi" />
                <Picker.Item label="Autre" value="autre" />
              </Picker>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Méthode de paiement :</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedType}
                onValueChange={(itemValue) => setSelectedType(itemValue)}
                style={styles.picker}
              >
                <Picker.Item label="Carte bancaire" value="carte" />
                <Picker.Item label="Cash" value="direct" />
              </Picker>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Numéro de facture :</Text>
            <TextInput
              placeholder="Ex:0123456789"
              style={styles.input}
              value={numeroFacture}
              onChangeText={setNumeroFacture}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Image de la facture :</Text>
            <TouchableOpacity style={styles.imageButton} onPress={choisirImage}>
              <Text style={styles.imageButtonText}>
                {imageFacture ? 'Changer l’image' : 'Importer une image'}
              </Text>
            </TouchableOpacity>
            {imageFacture && (
              <Image
                source={{ uri: imageFacture }}
                style={styles.imagePreview}
                resizeMode="contain"
              />
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Montant à payer (DT) :</Text>
            <TextInput
              placeholder="Ex: 58.300"
              style={styles.input}
              value={montant}
              onChangeText={setMontant}
              keyboardType="decimal-pad"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Nom du titulaire  :</Text>
            <TextInput
              placeholder="Nom complet"
              style={styles.input}
              value={nomTitulaire}
              onChangeText={setNomTitulaire}
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={validerEtPayer}>
            <Text style={styles.buttonText}>Payer maintenant</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </WithTabLayout>
  );
}

export default Paiement;

const styles = StyleSheet.create({
  container: {
    minHeight:'100%',
    padding: 24,
    backgroundColor: '#F4FFF0',
    marginTop:20,
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  backText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#163300',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#163300',
    textAlign: 'center',
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#9EE96A',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  picker: {
    height: 60,
    width: '100%',
  },
  button: {
    backgroundColor: '#163300',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    alignSelf: 'center',
    width: '80%',
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#9EE96A',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
  },
  imageButton: {
    backgroundColor: '#9EE96A',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  imageButtonText: {
    color: '#163300',
    fontWeight: 'bold',
  },
  imagePreview: {
    marginTop: 10,
    width: '100%',
    height: 150,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
});
