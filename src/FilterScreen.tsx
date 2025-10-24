import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import Slider from '@react-native-community/slider';
import { Picker } from '@react-native-picker/picker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';
import { useLayoutEffect } from 'react';

type NextScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Location'
>;

type Props = {
  navigation: NextScreenNavigationProp;
};

const FilterScreen = ({ navigation }: Props) => {
   useLayoutEffect(() => {
          navigation.setOptions({ headerShown: false });
        }, [navigation]);
  const [isChecked, setIsChecked] = useState(false);
  const [price, setPrice] = useState(100);
  const [distance, setDistance] = useState(2);
  const [selectedCar, setSelectedCar] = useState('Ford');
  const [selectedFuel, setSelectedFuel] = useState('Diesel');
  const [selectedTransmission, setSelectedTransmission] = useState('Manual');

  return (
    <ScrollView style={styles.container}>
      {/* Filter Header */}
      <LinearGradient
        colors={['#052b7e', '#0f41ad', '#103583']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.bgColor}
      >
        <Text style={styles.text}>Filter</Text>
      </LinearGradient>

      {/* Vehicle Type */}
      <Text style={styles.head}>Vehicle Type</Text>
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => setIsChecked(!isChecked)}
      >
        <Ionicons
          name={isChecked ? 'checkbox' : 'square-outline'}
          size={24}
          color="#2563EB"
        />
        <Text style={styles.label}>Cars</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => setIsChecked(!isChecked)}
      >
        <Ionicons
          name={isChecked ? 'checkbox' : 'square-outline'}
          size={24}
          color="#2563EB"
        />
        <Text style={styles.label}>Auto's</Text>
      </TouchableOpacity>

      {/* Price Range */}
      <Text style={styles.heading}>Price Range</Text>
      <View style={styles.labelRow}>
        <Text style={styles.label}>₹20</Text>
        <Text style={styles.label}>₹500</Text>
      </View>

      <LinearGradient
        colors={['#007AFF', '#0047AB']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.sliderTrack}
      >
        <Slider
          style={styles.slider}
          minimumValue={20}
          maximumValue={500}
          step={1}
          value={price}
          minimumTrackTintColor="transparent"
          maximumTrackTintColor="transparent"
          thumbTintColor="#007AFF"
          onValueChange={setPrice}
        />
      </LinearGradient>

      {/* Distance */}
      <Text style={styles.heading}>Distance</Text>
      <View style={styles.labelRow}>
        <Text style={styles.label}>1 km</Text>
        <Text style={styles.label}>5 km</Text>
      </View>

      <LinearGradient
        colors={['#007AFF', '#0047AB']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.sliderTrack}
      >
        <Slider
          style={styles.slider}
          minimumValue={1}
          maximumValue={5}
          step={1}
          value={distance}
          minimumTrackTintColor="transparent"
          maximumTrackTintColor="transparent"
          thumbTintColor="#007AFF"
          onValueChange={setDistance}
        />
      </LinearGradient>

      {/* Car Filters */}
      <Text style={styles.heading}>Car Filters</Text>

      <Picker
        selectedValue={selectedCar}
        onValueChange={(itemValue) => setSelectedCar(itemValue)}
        style={styles.picker}
        dropdownIconColor="#000"
      >
        <Picker.Item label="Ford" value="Ford" />
        <Picker.Item label="Toyota" value="Toyota" />
        <Picker.Item label="BMW" value="BMW" />
        <Picker.Item label="Honda" value="Honda" />
      </Picker>

      <Picker
        selectedValue={selectedFuel}
        onValueChange={(itemValue) => setSelectedFuel(itemValue)}
        style={styles.picker}
        dropdownIconColor="#000"
      >
        <Picker.Item label="Diesel" value="Diesel" />
        <Picker.Item label="Petrol" value="Petrol" />
        <Picker.Item label="Electric" value="Electric" />
      </Picker>

      <Picker
        selectedValue={selectedTransmission}
        onValueChange={(itemValue) => setSelectedTransmission(itemValue)}
        style={styles.picker}
        dropdownIconColor="#000"
      >
        <Picker.Item label="Manual" value="Manual" />
        <Picker.Item label="Automatic" value="Automatic" />
      </Picker>

      {/* Apply Button */}
      <TouchableOpacity onPress={() => navigation.navigate('Rentongo')}>
        <LinearGradient
          colors={['#2563EB', '#2563EB', '#b1caff']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.buttonText}
        >
          <Text style={styles.text1}>Apply</Text>
        </LinearGradient>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default FilterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  bgColor: {
    padding: 30,
    borderRadius: 8,
    marginTop: 20,
  },
  text: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  head: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 30,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  label: {
    marginLeft: 8,
    fontSize: 16,
  },
  heading: {
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 20,
    marginBottom: 6,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sliderTrack: {
    height: 4,
    borderRadius: 2,
    justifyContent: 'center',
    marginVertical: 10,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  picker: {
    backgroundColor: '#f2f2f2',
    marginBottom: 10,
    borderRadius: 5,
  },
  buttonText: {
    padding: 15,
    marginTop: 30,
    borderRadius: 8,
    width: '100%',
    alignSelf: 'center',
  },
  text1: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
