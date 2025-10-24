import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';
import { useLayoutEffect } from 'react';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

type Props = {
  navigation: HomeScreenNavigationProp;
};

const HomeScreen = ({ navigation }: Props) => {
   useLayoutEffect(() => {
          navigation.setOptions({ headerShown: false });
        }, [navigation]);
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#2563EB', 'rgba(37, 99, 235, 0.2)', 'rgba(37, 99, 235, 0)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.bgColor}
      >
        <Image style={styles.image} source={require('../assets/logo.png')} />
      </LinearGradient>

      <Text style={styles.heading}>Welcome</Text>
      <Text style={styles.para}>Your All-in-One Car Rental App</Text>

      <TouchableOpacity
        style={styles.buttonContainer}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('NextScreen')}
      >
        <LinearGradient
          colors={['#0f2027', '#2c5364', '#00c6ff']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradient}
        >
          <Text style={styles.text}>Let’s Go</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: {
    height: 250,
    width: 250,
    alignSelf: 'center',
    marginBottom: 120,
    marginTop: 80,
  },
  heading: {
    fontSize: 35,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginTop: 55,
  },
  para: { alignSelf: 'center' },
  bgColor: {
    borderBottomLeftRadius: 130,
    borderBottomRightRadius: 150,
  },
  buttonContainer: {
    width: '90%',
    alignSelf: 'center',
    marginVertical: 20,
    borderRadius: 25,
    overflow: 'hidden',
  },
  gradient: {
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  text: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
