import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

function CreerCompte({ navigation }) {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');

  const isFormValid =
    nom.trim().length > 0 &&
    email.trim().length > 0 &&
    password.length >= 0 &&
    password === confirmPassword;

  const handleSubmit = () => {
    if (!isFormValid) {
      setError('Veuillez remplir correctement tous les champs.');
      return;
    }
    setError('');
    navigation.navigate('Service');
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity style={styles.backContainer} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back-outline" color="black" size={24} />
          <Text style={styles.backText}>Retour</Text>
        </TouchableOpacity>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>Créer un compte</Text>
          <Text style={styles.subtitle}>Veuillez remplir le formulaire ci-dessous</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            placeholder="Nom complet"
            placeholderTextColor="#D3C4C4"
            style={styles.input}
            value={nom}
            onChangeText={setNom}
            autoCapitalize="words"
          />
          <TextInput
            placeholder="Adresse électronique"
            placeholderTextColor="#D3C4C4"
            keyboardType="email-address"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <View style={styles.passwordRow}>
            <TextInput
              placeholder="Mot de passe sécurisé"
              placeholderTextColor="#D3C4C4"
              secureTextEntry={!showPassword}
              style={[styles.input, styles.passwordInput]}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{ padding: 8 }}>
              <Ionicons
                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                color="#163300"
                size={22}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.passwordRow}>
            <TextInput
              placeholder="Confirmer le mot de passe"
              placeholderTextColor="#D3C4C4"
              secureTextEntry={!showConfirm}
              style={[styles.input, styles.passwordInput]}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)} style={{ padding: 8 }}>
              <Ionicons
                name={showConfirm ? 'eye-outline' : 'eye-off-outline'}
                color="#163300"
                size={22}
              />
            </TouchableOpacity>
          </View>

          {password !== confirmPassword && confirmPassword.length > 0 && (//l'utilisateur a déjà commencé à écrire la confirmation)
            <Text style={styles.errorText}>Les mots de passe ne correspondent pas.</Text>
          )}

          {error !== '' && <Text style={styles.errorText}>{error}</Text>}
        </View>

        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={[styles.button, !isFormValid && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={!isFormValid}
          >
            <Text style={styles.buttonText}>Créer le compte</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

export default CreerCompte;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 10,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 60,
  },
  backContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  backText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '500',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#163300',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  form: {
    marginTop: 10,
  },
  input: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#D3C4C4',
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 20,
    fontSize: 16,
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  passwordInput: {
    flex: 1,
  },
  bottomSection: {
    padding: 10,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#163300',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    alignSelf: 'center',
    width: '80%',
    marginBottom: 40,
  },
  buttonDisabled: {
    backgroundColor: '#9EE96A',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    color: '#d00',
    marginTop: -10,
    marginBottom: 10,
    fontSize: 13,
    fontWeight: '600',
  },
});
