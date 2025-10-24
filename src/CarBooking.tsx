/* eslint-disable react-native/no-inline-styles */
import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Image,
  Text,
  TouchableOpacity,
  Animated,
} from 'react-native';
import Swiper from 'react-native-swiper';
import { Ionicons } from '@react-native-vector-icons/ionicons';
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

const AUTO_IMAGES = [
  require('../assets/cars.png'),
  require('../assets/cars.png'),
  require('../assets/cars.png'),
];

const CarBooking = ({ navigation }: Props) => {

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

  const onPressCall = () => setShowConfirmPrompt(true);
  const onConfirmYes = () => {
    setShowConfirmPrompt(false);
    setShowConfirmed(true);
  };
  const onConfirmNo = () => setShowConfirmPrompt(false);
  const onOk = () => {
    setShowConfirmed(false);
    navigation.navigate("CarReview");
  };

  return (
    <View style={styles.container}>
      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFillObject,
          {
            transform: [
              {
                scale: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 0.985],
                }),
              },
            ],
          },
        ]}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 160 }}
      >
        {/* Banner carousel */}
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

        {/* Car info */}
        <View style={styles.autoInfoRow}>
          <View>
            <Text style={styles.autoTitle}>Hyundai Verna</Text>
            <Text style={styles.priceText}>₹250/hr</Text>
          </View>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={12} color="#f7b500" />
            <Text style={styles.badgeText}>4.2</Text>
          </View>
        </View>

        <View>
            <Image
                          source={require('../assets/carsittinglogo.png')}
                          style={{ width: 390, height: 60, resizeMode: 'cover', marginTop: 15, marginBottom: 15 }}
                        />
        </View>

        {/* Owner Card */}
        <View style={{ paddingHorizontal: 16, marginTop: 12, }}>
          <View style={styles.ownerCard}>
            <View style={{ flexDirection: 'row', alignItems: 'center', width: 250, marginBottom: 15 }}>
              <Image
                source={require('../assets/cars.png')}
                style={styles.ownerAvatar}
              />
              <View style={{ marginLeft: 20 }}>
                <Text style={styles.ownerName}>Kumar</Text>
                <Text style={styles.ownerRole}>Owner</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={20}
                  color="#103583"
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.iconBtn, styles.callBtn]}
                onPress={onPressCall}
              >
                <Ionicons name="call" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.AutoDes}>Description</Text>
          <Text style={styles.autoPara}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.
          </Text>

          <View style={styles.alertBox}>
            <Text style={{ color: '#a05b00', }}>
              To confirm booking, please call or chat with the Car Rider.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom action bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.chatBtn}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="chatbubble-outline" size={18} color="#103583" />
            <Text
              style={[
                styles.bottomBtnText,
                { color: '#103583', marginLeft: 8 },
              ]}
            >
              Chat
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.callBtnLarge} onPress={onPressCall}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="call" size={18} color="#fff" />
            <Text
              style={[styles.bottomBtnText, { color: '#fff', marginLeft: 8 }]}
            >
              Call
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Confirmation prompt */}
      {showConfirmPrompt && (
        <View style={styles.overlay}>
          <LinearGradient
            colors={['rgba(255,255,255,0.9)', 'rgba(240,240,255,0.8)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>
              Do you want to confirm booking with the owner?
            </Text>
            <Text style={styles.modalSubText}>
              If you confirm, the owner will receive your booking request.
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: '#eee' }]}
                onPress={onConfirmNo}
              >
                <Text style={styles.modalBtnText}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={onConfirmYes}
                style={{ flex: 1, marginLeft: 6 }}
              >
                <LinearGradient
                  colors={['#4c6ef5', '#103583']}
                  style={styles.gradientOk}
                >
                  <Text style={[styles.modalBtnText, { color: '#fff' }]}>
                    Yes
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* ✅ Confirmed Overlay (Matches your image) */}
      {showConfirmed && (
        <View style={styles.overlay}>
          <View style={styles.confirmCard}>
            {/* Gradient Circle with Tick */}
            <LinearGradient
              colors={['#4c6ef5', '#5ca9fb']}
              style={styles.tickCircle}
            >
              <Ionicons name="checkmark" size={40} color="#fff" />
            </LinearGradient>

            {/* Text */}
            <Text style={styles.confirmTitle}>
              Your booking is confirmed with the owner
            </Text>
            <Text style={styles.confirmSubtitle}>
              Please meet at the pickup point and complete the process offline.
            </Text>

            {/* Okay Button */}
            <TouchableOpacity onPress={onOk} style={{ width: '100%' }}
            onPressIn={()=> navigation.navigate('CarReview')}
            >
              <LinearGradient
                colors={['#4c6ef5', '#5ca9fb']}
                style={styles.okayButton}
              >
                <Text style={styles.okayText}>Okay</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Required Documents Section */}
          <View style={styles.docsCard}>
            <Text style={styles.docsTitle}>Required Documents</Text>
            <Text style={styles.docItem}>• Driving License</Text>
            <Text style={styles.docItem}>• Aadhar Card</Text>
            <Text style={styles.docItem}>• Deposit money :- 10,000</Text>
            <View style={styles.warningRow}>
              <Ionicons
                name="warning-outline"
                size={16}
                color="#f7b500"
                style={{ marginRight: 6 }}
              />
              <Text style={styles.warningText}>
                Don’t forget to carry these documents.
              </Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default CarBooking;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  bannerWrapper: { height: 220 },
  banner: { width: '100%', height: 220, borderRadius: 8 },
  paginationStyle: { bottom: 6 },
  autoInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 16,
  },
  autoTitle: { fontSize: 20, fontWeight: '700' },
  priceText: { fontSize: 16, fontWeight: '600', marginTop: 6 },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderColor: '#eee',
    borderWidth: 1,
    padding: 4,
    borderRadius: 6,
  },
  badgeText: { marginLeft: 4, fontWeight: '700', color: '#333' },
  ownerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    padding: 10,
    width: 250,
  },
  ownerAvatar: { width: 45, height: 45, borderRadius: 22 },
  ownerName: { fontWeight: '700' },
  ownerRole: { fontSize: 12, color: '#777' },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  callBtn: { backgroundColor: '#103583', borderColor: '#103583' },
  AutoDes: { fontSize: 16, fontWeight: '700', marginTop: 18 },
  autoPara: { fontSize: 14, color: '#555', marginTop: 8 },
  alertBox: {
    backgroundColor: '#fff8e6',
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
    borderColor: '#ffdca6',
    borderWidth: 1,
    marginBottom:  15
  },
  bottomBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    flexDirection: 'row',
  },
  chatBtn: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#e6eef9',
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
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
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Modal (confirmation) styles
  modalContainer: {
    backgroundColor: '#fff',
    width: '85%',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 6,
  },
  modalSubText: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    marginBottom: 12,
  },
  modalActions: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 6,
  },
  modalBtn: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  modalBtnText: {
    fontWeight: '700',
    color: '#333',
  },
  gradientOk: {
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },

  // Confirmed UI
  confirmCard: {
    backgroundColor: '#fff',
    width: '85%',
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  tickCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  confirmTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    textAlign: 'center',
  },
  confirmSubtitle: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    marginVertical: 10,
  },
  okayButton: {
    borderRadius: 30,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  okayText: { color: '#fff', fontSize: 15, fontWeight: '600' },

  // Documents section
  docsCard: {
    marginTop: 14,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '85%',
  },
  docsTitle: { fontWeight: '700', fontSize: 15, marginBottom: 6 },
  docItem: { fontSize: 14, marginBottom: 4, color: '#000' },
  warningRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  warningText: { color: '#f7b500', fontSize: 13 },
});
