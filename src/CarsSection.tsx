/* eslint-disable react-native/no-inline-styles */
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React, {useState} from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';
import { useLayoutEffect } from 'react';
import Svg, { Path } from 'react-native-svg';

type RentonGoNavigationProp = NativeStackNavigationProp<RootStackParamList>;

type Props = {
  navigation: RentonGoNavigationProp;
};


 const tabs = [
    { key: 'rental', icon: 'car-outline', label: 'Rental' },
    { key: 'list', icon: 'reorder-four-outline', label: 'Bookings' },
    { key: 'auto', icon: 'car-sport-outline', label: 'Auto' },
    { key: 'profile', icon: 'person-outline', label: 'Profile' },
  ];


const  CarsSection = ({navigation}: Props) => {

 useLayoutEffect(() => {
          navigation.setOptions({ headerShown: false });
        }, [navigation]);

    const [] = useState(false);
      const [activeTab, setActiveTab] = useState('rental');

  return (
    <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.navigate("Rentongo")}>
            <LinearGradient
                    colors={['#141248', '#141248', '#141248']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.bgColor}
                  >
                    
      <Text style={styles.textHeader}>Nearby Cars</Text>
      </LinearGradient>
      </TouchableOpacity>


       {/* Nearby Cars */}
             
    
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

               {/* Curved Bottom Bar */}
                    <View style={styles.bottomWrapper}>
                      <Svg width="100%" height="70"  viewBox="0 0 375 80" style={styles.curveSvg}>
                        <Path
                          d="M0 0 H140 C160 0 180 40 205 40 C230 40 250 0 275 0 H375 V80 H0 Z"
                          fill="#fff"
                          stroke="#eee"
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
  )
}

export default CarsSection

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    bgColor: {
    
    height: 150,
    width: "auto"
  },
  textHeader: {
    color: '#ffff',
    fontFamily: "Roboto",
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 80,
    marginLeft: 15
  },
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

})