import { createNativeStackNavigator } from "@react-navigation/native-stack"

import LocationPicker from "../screens/LocationPicker"
import HomeScreen from "../screens/HomeScreen"

const Stack = createNativeStackNavigator()

export default function HomeStack() {
    return(
        <Stack.Navigator>
                <Stack.Screen 
                  name="Home" 
                  component={HomeScreen} 
                  options={{ title: 'HomeScreen', headerShown: false }} 
                /> 
                <Stack.Screen
                  name="LocationPicker" 
                  component={LocationPicker} 
                  options={{ title: 'LocationPicker', headerShown: false }} 
                />
        </Stack.Navigator>
    )
}