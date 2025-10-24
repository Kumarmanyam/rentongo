/* eslint-disable react-native/no-inline-styles */
import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Image,
  Text,
  TouchableOpacity,
} from 'react-native';
import Swiper from 'react-native-swiper';
import { Animated } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import LinearGradient from 'react-native-linear-gradient';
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
  require('../assets/auto.png'),
  require('../assets/auto.png'),
  require('../assets/auto.png'),
];



const AutoBooking = ({navigation}: Props) => {

 useLayoutEffect(() => {
        navigation.setOptions({ headerShown: false });
      }, [navigation]);

  const [showConfirmPrompt, setShowConfirmPrompt] = useState(false);
  const [showConfirmed, setShowConfirmed] = useState(false);
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const toValue = showConfirmPrompt || showConfirmed ? 1 : 0;
    Animated.timing(anim, {
      toValue,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [showConfirmPrompt, showConfirmed, anim]);

  const onPressCall = () => {
    setShowConfirmPrompt(true);
  };

  const onConfirmYes = () => {
    setShowConfirmPrompt(false);
    setShowConfirmed(true);
  };

  const onConfirmNo = () => {
    setShowConfirmPrompt(false);
  };

  const onOk = () => {
    setShowConfirmed(false);
  };

  return (
    <View style={styles.container}>
      {/* animated background to simulate focus when modal is open */}
      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFillObject,
          {
            transform: [
              {
                scale: anim.interpolate({ inputRange: [0, 1], outputRange: [1, 0.985] }),
              },
            ],
          },
        ]}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 160 }}
      >
        {/* Banner carousel (preserved) */}
        <View style={styles.bannerWrapper}>
          <Swiper
            autoplay
            showsPagination
            height={220}
            activeDotColor="#103583"
            dotColor="#ccc"
            paginationStyle={styles.paginationStyle}
          >
            {AUTO_IMAGES.map((img, idx) => (
              <Image key={idx} source={img} style={styles.banner} />
            ))}
          </Swiper>
        </View>

        {/* Title + small badge rating */}
        <View style={styles.autoInfoRow}>
          <View>
            <Text style={styles.autoTitle}>Auto</Text>
            <Text style={styles.priceText}>₹250/hr</Text>
          </View>

          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={12} color="#f7b500" />
            <Text style={styles.badgeText}>4.2</Text>
          </View>
        </View>

        {/* Members icon / sitting logo (kept) */}
        <View style={{ paddingHorizontal: 16, marginTop: 12 }}>
          <View style={styles.membersBox}>
            <Image
              source={require('../assets/sittinglogo.png')}
              style={{ width: 36, height: 36, resizeMode: 'contain' }}
            />
            <Text style={{ marginTop: 6, color: '#666', fontSize: 12 }}>3 Members</Text>
          </View>

          {/* Owner card */}
          <View style={styles.ownerCard}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=12' }}
                style={styles.ownerAvatar}
              />
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={styles.ownerName}>Kumar</Text>
                <Text style={styles.ownerRole}>Owner</Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons name="chatbubble-ellipses-outline" size={20} color="#103583" />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.iconBtn, styles.callBtn]} onPress={onPressCall}>
                <Ionicons name="call" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.AutoDes}>Description</Text>
          <Text style={styles.autoPara}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
            been the industry's standard dummy text ever since the 1500s.
          </Text>

          <View style={styles.alertBox}>
            <Text style={{ color: '#a05b00' }}>
              To confirm booking, please call or chat with the Auto Rider.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom action bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.chatBtn}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="chatbubble-outline" size={18} color="#103583" />
            <Text style={[styles.bottomBtnText, { color: '#103583', marginLeft: 8 }]}>Chat</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.callBtnLarge} onPress={onPressCall}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="call" size={18} color="#fff" />
            <Text style={[styles.bottomBtnText, { color: '#fff', marginLeft: 8 }]}>Call</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Confirmation prompt overlay */}
      {showConfirmPrompt && (
        <View style={styles.overlay}>
          {/* frosted gradient overlay to mimic blur */}
          <LinearGradient
            colors={["rgba(255,255,255,0.85)", "rgba(240,240,255,0.75)"]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>Do you want to confirm booking with the owner?</Text>
            <Text style={[styles.modalSubText, { marginTop: 8 }]}>If you confirm, the owner will receive your booking request.</Text>
            <View style={styles.modalActions}>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: '#eee' }]} onPress={onConfirmNo}>
                <Text style={styles.modalBtnText}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={onConfirmYes} style={{ flex: 1, marginLeft: 6 }}>
                <LinearGradient colors={["#4c6ef5", "#103583"]} style={styles.gradientOk}>
                  <Text style={[styles.modalBtnText, { color: '#fff' }]}>Yes</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* Confirmed overlay */}
      {showConfirmed && (
        <View style={styles.overlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>Your booking is confirmed with the owner.</Text>
            <Text style={[styles.modalSubText, { marginTop: 8 }]}>The owner will contact you shortly to coordinate pickup.</Text>
            <View style={[styles.modalActions, { marginTop: 12 }]}>
              <TouchableOpacity onPress={onOk} style={{ width: '100%' }}
              onPressIn={()=> navigation.navigate('Autos')}
              >
                <LinearGradient colors={["#4c6ef5", "#103583"]} style={styles.gradientOk}>
                  <Text style={[styles.modalBtnText, { color: '#fff' }]}>OK</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default AutoBooking;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  bannerWrapper: { height: 220 },
  banner: { width: '100%', height: 220, borderRadius: 8 },
  paginationStyle: { bottom: 6 },
  autoInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    marginTop: 16,
  },
  autoTitle: { fontSize: 20, fontWeight: '700', color: '#111' },
  priceText: { fontSize: 16, fontWeight: '700', marginTop: 6 },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e6e6e6',
  },
  badgeText: { marginLeft: 6, color: '#333', fontWeight: '700' },
  membersBox: {
    width: 80,
    height: 80,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ownerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#eee',
    justifyContent: 'space-between',
    width: 240,
    height: 50

  },
  ownerAvatar: { width: 48, height: 48, borderRadius: 24 },
  ownerName: { fontWeight: '700' },
  ownerRole: { color: '#666', fontSize: 12 },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e6e6e6',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  callBtn: {
    backgroundColor: '#103583',
    borderColor: '#103583',
  },
  AutoDes: { fontSize: 18, fontWeight: '700', marginTop: 18 },
  autoPara: { fontSize: 14, color: '#555', marginTop: 8, lineHeight: 20 },
  alertBox: {
    backgroundColor: '#fff8e6',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#ffdca6',
  },
  reviewCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  userRow: { flexDirection: 'row', alignItems: 'flex-start' },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  userName: { fontWeight: '700', fontSize: 14 },
  userLocation: { color: '#666', fontSize: 12, marginTop: 4 },
  userReview: { marginTop: 8, color: '#333' },
  seeMoreBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  seeMoreText: { fontSize: 14, marginRight: 8 },
  bottomBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  chatBtn: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e6eef9',
  },
  callBtnLarge: {
    flex: 1,
    backgroundColor: '#103583',
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  bottomBtnText: { fontWeight: '700' },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContainer: {
    width: '86%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  modalText: { fontSize: 16, fontWeight: '700', textAlign: 'center' },
  modalSubText: { fontSize: 14, color: '#666', textAlign: 'center' },
  modalActions: { flexDirection: 'row', marginTop: 12, width: '100%', justifyContent: 'space-between' },
  modalBtn: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center', marginHorizontal: 6 },
  modalBtnText: { fontWeight: '700', color: '#333' },
  gradientOk: { paddingVertical: 12, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
});