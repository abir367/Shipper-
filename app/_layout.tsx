import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from "react";

import Alert from "../components/ui/AlertConfirm";
import CreerCompte from "../components/ui/CreerCompte";
import Menu from "../components/ui/Menu";
import NotificationSupp from "../components/ui/NotificationSupp";
import PageAccueil from "../components/ui/PageAccueil";
import Service from '../components/ui/Service';
import SignUp from "../components/ui/SignUp";
import SuiviDemande from "../components/ui/SuiviDemande";
import SuiviLivraison from "../components/ui/SuiviLivraison";

export default function App() {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Accueil">
        <Stack.Screen name="Accueil" component={PageAccueil} />
        <Stack.Screen name="Connexion" component={SignUp} />
        <Stack.Screen name="Creercompte" component={CreerCompte} />
        <Stack.Screen name="Service" component={Service} />
        <Stack.Screen name="Menu" component={Menu} />
        <Stack.Screen name="SuiviDemande" component={SuiviDemande} />
        <Stack.Screen name="Alert" component={Alert} />
        <Stack.Screen name="SuiviLivraison" component={SuiviLivraison} />
        <Stack.Screen name="NotificationSupp" component={NotificationSupp} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
