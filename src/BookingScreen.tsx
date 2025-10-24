/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Ionicons} from '@react-native-vector-icons/ionicons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import { useLayoutEffect } from 'react';


type NextScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'LoginPage'
>;

type Props = {
  navigation: NextScreenNavigationProp;
};

const ListedCarsScreen = ({ navigation }: Props) => {

   useLayoutEffect(() => {
          navigation.setOptions({ headerShown: false });
        }, [navigation]);

  const [activeTab, setActiveTab] = useState('cars');
  const [menuVisible, setMenuVisible] = useState<number | null>(null);
  const [activeBottom, setActiveBottom] = useState('listed');

  const data = [
    {
      id: 1,
      name: 'Hyundai Verna',
      type: 'Automatic',
      seats: '5 Seaters',
      fuel: 'Petrol',
      price: '₹250/hr',
      status: 'Not Available',
      
    },
    {
      id: 2,
      name: 'Hyundai Verna',
      type: 'Automatic',
      seats: '5 Seaters',
      fuel: 'Petrol',
      price: '₹250/hr',
      status: 'Available',
      
    },
  ];

  const handleEdit = (item: { id?: number; name: any; type?: string; seats?: string; fuel?: string; price?: string; status?: string; image?: string; }) => {
    setMenuVisible(null);
    Alert.alert(`Edit clicked for ${item.name}`);
  };

  const handleDelete = (item: { id?: number; name: any; type?: string; seats?: string; fuel?: string; price?: string; status?: string; image?: string; }) => {
    setMenuVisible(null);
    Alert.alert(`Delete clicked for ${item.name}`);
  };

  const handleBottomNav = (screen: React.SetStateAction<string>) => {
    setActiveBottom(screen);
    if (screen === 'add') {
      Alert.alert('Add New Vehicle Clicked');
    } else if (screen === 'listed') {
      navigation.navigate('BookingScreen');
    } else if (screen === 'autos') {
      navigation.navigate('ListedAutos');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient colors={['#052b7e', '#1148d0']} style={styles.header}>
        <Text style={styles.headerText}>Listed Cars & Auto’s</Text>
      </LinearGradient>

      {/* Search */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color="#555" />
          <TextInput
            placeholder="Search"
            placeholderTextColor="#888"
            style={styles.searchInput}
          />
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="filter-outline" size={22} color="#052b7e" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'cars' && styles.tabActive]}
          onPress={() => setActiveTab('cars')}>
          <Text
            style={[styles.tabText, activeTab === 'cars' && styles.tabTextActive]}>
            Listed Car’s
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'autos' && styles.tabActive]}
          onPress={() => navigation.navigate('ListedAutos')}>
          <Text
            style={[styles.tabText, activeTab === 'autos' && styles.tabTextActive]}>
            Listed Auto’s
          </Text>
        </TouchableOpacity>
      </View>

      {/* Cards */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {data.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={{ flexDirection: 'row' }}>
              <Image source={require('../assets/car.png')} style={styles.carImg} />

              <View style={{ flex: 1 }}>
                <Text style={styles.carName}>{item.name}</Text>
                <Text style={styles.text}>{item.type}</Text>
                <Text style={styles.text}>{item.seats}</Text>
                <Text style={styles.text}>{item.fuel}</Text>

                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="location-outline" size={14} color="#555" />
                  <Text style={styles.location}>
                    Kakinada, Gandhi nagar near varnika function hall.
                  </Text>
                </View>
              </View>

              {/* Price + Menu */}
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.price}>{item.price}</Text>
                <TouchableOpacity
                  onPress={() =>
                    setMenuVisible(menuVisible === item.id ? null : item.id)
                  }>
                  <Ionicons
                    name="ellipsis-vertical"
                    size={20}
                    color="#333"
                    style={{ marginTop: 10 }}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Availability */}
            <View
              style={[
                styles.statusBtn,
                {
                  backgroundColor:
                    item.status === 'Available' ? '#d6f8e6' : '#ffe4e4',
                },
              ]}>
                <TouchableOpacity
                onPress={()=> navigation.navigate('StartDate')}
                >
              <Text
                style={{
                  color: item.status === 'Available' ? '#0a8b4e' : '#d93025',
                  fontWeight: '500',
                }}>
                {item.status}
              </Text>
              <Ionicons
                name="chevron-down"
                size={16}
                color={item.status === 'Available' ? '#0a8b4e' : '#d93025'}
              />
              </TouchableOpacity>
            </View>

            {/* Menu */}
            {menuVisible === item.id && (
              <View style={styles.menuBox}>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => handleEdit(item)}>
                  <Ionicons name="pencil-outline" size={18} color="#333" />
                  <Text style={styles.menuText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => handleDelete(item)}>
                  <Ionicons name="trash-outline" size={18} color="#d93025" />
                  <Text style={[styles.menuText, { color: '#d93025' }]}>
                    Delete
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      {/* 🔹 Bottom Navigation Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.bottomItem}
          onPress={() => handleBottomNav('listed')}>
          <Ionicons
            name="car-outline"
            size={22}
            color={activeBottom === 'listed' ? '#052b7e' : '#999'}
          />
          <Text
            style={[
              styles.bottomText,
              activeBottom === 'listed' && styles.bottomActiveText,
            ]}>
            Listed
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.centerAddBtn}
          onPress={() => handleBottomNav('add')}>
          <LinearGradient
            colors={['#052b7e', '#1148d0']}
            style={styles.addBtnGradient}>
            <Ionicons name="add" size={26} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bottomItem}
          onPress={() => handleBottomNav('autos')}>
          <MaterialIcons
            name="two-wheeler"
            size={24}
            color={activeBottom === 'autos' ? '#052b7e' : '#999'}
          />
          <Text
            style={[
              styles.bottomText,
              activeBottom === 'autos' && styles.bottomActiveText,
            ]}>
            Auto’s
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ListedCarsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  headerText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  searchRow: { flexDirection: 'row', margin: 16, alignItems: 'center' },
  searchBox: {
    flexDirection: 'row',
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  searchInput: { flex: 1, paddingVertical: 8, color: '#000' },
  filterBtn: {
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    padding: 8,
    marginLeft: 8,
  },
  tabRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: 10 },
  tabBtn: {
    flex: 1,
    marginHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
    paddingVertical: 8,
  },
  tabActive: { backgroundColor: '#052b7e' },
  tabText: { color: '#555', fontWeight: '500' },
  tabTextActive: { color: '#fff' },
  card: {
    marginHorizontal: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    elevation: 3,
    position: 'relative',
  },
  carImg: { width: 90, height: 80, borderRadius: 8, marginRight: 10 },
  carName: { fontSize: 16, fontWeight: '600', color: '#000' },
  text: { fontSize: 13, color: '#555' },
  location: { fontSize: 12, color: '#666', marginLeft: 3 },
  price: { fontWeight: '700', color: '#000', fontSize: 16 },
  statusBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 8,
  },
  menuBox: {
    position: 'absolute',
    right: 15,
    top: 60,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 6,
    paddingVertical: 4,
    width: 120,
    zIndex: 100,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    paddingHorizontal: 12,
  },
  menuText: { marginLeft: 8, color: '#333', fontSize: 14 },

  // Bottom bar
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff',
  },
  bottomItem: { alignItems: 'center' },
  bottomText: { fontSize: 12, color: '#999', marginTop: 3 },
  bottomActiveText: { color: '#052b7e' },
  centerAddBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    top: -15,
  },
  addBtnGradient: {
    width: 55,
    height: 55,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
});
