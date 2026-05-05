import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Dummy screens
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { Text } from 'react-native-svg';
import ProfileIcon from '../assets/Customers_icon.svg';
import WorkflowIcon from '../assets/workflow.svg';

// import Ionicons from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,

        // 🔹 ICONS
        tabBarIcon: ({ focused, color }) => {
          let iconName;

          if (route.name === 'Home') {
            // iconName = focused ? 'home' : 'home-outline';
            return <ProfileIcon width={24} height={24}/>
          } else if (route.name === 'Profile') {
            // iconName = focused ? 'person' : 'person-outline';
            return <ProfileIcon width={24} height={24}/>
          }

          //  return (
          //   <Ionicons
          //     name={iconName}
          //     size={24}
          //     color={color}
          //   />
          // );
          return <Text>All</Text>
        },

        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#888',

        // 🔹 FLOATING GLASS STYLE
        tabBarStyle: {
  position: 'absolute',
  bottom: 20,
  left: 20,
  right: 20,
  height: 65,
  borderRadius: 20,

  backgroundColor: 'rgba(255,255,255,0.15)', // translucent
  borderWidth: 1,
  borderColor: 'rgba(255,255,255,0.2)',

  shadowColor: '#000',
  shadowOpacity: 0.1,
  shadowRadius: 10,
  elevation: 5,
},

        // 🔹 BLUR BACKGROUND
        tabBarBackground: () => (
  <View
    style={{
      flex: 1,
      borderRadius: 20,
      backgroundColor: 'rgba(255,255,255,0.1)',
    }}
  />
)
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// const styles = StyleSheet.create({
//   tabBar: {
//     position: 'absolute',
//     bottom: 20,
//     left: 20,
//     right: 20,
//     height: 65,
//     borderRadius: 20,

//     backgroundColor: 'transparent',
//     borderTopWidth: 0,

//     elevation: 0,

//     overflow: 'hidden', // ⚠️ required for blur
//   },

//   blurContainer: {
//     flex: 1,
//     borderRadius: 20,
//     overflow: 'hidden',
//   },

//   overlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(255,255,255,0.15)',
//     borderRadius: 20,
//   },
// });