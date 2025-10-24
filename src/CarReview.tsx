/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Image,
  Text,
  TouchableOpacity,
} from 'react-native';
import Swiper from 'react-native-swiper';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';
import { useLayoutEffect } from 'react';

type NextScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'LoginPage'
>;

type Props = {
  navigation: NextScreenNavigationProp;
};

const AUTO_IMAGES = [
  require('../assets/cars.png'),
  require('../assets/cars.png'),
  require('../assets/cars.png'),
];

const sampleReviews = [
  {
    id: 1,
    name: 'Manoj Kumar',
    location: 'Kakinada',
    review: 'Great experience renting this auto. The driver was punctual and the vehicle was in excellent condition.',
    rating: 4.5,
    avatar: 'https://cdn-icons-png.flaticon.com/512/147/147144.png',
  },
  {
    id: 2,
    name: 'Venkatesh',
    location: 'Vijayawada',
    review: 'Vehicle was clean and well maintained. Comfortable ride.',
    rating: 4.0,
    avatar: 'https://cdn-icons-png.flaticon.com/512/147/147144.png',
  },
  {
    id: 3,
    name: 'Ravi Teja',
    location: 'Vizag',
    review: 'Excellent service and friendly driver. Recommended!',
    rating: 5,
    avatar: 'https://cdn-icons-png.flaticon.com/512/147/147142.png',
  },
];

const renderStars = (count: number) => {


  
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    const name = i <= Math.floor(count) ? 'star' : i === Math.ceil(count) && count % 1 !== 0 ? 'star-half' : 'star-outline';
    stars.push(
      
      <Ionicons key={i} name={name} size={14} color="#f7b500" style={{ marginRight: 4 }} />
    );
  }

  return <View style={{ flexDirection: 'row' }}>{stars}</View>;
};

const AutoReview = ({navigation}: Props) => {

 useLayoutEffect(() => {
        navigation.setOptions({ headerShown: false });
      }, [navigation]);

  const [showAll, setShowAll] = useState(false);
  const reviews = sampleReviews;
  const displayedReviews = showAll ? reviews : reviews.slice(0, 2);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Banner carousel */}
        <View style={styles.bannerWrapper}>
          <Swiper
            autoplay
            showsPagination
            height={180}
            activeDotColor="#103583"
            dotColor="#ccc"
            paginationStyle={styles.paginationStyle}
          >
            {AUTO_IMAGES.map((img, idx) => (
              <Image key={idx} source={img} style={styles.banner} />
            ))}
          </Swiper>
        </View>

        {/* Title + Rating */}
        <View style={styles.autoInfoRow}>
          <View>
            <Text style={styles.autoTitle}>Car</Text>
          </View>
         <Text style={styles.autoPrice}>★ 4.2</Text>
        </View>
        
        <Text style={styles.auto}>₹250/hr</Text>
        <Image source={require('../assets/carsittinglogo.png')} style={styles.siitinglogo} />

             {/* Description */}
        <Text style={styles.AutoDes}>Description</Text>
         <Text style={styles.autoPara}>
         Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been
         the industry's standard dummy text ever since the 1500s.
         </Text>
         
          <View style={styles.ratingContainer}>
            <View style={styles.ratingLeft}>
              <Text style={styles.mainRating}>4.2</Text>
              <View style={{ marginLeft: 8 }}>{renderStars(4.2)}</View>
              <Text style={styles.reviewCount}>200 reviews</Text>
            </View>
            <View style={styles.ratingBreakdown}>
              <View style={styles.ratingRow}>
                <Text style={styles.ratingText}>5</Text>
                <Ionicons name="star" size={14} color="#f7b500" />
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '90%' }]} />
                </View>
                <Text style={styles.percentageText}>50%</Text>
              </View>
              <View style={styles.ratingRow}>
                <Text style={styles.ratingText}>4</Text>
                <Ionicons name="star" size={14} color="#f7b500" />
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '70%' }]} />
                </View>
                <Text style={styles.percentageText}>50%</Text>
              </View>
              <View style={styles.ratingRow}>
                <Text style={styles.ratingText}>3</Text>
                <Ionicons name="star" size={14} color="#f7b500" />
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '40%' }]} />
                </View>
                <Text style={styles.percentageText}>50%</Text>
              </View>
              <View style={styles.ratingRow}>
                <Text style={styles.ratingText}>2</Text>
                <Ionicons name="star" size={14} color="#f7b500" />
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '20%' }]} />
                </View>
                <Text style={styles.percentageText}>50%</Text>
              </View>
              <View style={styles.ratingRow}>
                <Text style={styles.ratingText}>1</Text>
                <Ionicons name="star" size={14} color="#f7b500" />
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '10%' }]} />
                </View>
                <Text style={styles.percentageText}>50%</Text>
              </View>
            </View>
          </View>


      

        {/* Reviews header */}
        <Text style={styles.AutoDes}>Customers Reviews</Text>

        {/* Reviews list */}
        {displayedReviews.map((item) => (
          <View key={item.id} style={styles.reviewCard}>
            <View style={styles.userRow}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={styles.userName}>{item.name}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>{renderStars(item.rating)}</View>
                </View>
                <Text style={styles.userLocation}>{item.location}</Text>
                <Text style={styles.userReview}>{item.review}</Text>
              </View>
            </View>
          </View>
        ))}

        {/* See More Button */}
        {reviews.length > 2 && !showAll && (
          <TouchableOpacity style={styles.seeMoreBtn} onPress={() => setShowAll(true)}>
            <Text style={styles.seeMoreText}>See More</Text>
            <Ionicons name="chevron-down" size={18} color="#000" />
          </TouchableOpacity>
        )}
       </ScrollView>

      {/* Book Now Button */}
      <View>
      <TouchableOpacity style={styles.bookNowBtn1}
      onPress={() => navigation.navigate("CarBooking")}
      >
        <Text style={styles.bookNowText1}>Book Now</Text>
      </TouchableOpacity>
      </View>
     
    </View>
    
  );
};

