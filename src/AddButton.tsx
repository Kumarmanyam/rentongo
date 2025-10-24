/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';
import { useLayoutEffect } from 'react';

type NextScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'AddButton'
>;

type Props = {
  navigation: NextScreenNavigationProp;
};
const AddButton = ({navigation}: Props) => {

 useLayoutEffect(() => {
        navigation.setOptions({ headerShown: false });
      }, [navigation]);

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="location-outline" size={18} color="#103583" />
          <Text style={styles.locationText}>Hyderabad, Telangana..</Text>
        </View>
        <TouchableOpacity style={styles.bellBtn}>
          <Ionicons name="notifications-outline" size={20} color="#103583" />
        </TouchableOpacity>
      </View>

      {/* Search row */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={16} color="#999" />
          <TextInput placeholder="Search" style={{ marginLeft: 8, flex: 1 }} />
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      <Text style={styles.selectText}>Select Vehicle</Text>

      {/* Cards */}
      <TouchableOpacity style={styles.card}
      onPress={()=> navigation.navigate("ListCarDetails")}
      >
        <View style={styles.cardLeft}>
          <View style={styles.iconSquare}>
            <Image source={require('../assets/carlogo.png')} style={{ width: 28, height: 28 }} />
          </View>
        </View>
        <View style={styles.cardRight}>
          <Text style={styles.cardTitle}>Car</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#999" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}
      onPress={() => navigation.navigate("UserAutoDetails")}
      >
        <View style={styles.cardLeft}>
          <View style={styles.iconSquare}>
            <Image source={require('../assets/autologo.png')} style={{ width: 28, height: 28 }} />
          </View>
        </View>
        <View style={styles.cardRight}>
          <Text style={styles.cardTitle}>Auto</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#999" />
      </TouchableOpacity>

      {/* Bottom tab with center add button */}
      <View style={styles.bottomTab}>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="car-outline" size={22} color="#999" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="person-outline" size={22} color="#999" />
        </TouchableOpacity>

        <View style={styles.centerBtnWrap}>
          <TouchableOpacity style={styles.centerBtn}>
            <Ionicons name="add" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="boat-outline" size={22} color="#999" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="person-outline" size={22} color="#999" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AddButton;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff', paddingTop: 28 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  locationText: { marginLeft: 8, fontWeight: '700', color: '#103583' },
  bellBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#e6eef9' },
  searchRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginTop: 18 },
  searchBox: { flex: 1, backgroundColor: '#fff', padding: 12, borderRadius: 8, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#eee' },
  filterBtn: { marginLeft: 12, width: 44, height: 44, borderRadius: 22, backgroundColor: '#103583', alignItems: 'center', justifyContent: 'center' },
  selectText: { paddingHorizontal: 16, marginTop: 18, fontWeight: '700' },
  card: { marginHorizontal: 16, marginTop: 12, backgroundColor: '#fff', borderRadius: 10, padding: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: '#eee' },
  cardLeft: { flexDirection: 'row', alignItems: 'center' },
  iconSquare: { width: 52, height: 52, borderRadius: 10, backgroundColor: '#1d59daff', alignItems: 'center', justifyContent: 'center' },
  cardRight: { flex: 1, paddingLeft: 12 },
  cardTitle: { fontWeight: '700' },
  bottomTab: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 76, backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#eee', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  centerBtnWrap: { position: 'absolute', left: '50%', transform: [{ translateX: -36 }], bottom: 20 },
  centerBtn: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#103583', alignItems: 'center', justifyContent: 'center', elevation: 6 },
});
