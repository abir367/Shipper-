import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import {
  Dimensions,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';

const { width, height } = Dimensions.get('window');

const GOOGLE_API_KEY = 'TA_CLE_API_ICI'; // Remplace par ta vraie clé

export default function CarteAvecRecherche({ onPositionChange }) {
  const [region, setRegion] = useState({
    latitude: 36.8065,
    longitude: 10.1815,
    latitudeDelta: 0.015,
    longitudeDelta: 0.015,
  });

  const [marker, setMarker] = useState(null);
  const [query, setQuery] = useState('');
  const [predictions, setPredictions] = useState([]);

  // Recherche Google Places Autocomplete
  useEffect(() => {
    if (query.length < 3) {
      setPredictions([]);
      return;
    }

    const fetchPredictions = async () => {
      const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?key=${GOOGLE_API_KEY}&input=${encodeURIComponent(query)}&language=fr&types=address`;
      try {
        const response = await fetch(url);
        const json = await response.json();

        if (json.status === 'OK' && Array.isArray(json.predictions)) {
          setPredictions(json.predictions);
        } else {
          setPredictions([]);
          console.warn('Google Places Autocomplete error:', json.status);
        }
      } catch (error) {
        console.error('Fetch autocomplete error:', error);
        setPredictions([]);
      }
    };

    fetchPredictions();
  }, [query]);

  // Sélection d'une suggestion
  const onSelectPrediction = async (placeId, description) => {
    setQuery(description);
    setPredictions([]);
    Keyboard.dismiss();

    const url = `https://maps.googleapis.com/maps/api/place/details/json?key=${GOOGLE_API_KEY}&place_id=${placeId}&language=fr`;
    try {
      const response = await fetch(url);
      const json = await response.json();

      if (json.status === 'OK' && json.result.geometry) {
        const location = json.result.geometry.location;
        const coords = {
          latitude: location.lat,
          longitude: location.lng,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        };
        setRegion(coords);
        setMarker(coords);
        if (onPositionChange) onPositionChange(coords);
      }
    } catch (error) {
      console.error('Fetch place details error:', error);
    }
  };

  // Centrer sur la position utilisateur
  const centerOnUserLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        alert("Permission d'accès à la localisation refusée");
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      const coords = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      };
      setRegion(coords);
      setMarker(coords);
      if (onPositionChange) onPositionChange(coords);
    } catch (error) {
      alert("Impossible d'obtenir votre position");
    }
  };

  return (
    <View style={{ flex: 1, marginBottom: 20 }}>
      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#666" style={{ marginLeft: 10 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher dans Google Maps"
          value={query}
          onChangeText={setQuery}
          clearButtonMode="while-editing"
        />
        <TouchableOpacity style={styles.locateButton} onPress={centerOnUserLocation}>
          <Ionicons name="navigate-outline" size={20} color="#007AFF" />
        </TouchableOpacity>
      </View>

      {/* Liste des suggestions */}
      {predictions.length > 0 && (
        <View style={styles.predictionsList}>
          {predictions.map((prediction) => (
            <TouchableOpacity
              key={prediction.place_id}
              style={styles.predictionItem}
              onPress={() => onSelectPrediction(prediction.place_id, prediction.description)}
            >
              <Ionicons name="location-outline" size={18} color="#007AFF" />
              <View style={{ flex: 1, marginLeft: 6 }}>
                <Text numberOfLines={1}>{prediction.description}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Carte */}
      <MapView
        style={styles.map}
        region={region}
        onPress={(e) => {
          const coords = e.nativeEvent.coordinate;
          setMarker(coords);
          setRegion({ ...coords, latitudeDelta: 0.015, longitudeDelta: 0.015 });
          if (onPositionChange) onPositionChange(coords);
          setQuery('');
          setPredictions([]);
        }}
      >
        {marker && <Marker coordinate={marker} />}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    width: width - 60,
    height: height / 3,
  },
  searchContainer: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 80,
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 25,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    shadowOffset: { width: 0, height: 2 },
    zIndex: 10,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 15,
    paddingHorizontal: 10,
    borderRadius: 25,
    backgroundColor: 'white',
  },
  locateButton: {
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  predictionsList: {
    position: 'absolute',
    top: 55,
    left: 10,
    right: 10,
    backgroundColor: 'white',
    borderRadius: 10,
    maxHeight: 180,
    elevation: 5,
    zIndex: 20,
    paddingVertical: 4,
  },
  predictionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomColor: '#ddd',
    borderBottomWidth: 1,
  },
});
