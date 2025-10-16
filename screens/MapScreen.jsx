import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { getCheckins } from '../utils/storage';
import { useFocusEffect } from '@react-navigation/native';

export default function MapScreen() {
  const [checkins, setCheckins] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sử dụng useFocusEffect để tải lại dữ liệu mỗi khi tab này được focus
  useFocusEffect(
    useCallback(() => {
      const loadCheckins = async () => {
        setLoading(true);
        const data = await getCheckins();
        setCheckins(data);
        setLoading(false);
      };
      loadCheckins();
    }, [])
  );

  if (loading) {
    return <ActivityIndicator style={styles.centered} size="large" />;
  }
  
  if (checkins.length === 0) {
    return <View style={styles.centered}><Text>Chưa có dữ liệu check-in.</Text></View>;
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: checkins[0].lat, // Lấy vị trí check-in đầu tiên làm trung tâm
          longitude: checkins[0].lng,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        {checkins.map((checkin) => (
          <Marker
            key={checkin.id}
            coordinate={{ latitude: checkin.lat, longitude: checkin.lng }}
            title={checkin.note}
            description={`Thời gian: ${new Date(checkin.time).toLocaleString()}`}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});