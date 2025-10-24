import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';
import LinearGradient from 'react-native-linear-gradient';
import { useLayoutEffect } from 'react';

type NextScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'NextScreen'
>;

type Props = {
  navigation: NextScreenNavigationProp;
};

const NextScreen = ({ navigation }: Props) => {
  // 👇 Hide the top navigation header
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
          <Image
            style={styles.image}
            source={require('../assets/one.png')}
          />
        </LinearGradient>
      </TouchableOpacity>

      <Text style={styles.textHeader}>Find the Perfect Ride</Text>
      <Text style={styles.textPara}>Browse cars near you, Rent cars anytime</Text>

      <TouchableOpacity onPress={() => navigation.navigate('ThirdScreen')}>
        <LinearGradient
          colors={['#eaf2f5ff', '#f7fbfdff', '#f0f4f5ff']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradient}
        >
          <View style={styles.button}>
            <View style={styles.buttonText}>
              <Image source={require('../assets/arrowline.png')} />
              <Image source={require('../assets/arrow1.png')} />
            </View>
            <Image
              style={styles.buttonImage}
              source={require('../assets/arrow.png')}
            />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

export default NextScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    height: 80,
    width: 'auto',
    marginTop: 80,
  },
  image: {
    height: 320,
    width: 310,
    alignSelf: 'center',
    marginBottom: 5,
    marginTop: 80,
    flexDirection: 'row',
  },
  bgColor: {
    borderTopRightRadius: 1050,
    borderBottomRightRadius: 1050,
    marginRight: 120,
  },
  textHeader: {
    fontFamily: 'Roboto',
    fontSize: 35,
    fontWeight: 'bold',
    alignSelf: 'center',
    paddingTop: 50,
  },
  textPara: {
    fontFamily: 'Roboto',
    alignSelf: 'center',
    fontSize: 15,
  },
  buttonText: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 0,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  buttonImage: {
    height: 50,
    width: 50,
  },
});