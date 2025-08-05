import { StyleSheet, Text, View } from 'react-native';
import WithTabLayout from './WithTabLayout';

function Message({ navigation }) {
  return (
    <WithTabLayout navigation={navigation}>
      <View style={styles.container}>
        <View style={styles.messageContainer}>
          
          <Text style={styles.messageTitle}>Aucun message pour le moment</Text>
          <Text style={styles.messageText}>
            Retrouvez ici vos conversations avec notre équipe d’assistance.
          </Text>
        </View>
      </View>
    </WithTabLayout>
  );
}

export default Message;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4FFF0',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  messageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 60,
  },
  
  messageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#163300',
    marginBottom: 10,
    textAlign: 'center',
  },
  messageText: {
    textAlign: 'center',
    fontWeight: '500',
    fontSize: 16,
    color: '#4A4A4A',
    paddingHorizontal: 10,
    lineHeight: 24,
  },
});
