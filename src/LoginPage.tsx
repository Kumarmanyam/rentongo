import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image,} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';
import LinearGradient from 'react-native-linear-gradient';
import { useLayoutEffect } from 'react';

type NextScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'LoginPage'
>;

type Props = {
  navigation: NextScreenNavigationProp;
};



const ThirdScreen = ({navigation}: Props) => {

 useLayoutEffect(() => {
        navigation.setOptions({ headerShown: false });
      }, [navigation]);

  return (
    <View style={styles.container}>
      <TouchableOpacity>
        <LinearGradient
         colors={['#2563EB', 'rgba(37, 99, 235, 0.2)', 'rgba(37, 99, 235, 0)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.bgColor}
              >
                <Image style={styles.image} source={require('../assets/login.png')} />
            
        </LinearGradient>
      </TouchableOpacity>

      <Text style={styles.textHeader}>Login</Text>
      <Text style={styles.textPara}>Rent cars or list your own – quick, simple, and hassle-free.</Text>

      <TouchableOpacity
      onPress={() => navigation.navigate('Rentongo')}
       >
        <LinearGradient
                  colors={['#0f2027', '#2c5364', '#00c6ff']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.gradient}
                >

                    <Image style={styles.buttonImage}
                    source={require('../assets/google.png')}
                />
                <Text style={styles.text}>
                    Login with Google
                  </Text>
                </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

export default ThirdScreen;

const styles = StyleSheet.create({
  container: { flex: 1,},
   gradient: {
    height: 50,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    marginLeft: 30,
    width: 300,
    flexDirection: 'row',
    gap: 5
  },
   image: {
    height: 320,
    width: 310,
    alignSelf: 'center',
    marginBottom: 5,
    marginTop: 80,
  },
  bgColor: {
    borderTopRightRadius: 1050,
    borderBottomRightRadius: 1050,
    marginRight: 120
  },
  textHeader: {
    fontFamily: 'Roboto',
    fontSize: 35,
    fontWeight: "bold",
    alignSelf: "center",
    paddingTop: 50
  },
  textPara: {
    fontFamily: 'Roboto',
    alignSelf: 'center',
    fontSize: 18,
    paddingTop: 5,
    width: 250,
    fontWeight: 500
  },
  buttonText: {
    height: 50,
    width: 50
  },
  text: { 
    color: '#fff', 
    fontSize: 18, 
    fontWeight: 'bold', 
   
  },
  buttonImage: {
    height: 50,
    width: 50,
  },
});
