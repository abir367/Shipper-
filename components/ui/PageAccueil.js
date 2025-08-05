import { Ionicons } from '@expo/vector-icons';
import LottieView from 'lottie-react-native';
import { useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

function PageAccueil({ navigation }) {
  const Lang = [
    { code: 'fr', img: require('../../assets/images/fr-flag.png') },
    { code: 'eng', img: require('../../assets/images/usa_flag.png') },
    { code: 'arabe', img: require('../../assets/images/tun_flag.png') },
  ];

  const animations = {
    'Delivery.json': require('../../assets/animations/Delivery.json'),
    'shopping_cart.json': require('../../assets/animations/shopping_cart.json'),
    'Burger.json': require('../../assets/animations/Burger.json'),
    'Payment.json': require('../../assets/animations/Payment.json'),
  };

  const [selectedLang, setSelectedLang] = useState(Lang[0]);
  const [showLangues, setShowLangues] = useState(false);

  // Pour animation fade list langues (optionnel)
  const opacityAnim = useState(new Animated.Value(0))[0];

  const toggleLangues = () => {
    if (showLangues) {
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }).start(() => setShowLangues(false));
    } else {
      setShowLangues(true);
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }).start();
    }
  };

  const selectLangue = (item) => {
    setSelectedLang(item);
    toggleLangues();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image
            source={require('../../assets/images/ShipperLogoShipper.png')}
            style={styles.logo}
          />
        </View>

        <View style={styles.langContainer}>
          <TouchableOpacity onPress={toggleLangues} style={styles.langButton}>
            <Image source={selectedLang.img} style={styles.flagIcon} />
            <Ionicons
              name={showLangues ? 'chevron-up' : 'chevron-down'}
              size={16}
              color="white"
            />
          </TouchableOpacity>

          {showLangues && (
            <Animated.View style={[styles.dropdown, { opacity: opacityAnim }]}>
              {Lang.map((item, index) => (
                <TouchableOpacity
                  key={`${item.code}-${index}`}
                  onPress={() => selectLangue(item)}
                  style={styles.langItem}
                >
                  <Image source={item.img} style={styles.flagIcon} />
                  <Text style={styles.langLabel}>{item.code.toUpperCase()}</Text>
                </TouchableOpacity>
              ))}
            </Animated.View>
          )}
        </View>

        <Text style={styles.subtitle}>Livraison rapide</Text>

        <View style={styles.icons}>
          {[
            { label: 'Livraison', anim: 'Delivery.json' },
            { label: 'Shopping', anim: 'shopping_cart.json' },
            { label: 'FastFood', anim: 'Burger.json' },
            { label: 'Paiement\nfactures', anim: 'Payment.json' },
          ].map((item, index) => (
            <View key={index} style={styles.iconBox}>
              <LottieView
                source={animations[item.anim]}
                autoPlay
                loop
                resizeMode="contain"
                style={styles.lottie}
              />
              <Text style={styles.iconText}>{item.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.desc}>
          Besoin d’un objet rapidement ?{' '}
          <Text style={styles.highlight}>On vous le livre !</Text>
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('SignUp')}
        >
          <Text style={styles.buttonText}>Se connecter</Text>
        </TouchableOpacity>

        <View style={styles.registerContainer}>
          <Text style={styles.desc}>Pas encore inscrit ?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('CreerCompte')}>
            <Text style={styles.linkText}>Créer un compte</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>© Shipper 2025 - Tous droits réservés</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

export default PageAccueil;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#9EE96A',
    justifyContent: 'space-between',
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingBottom: 60,
  },

  logo: {
    width: width * 0.6,
    height: width * 0.6,
    resizeMode: 'contain',
    marginTop: 20,
  },

  header: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  langContainer: {
    marginTop: -80,
    alignItems: 'flex-end',
  },

  langButton: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },

  flagIcon: {
    width: 30,
    height: 20,
    marginRight: 4,
  },

  dropdown: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 8,
    padding: 6,
    maxHeight: 100,
    marginTop: 6,
  },

  langItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },

  langLabel: {
    color: 'white',
    marginLeft: 8,
    fontWeight: '600',
  },

  subtitle: {
    fontSize: 18,
    color: '#f0f0f0',
    fontWeight: '600',
    marginBottom: 20,
    marginTop: 20,
    alignSelf: 'center',
  },

  icons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
    marginVertical: 20,
  },

  iconBox: {
    backgroundColor: '#163300',
    padding: 6,
    borderRadius: 16,
    alignItems: 'center',
    width: width / 5,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },

  iconText: {
    color: 'white',
    marginTop: 6,
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '600',
  },

  desc: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    marginHorizontal: 10,
    marginVertical: 20,
  },

  highlight: {
    color: '#163300',
    fontWeight: 'bold',
  },

  button: {
    backgroundColor: '#163300',
    borderRadius: 12,
    alignSelf: 'center',
    paddingVertical: 12,
    paddingHorizontal: 40,
    marginVertical: 20,
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  registerContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 20,
  },

  linkText: {
    color: '#163300',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 6,
  },

  footer: {
    textAlign: 'center',
    color: 'white',
    fontSize: 12,
    marginVertical: 40,
  },

  lottie: {
    width: 80,
    height: 80,
    alignSelf: 'center',
  },
});
