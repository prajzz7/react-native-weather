import React from 'react';
import { View, Text, StyleSheet, PermissionsAndroid, Button, Platform } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';


export default function HomeScreen() {

  const handleGetLocation = async () => {
    if(Platform.OS === "andorid"){
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      console.log("granted", granted);
      
    }
  }

  return (
    <View style={styles.container}>
      <Button title='location' onPress={handleGetLocation}>
        <Text style={styles.text}>Get Location</Text>
      </Button>
      <Text style={styles.text}>Home Screen</Text>
{/* <Ionicons name="home" size={50} color="red" /> */}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', // dark bg makes glass pop
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 20,
  },
});