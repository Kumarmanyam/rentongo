import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './App';  
import { useLayoutEffect } from 'react';


type RentonGoNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'AutoReview'
>;  

type Props = {
  navigation: RentonGoNavigationProp;
};  



const tabs: { key: string; label: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
  { key: 'rental', label: 'Rental', icon: 'car' },
  { key: 'list', label: 'List', icon: 'list' },
  { key: 'auto', label: 'Auto', icon: 'bus' },
  { key: 'profile', label: 'Profile', icon: 'person' },
];

const Autos = ({ navigation }: Props) => {

   useLayoutEffect(() => {
          navigation.setOptions({ headerShown: false });
        }, [navigation]);

  const [showLocationModal, setShowLocationModal] = useState(false);
  const [activeTab, setActiveTab] = useState('rental'); // rental, list, auto, profile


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

      {/* Search */}
      <View style={styles.searchBox}>
        <TextInput placeholder="Search" style={styles.searchInput} />
        <TouchableOpacity>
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

        {/* Auto Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby Auto's</Text>
        </View>

        {/* Auto Cards */}
        <View style={styles.autoRow}>
          {[1, 2, 3, 4].map((item, index) => (
            <View key={index} style={styles.autoCard}>
              <TouchableOpacity
                onPress={() => navigation.navigate('AutoReview')}
              >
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
      </ScrollView>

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
                  navigation.navigate('ProfileInfo');
                }
                if (tab.key === 'rental') {
                  navigation.navigate('RentalScreen');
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

export default Autos;


const styles = StyleSheet.create({
  container: {
    flex: 1,    
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  bgColor: {
    padding: 10,
    borderRadius: 8,  
  },
  text: {
    color: '#fff',  
    fontSize: 18,
    fontWeight: 'bold',
  },
  header: { 
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', 
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  headerLeft: {   
    flexDirection: 'row', 
    alignItems: 'center',
  },
  locationText: {
    marginLeft: 5,
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  searchBox: {  
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    margin: 15,
    borderRadius: 35,
    paddingHorizontal: 10,
    alignItems: 'center',
    height: 50,
    borderStyle: 'solid', 
  },
  searchInput: { flex: 1, paddingVertical: 8, fontSize: 14 },
  scrollView: { flex: 1, paddingHorizontal: 15 },
  sectionHeader: {
    flexDirection: 'row',   
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20, 
    fontWeight: 'bold',
    color: '#000',
  },
  autoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  autoCard: {
    width: '48%', 
    backgroundColor: '#f6f8fdff',
    borderRadius: 10,
    padding: 10,  
    marginBottom: 15,
  },
  autoImage: {  
    width: '100%',
    height: 100,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  autoInfoRow: {  
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  autoTitle: {  
    fontSize: 16,
    fontWeight: '600',
    color: '#000',  
  },
  autoMeta: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },  
  autoPrice: {
    fontSize: 16,
    fontWeight: 'bold', 
    color: '#0f41ad',
  },
  centerButton: {   
    position: 'absolute',
    bottom: 60,
    alignSelf: 'center',  
    zIndex: 10,
  },
  gradientCircle: {
    width: 70,
    height: 70,
    borderRadius: 35, 
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 60,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },  
  tabLabel: {
    fontSize: 12,
    color: '#aaa',    
    marginTop: 2,
  },
  activeLabel: {
    color: '#0f41ad',
    fontWeight: 'bold',
  },    
  modalOverlay: {
    flex: 1,
    backgroundColor: '#0000 0077',
    justifyContent: 'center',
    paddingHorizontal: 20,    
  },
  modalBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 5, 
  },
  modalTitle: {
    fontSize: 18, 
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#000',
  },  
});