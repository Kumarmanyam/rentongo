/* eslint-disable react-native/no-inline-styles */
import React, { useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Swiper from 'react-native-swiper';
import Svg, { Path } from 'react-native-svg';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';

type RentonGoNavigationProp = NativeStackNavigationProp<RootStackParamList>;

type Props = {
  navigation: RentonGoNavigationProp;
};

const BANNER_IMAGES = [
  require('../assets/banner.png'),
  require('../assets/banner.png'),
  require('../assets/banner.png'),
];

const Rentongo = ({ navigation }: Props) => {
  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const [] = useState(false);
  const [activeTab, setActiveTab] = useState('rental');

  const tabs = [
    { key: 'rental', icon: 'car-outline', label: 'Rental' },
    { key: 'list', icon: 'reorder-four-outline', label: 'Bookings' },
    { key: 'auto', icon: 'car-sport-outline', label: 'Auto' },
    { key: 'profile', icon: 'person-outline', label: 'Profile' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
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

      {/* Search Bar */}
      <View style={styles.searchBox}>
        <TextInput placeholder="Search" style={styles.searchInput} />
        <TouchableOpacity onPress={() => navigation.navigate('FilterScreen')}>
          <LinearGradient
            colors={['#052b7eff', '#0f41adff', '#103583ff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.bgColor}
          >
            <Ionicons name="options-outline" size={22} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        {/* Banner */}
        <View style={styles.bannerWrapper}>
          <Swiper
            autoplay
            showsPagination
            height={180}
            activeDotColor="#103583"
            dotColor="#ccc"
            paginationStyle={styles.paginationStyle}
          >
            {BANNER_IMAGES.map((img, idx) => (
              <Image key={idx} source={img} style={styles.banner} />
            ))}
          </Swiper>
        </View>

        {/* Date Pickers */}
        <View style={styles.dateRow}>
          <TouchableOpacity
            style={styles.dateBtn}
            onPress={() => navigation.navigate('StartDate')}
          >
            <Text style={styles.dateBtnText}>
              <Ionicons name="calendar-outline" size={18} color="#333" /> Start Date & Time {'\n'}
              <Text style={styles.para}>Select</Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dateBtn}
            onPress={() => navigation.navigate('EndDate')}
          >
            <Text style={styles.dateBtnText}>
              <Ionicons name="calendar-outline" size={18} color="#333" /> End Date & Time {'\n'}
              <Text style={styles.para}>Select</Text>
            </Text>
          </TouchableOpacity>
        </View>

        {/* Nearby Cars */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby Cars</Text>
          <TouchableOpacity
          onPress={() => navigation.navigate("CarsSection")}
          >
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {[1, 2, 3, 4].map((item, index) => (
          <TouchableOpacity key={index} onPress={() => navigation.navigate('CarReview')}>
            <View style={styles.newCard}>
              <Image
                source={require('../assets/car.png')}
                style={styles.newCarImage}
                resizeMode="cover"
              />
              <View style={styles.newCardInfo}>
                <View style={styles.cardHeaderRow}>
                  <Text style={styles.carTitle}>Hyundai Verna</Text>
                  <View style={styles.ratingBox}>
                    <Ionicons name="star" size={14} color="#FFD700" />
                    <Text style={styles.ratingText}>4.2</Text>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <Ionicons name="speedometer-outline" size={16} color="#444" />
                  <Text style={styles.infoText}>Automatic</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="people-outline" size={16} color="#444" />
                  <Text style={styles.infoText}>5 Seaters</Text>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="flame-outline" size={16} color="#444" />
                  <Text style={styles.infoText}>Petrol</Text>
                </View>

                <View style={[styles.infoRow, { marginTop: 4 }]}>
                  <Ionicons name="location-outline" size={16} color="#999" />
                  <Text style={styles.cardLocationText}>
                    Kakinada, Gandhi nagar{'\n'}near varnika function hall.
                  </Text>
                </View>
              </View>

              <View style={styles.priceContainer}>
                <Text style={styles.priceText}>
                  ₹250<Text style={styles.perHour}>/hr</Text>
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* Auto Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Looking for an Auto?</Text>
          <TouchableOpacity
          onPress={() => navigation.navigate("AutosSection")}
          >
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.autoRow}>
          {[1, 2].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.autoCardNew}
              onPress={() => navigation.navigate('AutoReview')}
            >
              <Image
                source={require('../assets/auto.png')} // replace with your actual image asset name
                style={styles.autoImageNew}
                resizeMode="cover"
              />

              <View style={styles.priceBadge}>
                <Text style={styles.priceValue}>₹25</Text>
                <Text style={styles.priceUnit}>/km</Text>
              </View>

              <Text style={styles.autoName}>Auto </Text> 

              <View style={styles.ratingBlock}>
  <View style={styles.ratingLine}>
    <Ionicons name="star" size={14} color="#FFD700" />
    <Text style={styles.ratingTextNew}> 4.2</Text>
  </View>

  <View style={styles.memberLine}>
    <Ionicons name="people-outline" size={14} color="#555" />
    <Text style={styles.memberText}> 2 Members</Text>
  </View>
</View>

              <LinearGradient
                colors={['#052b7eff', '#0f41adff', '#103583ff']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientArrow}
              >
                <Ionicons name="chevron-forward" size={18} color="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Curved Bottom Bar */}
      <View style={styles.bottomWrapper}>
        <Svg width="100%" height="70"  viewBox="0 0 375 80" style={styles.curveSvg}>
          <Path
            d="M0 0 H140 C160 0 180 40 205 40 C230 40 250 0 275 0 H375 V80 H0 Z"
            fill="#fff"
            stroke="#fcf2f2ff"
          />
        </Svg>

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

export default Rentongo;

/* ------------------- STYLES ------------------- */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollView: { flex: 1 },
  paginationStyle: { bottom: 10 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15 },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  locationText: { marginHorizontal: 5, fontSize: 16, fontWeight: '500' },
  searchBox: {
    flexDirection: 'row', backgroundColor: '#f0f0f0', marginHorizontal: 15, borderRadius: 8,
    paddingHorizontal: 10, alignItems: 'center', marginBottom: 10, height: 40,
  },
  searchInput: { flex: 1, paddingVertical: 8, fontSize: 14 },
  bgColor: { padding: 8, borderRadius: 20 },
  bannerWrapper: { height: 180, width: '100%' },
  banner: { height: 170, width: '100%', borderRadius: 10, resizeMode: 'cover'},
  dateRow: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10 },
  dateBtn: { backgroundColor: '#eee', padding: 12, borderRadius: 8, width: '45%', alignItems: 'center' },
  dateBtnText: { fontSize: 14, color: '#333' },
  para: { fontSize: 22, fontWeight: '500' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 15, marginTop: 20, marginBottom: 5 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#111' },
  viewAll: { fontSize: 14, color: '#007bff' },

  newCard: {
    flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, marginHorizontal: 15, marginVertical: 8, padding: 10,
    borderWidth: 1, borderColor: '#f2f2f2',
  },
  newCarImage: { width: 90, height: 90, borderRadius: 8, marginRight: 10 },
  newCardInfo: { flex: 1, justifyContent: 'flex-start' },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  carTitle: { fontSize: 16, fontWeight: '700', color: '#000' },
  ratingBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF8E1', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  ratingText: { color: '#333', fontSize: 13, marginLeft: 4, fontWeight: '600' },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  infoText: { fontSize: 13, color: '#444', marginLeft: 6 },
  cardLocationText: { fontSize: 12, color: '#777', marginLeft: 6, lineHeight: 16 },
  priceContainer: { position: 'absolute', right: 10, bottom: 10, alignItems: 'flex-end' },
  priceText: { fontSize: 18, fontWeight: 'bold', color: '#000' },
  perHour: { fontSize: 13, fontWeight: '400', color: '#555' },

  /* ---------- Auto Section ---------- */
  autoRow: { flexDirection: 'row', justifyContent: 'space-evenly', marginBottom: 80, marginTop: 10 },
  autoCardNew: {
    backgroundColor: '#fff',
    borderRadius: 14,
    width: 140,
    paddingBottom: 10,
    borderWidth: 1,
    borderColor: '#e6e6e6',
  },
  autoImageNew: { width: 120, height: 100, borderRadius: 10, marginTop: 6, marginLeft: 10,},
  priceBadge: {
    position: 'absolute', top: 10, left: 10, backgroundColor: '#fff', borderRadius: 6,
    paddingVertical: 1, paddingHorizontal: 5, flexDirection: 'row', marginTop: 76,marginLeft: 5
  },
  priceValue: { fontSize: 15, fontWeight: '700', color: '#000' },
  priceUnit: { fontSize: 12, color: '#333', marginLeft: 2 },
  autoName: { fontSize: 18, fontWeight: '700', color: '#000', marginLeft: 6, marginTop: 5 },
  ratingBlock: {
  marginTop: 5,
  alignItems: 'flex-start',
},

ratingLine: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 3,
},

memberLine: {
  flexDirection: 'row',
  alignItems: 'center',
},

ratingTextNew: {
  fontSize: 13,
  color: '#333',
  fontWeight: '500',
  marginLeft: 2,
},

memberText: {
  fontSize: 13,
  color: '#666',
  marginLeft: 2,
},

  
  gradientArrow: {
    position: 'absolute', bottom: 8, right: 8, borderRadius: 18, padding: 5,
  },

  /* ---------- Bottom Navigation ---------- */
  bottomWrapper: { position: 'absolute', bottom: 0, width: '100%', alignItems: 'center', },
  curveSvg: { position: 'absolute', bottom: -2, marginRight: 25,},
  centerButton: { position: 'absolute', bottom: 35, alignSelf: 'center', zIndex: 10, marginLeft: 9 },
  gradientCircle: {
    width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center', marginBottom: 6,
  },
  tabContainer: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', height: 70, width: '100%',},
  tabItem: { alignItems: 'center', justifyContent: 'center' },
  tabLabel: { fontSize: 12, color: '#999', marginTop: 3 },
  activeLabel: { color: '#0f41ad', fontWeight: '600' },
});
