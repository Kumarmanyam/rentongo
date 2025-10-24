import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Platform,
  Modal,
} from 'react-native';
// import DateTimePicker from '@react-native-community/datetimepicker';
import LinearGradient from 'react-native-linear-gradient';
import { Ionicons } from '@react-native-vector-icons/ionicons';




const ListedAutos = () => {
  
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [activeTab, setActiveTab] = useState('rental'); // rental, list, auto, profile

  
  // Bottom tabs data for easy rendering
  type IconName = 'car-outline' | 'reorder-four-outline' | 'car-sport-outline' | 'person-outline';
  
  interface Tab {
    key: string;
    icon: IconName;
    label: string;
  }
  
  const tabs: Tab[] = [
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
        >
          <Ionicons name="location-sharp" size={20} color="#000" />
          <Text style={styles.locationText}>Hyderabad, Telangana</Text>
          <Ionicons name="chevron-down" size={16} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      

        {/* Auto Cards */}
        <View style={styles.autoRow}>
          {[1, 2, 3, 4].map((item, index) => (
            <View key={index} style={styles.autoCard}>
              <TouchableOpacity>
              <Image
                source={require('../assets/auto.png')}
                style={styles.autoImage}
                 
              />
              <View style={styles.autoInfoRow}>
                <Text style={styles.autoTitle}>Auto</Text>
                <Ionicons name="chevron-forward" size={18} color="#555" />
              </View>
              <Text style={styles.autoMeta}>Seats: 3 | Rating: 4.0</Text>
              <Text style={styles.autoPrice}>₹25/min</Text>
              </TouchableOpacity>
            </View>
            
          ))}
        </View>
   

      {/* Center Floating Button */}
       <TouchableOpacity style={styles.centerButton}>
        <LinearGradient
          colors={['#0f1e53', '#60c4ff']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientCircle}
        >
          <Ionicons name="add" size={30} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>

      {/* Bottom Navigation */}
      <View style={styles.tabContainer}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity 
              key={tab.key} 
              style={styles.tabItem}
              onPress={() => {
                setActiveTab(tab.key);
                if (tab.key === 'profile') {
                 
                }
                if (tab.key === 'auto') {
                 
                }
                 if (tab.key === 'list') {
                 
                }
              }}
            >
              <Ionicons
                name={tab.icon}
                size={24}
                color={isActive ? '#0f41ad' : '#aaa'}
              />
              <Text style={[
                styles.tabLabel,
                isActive && styles.activeLabel
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>


      {/* Location Modal */}
      <Modal
        visible={showLocationModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowLocationModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Select Location</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ListedAutos;

const styles = StyleSheet.create({
  scrollView: { flex: 1 },
  paginationStyle: { bottom: 10 },
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  locationText: { marginHorizontal: 5, fontSize: 16, fontWeight: '500' },

  searchBox: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    marginHorizontal: 15,
    borderRadius: 8,
    paddingHorizontal: 10,
    alignItems: 'center',
    marginBottom: 10,
    height: 40,
  },
  searchInput: { flex: 1, paddingVertical: 8, fontSize: 14 },

  bannerWrapper: {
    height: 180,
    width: '100%',
  },
  banner: {
    height: 180,
    width: '100%',
    borderRadius: 10,
  },

  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  dateBtn: {
    backgroundColor: '#eee',
    padding: 12,
    borderRadius: 8,
    width: '45%',
    alignItems: 'center',
  },
  dateBtnText: { fontSize: 14, color: '#333' },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginTop: 20,
    marginBottom: 5,
    alignItems: 'center',
  },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#111' },
  viewAll: { fontSize: 14, color: '#007bff' },

  card: {
    flexDirection: 'row',
    backgroundColor: '#f7f7f7',
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  carImage: { width: 100, height: 60, borderRadius: 8, marginRight: 10 },
  cardText: { flex: 1 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  carTitle: { fontSize: 16, fontWeight: 'bold', color: '#111' },
  ratingContainer: { flexDirection: 'row', alignItems: 'center' },
  rating: { fontSize: 14, color: '#777' },
  metaText: { fontSize: 13, color: '#555', marginVertical: 2 },
  locationLine: { fontSize: 13, color: '#777' },
  price: { fontSize: 15, fontWeight: 'bold', color: '#000', marginTop: 5 },

  autoRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 80,
    marginTop: 10,
  },
  autoCard: {
    backgroundColor: '#f2f2f2',
    padding: 12,
    borderRadius: 10,
    width: 150,
    alignItems: 'center',
  },
  autoImage: { width: 120, height: 80, borderRadius: 8, marginBottom: 8 },
  autoInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 8,
  },
  autoTitle: { fontSize: 15, fontWeight: '600', color: '#111' },
  autoMeta: { fontSize: 13, color: '#555', marginTop: 2, textAlign: 'center' },
  autoPrice: { fontSize: 14, color: '#555', marginTop: 4 },

  // Bottom nav styles are now handled by tabContainer

  bgColor: {
    padding: 8,
    borderRadius: 20,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#fff',
    width: '80%',
    borderRadius: 10,
    padding: 15,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 30 : 16,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 8,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 60,
  },
  tabLabel: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 4,
  },
  activeLabel: {
    color: '#0f41ad',
    fontWeight: '500',
  },
  centerButton: {
    alignSelf: 'center',
    position: 'absolute',
    bottom: 40,
    zIndex: 10,
  },
  gradientCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  para: {
    fontSize: 22,
    fontWeight: '500',
  },
});
