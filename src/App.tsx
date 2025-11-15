
import React from 'react';
import { StatusBar, StyleSheet, View, Text, TouchableOpacity} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card from './components/Card';

function App() {

  return (
    <SafeAreaView style={styles.container} >
    <Card tittle="Görkem Yılmaz" text="Ben her zaman hallederim." />
    <Card tittle="Asdasd" text="şlkgfşkfg. "/>
    <Card tittle="Kenan Yılmaz" text="Sivas"/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:'#dcdcdc',
  },
});

export default App;
