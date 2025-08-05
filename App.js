import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootSiblingParent } from 'react-native-root-siblings';
import 'react-native-url-polyfill/auto';

import Account from "./components/ui/Account";
import Alert from "./components/ui/AlertConfirm";
import CarteAvecRecherche from './components/ui/CarteAvecRecherche';
import CreerCompte from "./components/ui/CreerCompte";
import Historique from './components/ui/Historique';
import Menu from "./components/ui/Menu";
import Message from './components/ui/Message';
import Notification from './components/ui/Notification';
import NotificationSupp from "./components/ui/NotificationSupp";
import NouvelleDemande from "./components/ui/NouvelleDemande";
import PageAccueil from "./components/ui/PageAccueil";
import Paiement from './components/ui/Paiement';
import Rechercher from './components/ui/Rechercher';
import Resto from './components/ui/Resto';

import Service from './components/ui/Service';
import Shop from './components/ui/Shop';
import SignUp from "./components/ui/SignUp";
import SuiviDemande from "./components/ui/SuiviDemande";
import SuiviLivraison from "./components/ui/SuiviLivraison";
import SuiviPaiement from './components/ui/SuiviPaiement';
import WithTabLayout from './components/ui/WithTabLayout';

export default function App() {
  const Stack = createNativeStackNavigator();

  return (
    <RootSiblingParent> 
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Accueil" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Accueil" component={PageAccueil} />
          <Stack.Screen name="SignUp" component={SignUp} />
          <Stack.Screen name="CreerCompte" component={CreerCompte} />
          <Stack.Screen name="Service" component={Service} />
          <Stack.Screen name="Menu" component={Menu} />
          <Stack.Screen name="NouvelleDemande" component={NouvelleDemande} />
          <Stack.Screen name="SuiviDemande" component={SuiviDemande} />
          <Stack.Screen name="Alert" component={Alert} />
          <Stack.Screen name="SuiviLivraison" component={SuiviLivraison} />
          <Stack.Screen name="NotificationSupp" component={NotificationSupp} />
          <Stack.Screen name="Account" component={Account}/>
          <Stack.Screen name="Notification" component={Notification}/>
          <Stack.Screen name='Message' component={Message}/>
          <Stack.Screen name="Resto" component={Resto}/>
          <Stack.Screen name="WithTabLayout" component={WithTabLayout}/>
          <Stack.Screen name="Shop" component={Shop}/>
          <Stack.Screen name="Historique" component={Historique}/>
          <Stack.Screen name='Paiement' component={Paiement}/>
          <Stack.Screen name="CarteAvecRecherche" component={CarteAvecRecherche}/>
          <Stack.Screen name="SuiviPaiement" component={SuiviPaiement}/>
          <Stack.Screen name="Rechercher" component={Rechercher}/>
        </Stack.Navigator>
      </NavigationContainer>
    </RootSiblingParent>
  );
}
