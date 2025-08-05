import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import WithTabLayout from './WithTabLayout';

function Notification({navigation}) {
  return (
  <WithTabLayout navigation={navigation} >

    <View style={styles.container}>
        <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back-outline" color="black" size={20} />
          <Text style={styles.backText}>Retour</Text>
        </TouchableOpacity>
      <Text style={styles.title}>Notifications</Text>
      <View style={styles.notificationBox}>
        
      </View>
      <View style={styles.tabBarWrapper}>

      </View>
    </View>
  </WithTabLayout>
  );
}

export default Notification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 40,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#163300',
    marginBottom: 30,
    alignSelf: 'flex-start',
  },
  notificationBox: {
    backgroundColor: '#F0F8E9',
    paddingVertical: 20,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#9EE96A',
    width: '100%',
    shadowColor: '#9EE96A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  notificationText: {
    fontSize: 16,
    color: '#4A4A4A',
    fontWeight: '600',
    textAlign: 'center',
  },
  tabBarWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
   backRow: {
    flexDirection: 'row',
    alignSelf:'Left',
    marginBottom: 20,
  },
  backText: {
    marginLeft: 0,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
