import React, { useEffect } from 'react';
import { SafeAreaView, StatusBar, useColorScheme, View } from 'react-native';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import firebase from '@react-native-firebase/app';

import MapScreen from './components/GetLocation';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };

   useEffect(() => {
    console.log('Firebase initialized:', firebase.app().name); // Should log "[DEFAULT]"
  }, []);

  return (
    <SafeAreaView style={backgroundStyle}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <View>
        <MapScreen />
      </View>
    </SafeAreaView>
  );
}

export default App;
