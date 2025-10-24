/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { launchImageLibrary, ImagePickerResponse } from 'react-native-image-picker';

const ListAuto = () => {
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [fare, setFare] = useState('');
  const [desc, setDesc] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // 📸 Open Gallery
  const handleAddPhoto = () => {
    launchImageLibrary({ mediaType: 'photo', selectionLimit: 4 }, (response: ImagePickerResponse) => {
      if (!response.didCancel && !response.errorCode && response.assets) {
        const selected = response.assets.map((a) => a.uri).filter((uri): uri is string => uri !== undefined);
        setPhotos(selected);
      }
    });
  };

  // ✅ Handle Post
  const handlePost = () => {
    setShowSuccess(true);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerText}>List your Auto</Text>
      </View>

      {/* Input Fields */}
      <Text style={styles.label}>Vehicle Number</Text>
      <TextInput
        style={styles.input}
        placeholder="AP05ts634"
        value={vehicleNumber}
        onChangeText={setVehicleNumber}
      />

      <Text style={styles.label}>Your Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Manoj Kumar"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Contact Number</Text>
      <TextInput
        style={styles.input}
        placeholder="123456797"
        keyboardType="phone-pad"
        value={contact}
        onChangeText={setContact}
      />

      <Text style={styles.sectionTitle}>Fare Price</Text>
      <View style={styles.row}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Fare Price (per km / per ride)"
          keyboardType="numeric"
          value={fare}
          onChangeText={setFare}
        />
        <TouchableOpacity style={styles.unitBox}>
          <Text style={styles.unitText}>Km</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Description</Text>
      <TextInput
        style={styles.textArea}
        placeholder="Auto Description"
        multiline
        numberOfLines={4}
        value={desc}
        onChangeText={setDesc}
      />

      {/* Add Photos Section */}
      <TouchableOpacity style={styles.addPhotoBox} onPress={handleAddPhoto}>
        <Ionicons name="add-circle-outline" size={30} color="#888" />
        <Text style={styles.addPhotoText}>Add photos</Text>
      </TouchableOpacity>

      {/* Display selected photos */}
      <View style={styles.photoContainer}>
        {photos.map((uri, index) => (
          <Image key={index} source={{ uri }} style={styles.photoPreview} />
        ))}
      </View>

      <Text style={styles.photoHint}>
        Photos: {photos.length}/4. Select a main image and add supporting pictures to highlight your Auto.
      </Text>

      {/* Post Button */}
      <TouchableOpacity style={styles.postButton} onPress={handlePost}>
        <LinearGradient colors={['#1e3c72', '#2a5298']} style={styles.gradientButton}>
          <Text style={styles.postText}>Post Now</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Success Modal */}
      <Modal transparent visible={showSuccess} animationType="fade">
        <View style={styles.modalBackground}>
          <LinearGradient
            colors={['#1e3c72', '#2a5298']}
            style={styles.modalContainer}
          >
            <Ionicons name="checkmark-circle-outline" size={60} color="#fff" />
            <Text style={styles.modalTitle}>Posted Successfully</Text>
            <Text style={styles.modalMessage}>
              Your Auto has been listed successfully! Passengers will soon be able to view your listing.
            </Text>

            <TouchableOpacity onPress={() => setShowSuccess(false)}>
              <LinearGradient colors={['#4c669f', '#3b5998', '#192f6a']} style={styles.okButton}>
                <Text style={styles.okText}>OK</Text>
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginVertical: 15 },
  headerText: { fontSize: 18, fontWeight: '600', marginLeft: 10 },
  label: { fontSize: 14, fontWeight: '500', marginTop: 10, marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
  },
  sectionTitle: { fontSize: 15, fontWeight: '600', marginTop: 15 },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  unitBox: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginLeft: 10,
  },
  unitText: { fontWeight: '500' },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    minHeight: 100,
    marginTop: 5,
  },
  addPhotoBox: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    marginTop: 15,
  },
  addPhotoText: { color: '#555', marginTop: 5 },
  photoContainer: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 },
  photoPreview: { width: 70, height: 70, borderRadius: 8, marginRight: 8, marginBottom: 8 },
  photoHint: {
    fontSize: 12,
    color: '#777',
    marginTop: 5,
    textAlign: 'center',
  },
  postButton: { marginTop: 25 },
  gradientButton: {
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
  },
  postText: { color: '#fff', fontSize: 16, fontWeight: '600' },

  // ✅ Modal styles
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContainer: {
    width: '80%',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
  },
  modalTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginTop: 10 },
  modalMessage: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 14,
    marginVertical: 10,
  },
  okButton: {
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 30,
    marginTop: 10,
  },
  okText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default ListAuto;
