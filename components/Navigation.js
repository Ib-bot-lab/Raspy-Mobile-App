import { StyleSheet, Text, View,ActivityIndicator } from "react-native";
import React, { useContext, useEffect } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { StatusBar } from "expo-status-bar";
import * as NavigationBar from "expo-navigation-bar";
import GestureRecognizer from "react-native-swipe-gestures";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import HomeScreen from "./screens/HomeScreen";
import ChatScreen from "./screens/ChatScreen";
import ProfileScreen from "./screens/ProfileScreen";
import ContactProfileScreen from "./screens/ContactProfileScreen";

import { AuthProvider, useAuth } from "@/components/context/AuthContext";
import { ChatProvider } from "@/components/context/ChatContext";

const Navigation = () => {
  const Stack = createStackNavigator();
  
  const { user, loading } = useAuth();

  // useEffect(() => {
  //   // Set the navigation bar background color
  //   NavigationBar.setBackgroundColorAsync(theme.background); // Black background

  //   // Set the navigation bar button style (icon color)
  //   NavigationBar.setButtonStyleAsync(
  //     theme.background === "#000000" ? "light" : "dark"
  //   ); // Use 'light' for white icons or 'dark' for black icons
  // }, [theme]);

 
    if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#25D366" />
      </View>
    );
  }

  return (
    <>
      {/* <StatusBar
        backgroundColor={theme.background}
        style={theme.background === "#000000" ? "light" : "dark"}
      /> */}
      <Stack.Navigator
        // initialRouteName={""}
        screenOptions={{
          headerShown: false,
        }}
      >
         {!user ? (<>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
            </>
      ) : (
        <>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Chat" component={ChatScreen}    options={{
            headerShown: false,
            presentation: 'card',
          }}/>
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="ContactProfile" component={ContactProfileScreen} />
          </>
      )}
      </Stack.Navigator>
    </>
  );
};

export default Navigation;

const styles = StyleSheet.create({});
