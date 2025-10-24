import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../src/HomeScreen';
import NextScreen from '../src/NextScreen';
import ThirdScreen from './ThirdScreen';
import LoginPage from './LoginPage';
import Rentongo from './RentonGo';
import ProfileInfo from './ProfileInfo';
import Location from './Location';
import FilterScreen from './FilterScreen';
import StartDate from './StartDate';
import EndDate from './EndDate';
import Autos from './Autos';
import AutoReview from './AutoReview';
import AutoBooking from './AutoBooking';
import RentalScreen from './RentalScreen';  
import BookingScreen from './BookingScreen'
import ListedAutos from './ListedAutos'
import AddButton from './AddButton'
import ListCarDetails from './ListCarDetails';
import UserAutoDetails from './UserAutoDetails'
import CarReview from './CarReview';
import CarBooking from './CarBooking'
import Notification from './Notification';
import CarsSection from './CarsSection'
import AutosSection from './AutosSection'

export type RootStackParamList = {
  Home: undefined;
  NextScreen: undefined;
  ThirdScreen: undefined;
  LoginPage: undefined;
  Rentongo : undefined;
  ProfileInfo: undefined;
  Location: undefined;
  FilterScreen: undefined;
  StartDate: undefined;
  EndDate: undefined;
  Autos: undefined;
  AutoReview: undefined;
  AutoBooking: undefined;
  RentalScreen: undefined;
  BookingScreen: undefined;
  ListedAutos: undefined;
  AddButton: undefined;
ListCarDetails: undefined;
UserAutoDetails: undefined;
CarReview: undefined;
CarBooking: undefined
Notifiaction: undefined;
CarsSection: undefined;
AutosSection: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="NextScreen" component={NextScreen} />
        <Stack.Screen name='ThirdScreen' component={ThirdScreen}/>
        <Stack.Screen name='LoginPage' component={LoginPage}/>
        <Stack.Screen name='Rentongo' component={Rentongo}/>
        <Stack.Screen name='ProfileInfo' component={ProfileInfo}/>
        <Stack.Screen name='Location' component={Location}/>
        <Stack.Screen name='FilterScreen' component={FilterScreen}/>
        <Stack.Screen name='StartDate' component={StartDate}/>
        <Stack.Screen name='EndDate' component={EndDate}/>
        <Stack.Screen name='Autos' component={Autos}/>
        <Stack.Screen name='AutoReview' component={AutoReview}/>
        <Stack.Screen name="AutoBooking" component={AutoBooking}/>
         <Stack.Screen name="RentalScreen" component={RentalScreen}/>
          <Stack.Screen name="BookingScreen" component={BookingScreen}/>
          <Stack.Screen name="ListedAutos" component={ListedAutos}/>
          <Stack.Screen name='AddButton' component={AddButton}/>
          <Stack.Screen name='ListCarDetails' component={ListCarDetails}/>
          <Stack.Screen name="UserAutoDetails" component={UserAutoDetails}/>
         <Stack.Screen name='CarReview' component={CarReview}/>
         <Stack.Screen name='CarBooking' component={CarBooking} />
         <Stack.Screen name="Notifiaction" component={Notification}/>
         <Stack.Screen name="CarsSection" component={CarsSection}/>
         <Stack.Screen name="AutosSection" component={AutosSection}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