export default AutoReview;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  bannerWrapper: { height: 180 },
  banner: { width: '100%', height: 180, borderRadius: 8 },
  paginationStyle: { bottom: 6 },
  autoInfoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 16, marginTop: 16 },
  autoTitle: { fontSize: 22, fontWeight: '700', color: '#111' },
  mainRating: { fontSize: 36, fontWeight: '700', color: '#111', marginLeft: 16 },
  reviewCount: { color: '#666', marginTop: 6, marginLeft: 8 },
  autoPrice: {fontSize: 18, fontWeight: '600', color: '#ebe83eff',borderStyle: 'solid', borderColor: '#e4cb3eff', borderWidth: 1, padding: 6, borderRadius: 4, width: 80, textAlign: 'center', backgroundColor: '#ffffffff',},
  AutoDes: { fontSize: 20, fontWeight: '700', marginTop: 18, marginHorizontal: 16 },
  autoPara: { fontSize: 14, color: '#555', marginTop: 8, marginHorizontal: 16, lineHeight: 20 },
  reviewCard: { backgroundColor: '#fff', borderRadius: 8, padding: 12, marginHorizontal: 12, marginTop: 12, borderWidth: 1, borderColor: '#eee' },
  userRow: { flexDirection: 'row', alignItems: 'flex-start' },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  userName: { fontWeight: '700', fontSize: 14 },
  userLocation: { color: '#666', fontSize: 12,  },
  userReview: { marginTop: 8, color: '#333' },
  seeMoreBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  seeMoreText: { fontSize: 14, marginRight: 8, marginBottom: 20 },
  bookNowBtn1: { position: 'absolute', bottom: 15, left: 50, right: 50, padding: 14, borderRadius: 10, alignItems: 'center',
    backgroundColor: '#103583',
    shadowColor: '#000',  
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  bookNowText1: { color: '#fff', fontWeight: '700', }, 
  siitinglogo: {
    height: 70,
    width: 380,
    marginLeft: 16,
  },
  auto: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginTop: 8,
    marginLeft: 16,
    paddingBottom: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 16,
    justifyContent: 'space-between',
  },
  ratingLeft: {
    flex: 1,
  },
  ratingBreakdown: {
    flex: 2,
    marginLeft: 16,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    width: 15,
    marginRight: 4,
    fontSize: 12,
    color: '#666',
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: '#eee',
    borderRadius: 2,
    marginHorizontal: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#f7b500',
    borderRadius: 2,
  },
  percentageText: {
    fontSize: 12,
    color: '#666',
    width: 35,
  },
});