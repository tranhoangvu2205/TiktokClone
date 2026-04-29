import { Tabs } from "expo-router";
import "../../global.css"
import { Text, View } from "react-native";
 import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';
export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" 
      options={{ headerTitle: "Home",
  
        tabBarIcon: ({ color, size }) => (
          <Entypo name="home" size={24} color="black" />
        )
      }} />
      <Tabs.Screen name="friends" 
      options={{ headerTitle: "Friends",
        tabBarIcon: ({ color, size }) => (
          <Feather name="users" size={24} color="black" />
        )
      }} />
      <Tabs.Screen name="newPost" 
      options={{ headerTitle: "New Post",
        tabBarIcon: ({ color, size }) => (
          <Feather name="plus-circle" size={24} color="black" />
        )
      }} />
      <Tabs.Screen name="inbox" 
      options={{ headerTitle: "Inbox",
        tabBarIcon: ({ color, size }) => (
          <Feather name="inbox" size={24} color="black" />
        )
      }} />
      <Tabs.Screen name="profile" 
      options={{ headerTitle: "Profile",
        tabBarIcon: ({ color, size }) => (
          <Feather name="user" size={24} color="black" />
        )
      }} />
     
    </Tabs>
  );
}