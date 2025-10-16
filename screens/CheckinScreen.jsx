// screens/CheckinScreen.js
import React, { useState } from 'react';
import { View, StyleSheet, Alert, Image } from 'react-native';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import { Button, TextInput, ActivityIndicator, Text } from 'react-native-paper'; // Dùng component từ Paper
import { saveCheckin } from '../utils/storage';

export default function CheckinScreen() {
  const [note, setNote] = useState('');
  const [imageUri, setImageUri] = useState(null); // State để lưu URI ảnh
  const [loading, setLoading] = useState(false);

  // Hàm chọn ảnh
  const pickImage = async () => {
    // Xin quyền truy cập thư viện ảnh
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Xin lỗi', 'Chúng tôi cần quyền truy cập thư viện ảnh để bạn có thể chọn ảnh.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5, // Giảm chất lượng ảnh để lưu trữ nhẹ hơn
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleCheckin = async () => {
    setLoading(true);
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Quyền bị từ chối', 'Vui lòng cấp quyền truy cập vị trí.');
      setLoading(false);
      return;
    }

    try {
      let location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      const newCheckin = {
        id: Date.now().toString(),
        lat: latitude,
        lng: longitude,
        note: note || 'Không có ghi chú',
        time: new Date().toISOString(),
        imageUri: imageUri, // Thêm URI ảnh vào đối tượng check-in
      };

      await saveCheckin(newCheckin);
      Alert.alert('Thành công', 'Đã check-in vị trí của bạn!');
      setNote('');
      setImageUri(null); // Reset ảnh sau khi check-in
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể lấy được vị trí.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>Tạo Check-in Mới</Text>
      
      <TextInput
        label="Ghi chú"
        value={note}
        onChangeText={setNote}
        mode="outlined"
        style={styles.input}
      />
      
      <Button icon="camera" mode="outlined" onPress={pickImage} style={styles.button}>
        Chọn ảnh đính kèm
      </Button>
      
      {imageUri && <Image source={{ uri: imageUri }} style={styles.imagePreview} />}
      
      {loading ? (
        <ActivityIndicator animating={true} size="large" style={{ marginVertical: 20 }} />
      ) : (
        <Button 
          icon="map-marker-plus" 
          mode="contained" 
          onPress={handleCheckin} 
          style={styles.button}
          contentStyle={{ paddingVertical: 8 }}
        >
          Check-in ngay
        </Button>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5', alignItems: 'center' },
  title: { marginBottom: 20 },
  input: { width: '100%', marginBottom: 15 },
  button: { width: '100%', marginBottom: 15 },
  imagePreview: { width: '100%', height: 200, borderRadius: 8, marginBottom: 20, borderWidth: 1, borderColor: '#ddd' },
});