import { Ionicons } from '@expo/vector-icons';
import { useRoute } from '@react-navigation/native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

function TabBar({ navigation }) {
  const tabs = [
    { name: 'home-outline', label: 'Accueil', route: 'Service' },
    { name: 'chatbubble-ellipses-outline', label: 'Messages', route: 'Message' },
    { name: 'clipboard-outline', label: 'Historique', route: 'Historique' },
    { name: 'person-outline', label: 'Profil', route: 'Account' },
  ];

  const route = useRoute(); // récupère la route active

  return (
    <View style={styles.tabBarContainer}>
      {tabs.map((tab) => {
        const isActive = route.name === tab.route; // compare avec la route active

        return (
          <TouchableOpacity
            key={tab.label}
            style={styles.tabItem}
            activeOpacity={0.7}
            onPress={() => navigation.navigate(tab.route)}
          >
            <Ionicons
              name={tab.name}
              size={26}
              color={isActive ? '#9EE96A' : '#163300'}
            />
            <Text
              style={[
                styles.tabLabel,
                { color: isActive ? '#9EE96A' : '#163300' },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default TabBar;

const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 15,
    height: 100,
    backgroundColor: '#f9fff5',
    borderTopWidth: 1,
    borderTopColor: '#c1dca7',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    width: '100%',
  },

  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 13,
    marginTop: 4,
    fontWeight: '700',
  },
});
