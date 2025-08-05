import { StyleSheet, Text, View } from 'react-native';
import WithTabLayout from './WithTabLayout';

function NotificationSupp({navigation}) {
  return (
    <WithTabLayout navigation={navigation} >

    <View style={styles.container}>
      <Text style={styles.title}>Notifications</Text>
      <View style={styles.notificationBox}>
        <Text style={styles.notificationText}>
          Votre demande a été supprimée avec succès.
        </Text>
      </View>
      <View style={styles.tabBarWrapper}>

      </View>
    </View>
 </WithTabLayout>
  );
}

export default NotificationSupp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 50,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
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
});
