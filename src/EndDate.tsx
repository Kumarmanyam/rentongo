import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Calendar } from 'react-native-calendars';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../src/App';
import { useLayoutEffect } from 'react';

type NextScreenNavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'EndDate'   
    >;

type Props = {
    navigation: NextScreenNavigationProp;
  };

const EndDateTimeScreen = ({navigation}: Props) => {

 useLayoutEffect(() => {
        navigation.setOptions({ headerShown: false });
      }, [navigation]);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectingStartDate, setSelectingStartDate] = useState(true);

  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toDateString();
  };

  const formatTime = (date: Date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours < 10 ? '0' : ''}${hours}:${minutes === 0 ? '00' : minutes} ${ampm}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Date & Time</Text>

      {/* Select Date */}
      <Text style={styles.sectionTitle}>Select Date</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.dateBox}
          onPress={() => {
            setShowCalendar(true);
            setSelectingStartDate(true);
          }}
        >
          <Text style={styles.label}>Start Date</Text>
          <Text style={styles.dateText}>{startDate ? formatDate(startDate) : 'Select'}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.dateBox}
          onPress={() => {
            setShowCalendar(true);
            setSelectingStartDate(false);
          }}
        >
          <Text style={styles.label}>End Date</Text>
          <Text style={styles.dateText}>{endDate ? formatDate(endDate) : 'Select'}</Text>
        </TouchableOpacity>
      </View>

      {/* Calendar Modal */}
      <Modal visible={showCalendar} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.calendarContainer}>
            <Calendar
              onDayPress={(day) => {
                if (selectingStartDate) {
                  setStartDate(day.dateString);
                } else {
                  setEndDate(day.dateString);
                }
                setShowCalendar(false);
              }}
              markedDates={{
                [startDate]: {
                  selected: true,
                  selectedColor: '#000',
                },
                [endDate]: {
                  selected: true,
                  selectedColor: '#000',
                },
              }}
            />
          </View>
        </View>
      </Modal>

      {/* Time Selection */}
      <Text style={styles.sectionTitle}>Select Time</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.timeBox}
          onPress={() => setShowStartTimePicker(true)}
        >
          <Text style={styles.label}>Start Time</Text>
          <Text style={styles.timeText}>{formatTime(startTime)}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.timeBox}
          onPress={() => setShowEndTimePicker(true)}
        >
          <Text style={styles.label}>End Time</Text>
          <Text style={styles.timeText}>{formatTime(endTime)}</Text>
        </TouchableOpacity>
      </View>

      {/* Start Time Picker */}
      {showStartTimePicker && (
        <DateTimePicker
          value={startTime}
          mode="time"
          display="default"
          onChange={(event, date) => {
            setShowStartTimePicker(Platform.OS === 'ios');
            if (date) setStartTime(date);
          }}
        />
      )}

      {/* End Time Picker */}
      {showEndTimePicker && (
        <DateTimePicker
          value={endTime}
          mode="time"
          display="default"
          onChange={(event, date) => {
            setShowEndTimePicker(Platform.OS === 'ios');
            if (date) setEndTime(date);
          }}
        />
      )}

      {/* Continue Button */}
      <TouchableOpacity style={styles.button}
      onPress={() => navigation.navigate('Rentongo')}
      >
        <LinearGradient
          colors={['#0f2c85', '#59aaf0']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientButton}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

export default EndDateTimeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    fontSize: 16,
    marginVertical: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateBox: {
    width: '48%',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 8,
  },
  label: {
    fontSize: 12,
    color: '#888',
    marginBottom: 5,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  timeBox: {
    width: '48%',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  timeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  button: {
    marginTop: 50,
  },
  gradientButton: {
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000077',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  calendarContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    elevation: 5,
  },
});
