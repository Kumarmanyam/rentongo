/* eslint-disable react-native/no-inline-styles */
import React, { useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Switch,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const ListCarDetails = ({ navigation }: { navigation: any }) => {
  useLayoutEffect(() => {
    navigation?.setOptions?.({ headerShown: false });
  }, [navigation]);

  const [vehicleName, setVehicleName] = useState('Ford');
  const [vehicleNumber, setVehicleNumber] = useState('AP09B567');
  const [model, setModel] = useState('Ecosport');
  const [fuelType, setFuelType] = useState('Petrol');
  const [transmission, setTransmission] = useState('Manual');
  const [totalKm, setTotalKm] = useState('12000');
  const [acAvailable, setAcAvailable] = useState(true);
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('250');
  const [priceUnit, setPriceUnit] = useState('Hour');
  const [contactName, setContactName] = useState('Kumar');
  const [contactNumber, setContactNumber] = useState('1234567890');
  const [drivingLicense, setDrivingLicense] = useState(false);
  const [adharCard, setAdharCard] = useState(false);
  const [depositVehicle, setDepositVehicle] = useState(false);
  const [city, setCity] = useState('Hyderabad');
  const [pincode, setPincode] = useState('500004');

  const [posting, setPosting] = useState(false);
  const [posted, setPosted] = useState(false);

  const onPostNow = () => {
    setPosting(true);
    setTimeout(() => {
      setPosting(false);
      setPosted(true);
    }, 900);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
        {/* Removed the "List your Car" heading */}

        <Text style={styles.label}>Car Details</Text>
        <View style={styles.row}>
          <TextInput
            style={styles.input}
            value={vehicleName}
            onChangeText={setVehicleName}
            placeholder="Car Name"
          />
          <TextInput
            style={styles.input}
            value={vehicleNumber}
            onChangeText={setVehicleNumber}
            placeholder="Vehicle Number"
          />
        </View>

        <View style={styles.row}>
          <TextInput
            style={styles.input}
            value={model}
            onChangeText={setModel}
            placeholder="Model"
          />
          <TextInput
            style={styles.input}
            value={fuelType}
            onChangeText={setFuelType}
            placeholder="Fuel Type"
          />
        </View>

        <View style={styles.row}>
          <TextInput
            style={styles.input}
            value={transmission}
            onChangeText={setTransmission}
            placeholder="Transmission"
          />
          <TextInput
            style={styles.input}
            value={totalKm}
            onChangeText={setTotalKm}
            placeholder="Total Km Vehicle run"
          />
        </View>

        <View style={styles.switchRow}>
          <Text style={{ fontWeight: '700' }}>AC Available</Text>
          <Switch value={acAvailable} onValueChange={setAcAvailable} />
        </View>

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
          value={description}
          onChangeText={setDescription}
          placeholder="Car Description"
          multiline
        />

        <Text style={styles.label}>Price</Text>
        <View style={styles.row}>
          <TextInput
            style={styles.input}
            value={price}
            onChangeText={setPrice}
            placeholder="Rent Price (per hour)"
          />
          <TextInput
            style={styles.input}
            value={priceUnit}
            onChangeText={setPriceUnit}
            placeholder="Hour"
          />
        </View>

        <Text style={styles.label}>Your Contact Information</Text>
        <TextInput
          style={styles.input}
          value={contactName}
          onChangeText={setContactName}
          placeholder="Name"
        />
        <TextInput
          style={styles.input}
          value={contactNumber}
          onChangeText={setContactNumber}
          placeholder="Contact Number"
        />

        <Text style={styles.label}>Customer Required Documents</Text>
        <View style={styles.switchRow}>
          <Text>Driving License</Text>
          <Switch value={drivingLicense} onValueChange={setDrivingLicense} />
        </View>
        <View style={styles.switchRow}>
          <Text>Aadhar Card</Text>
          <Switch value={adharCard} onValueChange={setAdharCard} />
        </View>
        <View style={styles.switchRow}>
          <Text>Deposit Vehicle</Text>
          <Switch value={depositVehicle} onValueChange={setDepositVehicle} />
        </View>

        <Text style={styles.label}>Vehicle Pickup Address</Text>
        <TextInput
          style={styles.input}
          value={city}
          onChangeText={setCity}
          placeholder="City"
        />
        <TextInput
          style={styles.input}
          value={pincode}
          onChangeText={setPincode}
          placeholder="Pincode"
        />

        <View style={{ height: 20 }} />

        <TouchableOpacity
          onPress={onPostNow}
          disabled={posting}
          style={{ opacity: posting ? 0.6 : 1 }}
        >
          <LinearGradient colors={['#4c6ef5', '#103583']} style={styles.postBtn}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>
              {posting ? 'Posting...' : 'Post Now'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>

      {posted && (
        <View style={styles.overlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Posted successfully</Text>
            <Text style={styles.modalText}>
              Your listing is live. The customers can now view and book your vehicle.
            </Text>
            <TouchableOpacity onPress={() => setPosted(false)}>
              <LinearGradient colors={['#4c6ef5', '#103583']} style={styles.okBtn}>
                <Text style={{ color: '#fff', fontWeight: '700' }}>OK</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

export default ListCarDetails;

const styles = StyleSheet.create({
  label: { marginTop: 12, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
    flex: 1,
    marginRight: 8,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  postBtn: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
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
  modalBox: {
    width: '86%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: { fontSize: 18, fontWeight: '700' },
  modalText: { marginTop: 8, color: '#666', textAlign: 'center' },
  okBtn: {
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
});
