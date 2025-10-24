/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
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

const Notification = ({navigation}: Props) => {
 
 useLayoutEffect(() => {
        navigation.setOptions({ headerShown: false });
      }, [navigation]);
  const handleYes = () => {
    // Navigate to your ListAuto Success screen (replace 'ListAuto' if needed)
    navigation.navigate('CarReview');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Notification</Text>
      </View>

      {/* First Card */}
      <View style={styles.card}>
        <Ionicons name="car-outline" size={28} color="#000" />
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={styles.cardText}>
            Your Ride has been completed. Please give feedback.
          </Text>
          <Text style={styles.timeText}>6 min ago</Text>

          <TouchableOpacity style={styles.buttonWrapper}>
            <LinearGradient
              colors={['#1e3c72', '#2a5298']}
              style={styles.gradientButton}
            >
              <Text style={styles.buttonText}>Give Feedback</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Second Card */}
      <View style={styles.card}>
        <Ionicons name="car-outline" size={28} color="#000" />
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={styles.cardText}>Your car has been booked?</Text>
          <Text style={styles.subText}>Change Availability</Text>

          <Text style={styles.carName}>Hyundai Verna</Text>

          <View style={styles.infoRow}>
            <Ionicons name="car-sport-outline" size={18} color="#555" />
            <Text style={styles.infoText}>Automatic</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="people-outline" size={18} color="#555" />
            <Text style={styles.infoText}>5 Seaters</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="flame-outline" size={18} color="#555" />
            <Text style={styles.infoText}>Petrol</Text>
          </View>

          <Text style={styles.timeText}>6 min ago</Text>

          {/* Yes / No Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity onPress={handleYes}>
              <LinearGradient
                colors={['#1e3c72', '#2a5298']}
                style={styles.yesButton}
              >
                <Text style={styles.yesText}>Yes</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity style={styles.noButton}>
              <Text style={styles.noText}>No</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 15 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
  },
  subText: {
    color: '#777',
    fontSize: 12,
    marginTop: 3,
  },
  carName: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 6,
    color: '#000',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#555',
    marginLeft: 6,
  },
  timeText: {
    fontSize: 11,
    color: '#888',
    marginTop: 6,
  },
  buttonWrapper: { marginTop: 8 },
  gradientButton: {
    borderRadius: 25,
    paddingVertical: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 12,
    justifyContent: 'space-between',
    width: '70%',
  },
  yesButton: {
    paddingVertical: 10,
    paddingHorizontal: 35,
    borderRadius: 25,
    alignItems: 'center',
  },
  noButton: {
    borderWidth: 1.5,
    borderColor: '#1e3c72',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 35,
  },
  yesText: {
    color: '#fff',
    fontWeight: '600',
  },
  noText: {
    color: '#1e3c72',
    fontWeight: '600',
  },
});

export default Notification;
