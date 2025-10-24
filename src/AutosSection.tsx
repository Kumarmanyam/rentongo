/* eslint-disable react-native/no-inline-styles */
import React, { useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';

type RentonGoNavigationProp = NativeStackNavigationProp<RootStackParamList>;
type Props = { navigation: RentonGoNavigationProp };

const AutosSection = ({ navigation }: Props) => {
  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const [activeTab, setActiveTab] = useState('auto');

  const autos = [
    { id: 1, name: 'Auto', members: '3 Members', price: '₹25/km', rating: '4.2' },
    { id: 2, name: 'Auto', members: '3 Members', price: '₹25/km', rating: '4.2' },
    { id: 3, name: 'Auto', members: '3 Members', price: '₹25/km', rating: '4.2' },
    { id: 4, name: 'Auto', members: '3 Members', price: '₹25/km', rating: '4.2' },
  ];

  const tabs = [
    { key: 'rental', icon: 'car-outline', label: 'Rental' },
    { key: 'list', icon: 'reorder-four-outline', label: 'Bookings' },
    { key: 'auto', icon: 'car-sport-outline', label: 'Auto' },
    { key: 'profile', icon: 'person-outline', label: 'Profile' },
  ];

  return (
    <View style={styles.container}>
      {/* ---------- Header ---------- */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerLeft}
          onPress={() => navigation.navigate('Location')}
        >
          <Ionicons name="location-sharp" size={20} color="#000" />
          <Text style={styles.locationText}>Hyderabad, Telangana</Text>
          <Ionicons name="chevron-down" size={16} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Notifiaction')}>
          <Ionicons name="notifications-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* ---------- Search Bar ---------- */}
      <View style={styles.searchBox}>
        <TextInput placeholder="Search" style={styles.searchInput} />
        <TouchableOpacity onPress={() => navigation.navigate('FilterScreen')}>
          <LinearGradient
            colors={['#052b7e', '#0f41ad']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.filterButton}
          >
            <Ionicons name="options-outline" size={20} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* ---------- Auto List ---------- */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Nearby Auto’s</Text>

        {autos.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.autoCard}
            onPress={() => navigation.navigate('Autos')}
          >
            <Image
              source={require('../assets/auto.png')}
              style={styles.autoImage}
            />

            <View style={styles.autoInfo}>
              <View>
                <Text style={styles.autoName}>{item.name}</Text>

                <View style={styles.memberRow}>
                  <Ionicons name="people-outline" size={14} color="#666" />
                  <Text style={styles.memberText}>{item.members}</Text>
                </View>

                <Text style={styles.priceText}>{item.price}</Text>
              </View>

              <View style={styles.rightBlock}>
                <View style={styles.ratingContainer}>
                  <Ionicons name="star" size={14} color="#FFD700" />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color="#fff"
                  style={styles.arrowIcon}
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ---------- Bottom Navigation ---------- */}
      <View style={styles.bottomWrapper}>
        <Svg width="150%" height="98" viewBox="0 0 375 90" style={styles.curveSvg}>
          {/* visible border outline for the curve */}
          <Path
            d="M0 0 H140 C160 0 180 40 205 40 C230 40 250 0 275 0 H375 V80 H0 Z"
            fill="#fff6f6ff"
            stroke="#b9b7b7ff"  // light border color
            strokeWidth="1"
          />
        </Svg>

        {/* + Button */}
        <TouchableOpacity
          style={styles.centerButton}
          onPress={() => navigation.navigate('AddButton')}
        >
          <LinearGradient
            colors={['#0f41ad', '#60c4ff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradientCircle}
          >
            <Ionicons name="add" size={36} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={styles.tabItem}
                onPress={() => {
                  setActiveTab(tab.key);
                  if (tab.key === 'profile') navigation.navigate('ProfileInfo');
                  if (tab.key === 'auto') navigation.navigate('Autos');
                  if (tab.key === 'rental') navigation.navigate('RentalScreen');
                  if (tab.key === 'list') navigation.navigate('BookingScreen');
                }}
              >
                <Ionicons
                  name={tab.icon as any}
                  size={26}
                  color={isActive ? '#0f41ad' : '#999'}
                />
                <Text style={[styles.tabLabel, isActive && styles.activeLabel]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

export default AutosSection;

/* ------------------- STYLES ------------------- */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', marginTop: 65 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  locationText: { marginHorizontal: 5, fontSize: 16, fontWeight: '500' },

  // Search
  searchBox: {
    flexDirection: 'row',
    backgroundColor: '#f2f2f2',
    marginHorizontal: 15,
    borderRadius: 25,
    paddingHorizontal: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  searchInput: { flex: 1, paddingVertical: 8, fontSize: 14 },
  filterButton: { padding: 8, borderRadius: 20 },

  // Section
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: 15,
    marginBottom: 10,
    color: '#000',
  },

  // Auto Card
  autoCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
    padding: 10,
    alignItems: 'center',
    elevation: 2,
    margin: 18
  },
  autoImage: {
    width: 105,
    height: 105,
    borderRadius: 10,
    marginRight: 12,
  },
  autoInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  autoName: { fontSize: 16, fontWeight: '700', color: '#000' },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3,
  },
  memberText: { fontSize: 13, color: '#666', marginLeft: 4 },
  priceText: { fontSize: 15, fontWeight: '600', color: '#000' },
  rightBlock: { alignItems: 'flex-end', justifyContent: 'space-between', height: 60 },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fffae6',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#000',
    marginLeft: 4,
  },
  arrowIcon: {
    backgroundColor: '#0f41ad',
    borderRadius: 16,
    padding: 4,
    marginTop: 6,
  },

  // Bottom Navigation
  bottomWrapper: { position: 'absolute', bottom: 0, width: "100%", alignItems: 'center', backgroundColor: 'transparent'  },
  curveSvg: { position: 'absolute', bottom: -2 },
  centerButton: {
    position: 'absolute',
    bottom: 36,
    alignSelf: 'center',
    zIndex: 10,
  },
  gradientCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    marginLeft: 38,
    marginBottom: 25
  },
  tabContainer: {
    flexDirection: 'row',
   justifyContent: 'space-evenly',
   marginLeft: 15,
    height: 70,
    width: '100%',

  },
  tabItem: { alignItems: 'center', justifyContent: 'center' },
  tabLabel: { fontSize: 12, color: '#999', marginTop: 3 },
  activeLabel: { color: '#0f41ad', fontWeight: '600' },
});
