import React, { useState, useCallback } from 'react';
import { FlatList, StyleSheet, Linking, Platform, RefreshControl, View } from 'react-native';
import { Card, Text, Avatar, TouchableRipple } from 'react-native-paper';
import { getCheckins } from '../utils/storage';
import { useFocusEffect } from '@react-navigation/native';

export default function HistoryScreen() {
  const [checkins, setCheckins] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadCheckins = async () => {
    setRefreshing(true);
    const data = await getCheckins();
    setCheckins(data);
    setRefreshing(false);
  };

 
  useFocusEffect(
    useCallback(() => {
      loadCheckins();
    }, [])
  );
  
  const openInMaps = (lat, lng) => {
    const scheme = Platform.select({ ios: 'maps:0,0?q=', android: 'geo:0,0?q=' });
    const latLng = `${lat},${lng}`;
    const url = Platform.select({
      ios: `${scheme}${latLng}`,
      android: `${scheme}${latLng}(Vị trí đã check-in)`,
    });
    Linking.openURL(url);
  };

  const renderItem = ({ item }) => (
  <Card style={styles.card}>
    <TouchableRipple onPress={() => openInMaps(item.lat, item.lng)}>
      <View style={styles.cardContent}>
        {/* Hiển thị ảnh nếu có */}
        <Avatar.Image 
          size={50} 
          source={item.imageUri ? { uri: item.imageUri } : require('../assets/icon.png')} // Ảnh mặc định nếu không có
        />
        <View style={styles.textContainer}>
          <Text variant="titleMedium">{item.note}</Text>
          <Text variant="bodySmall" style={{ color: '#666' }}>{new Date(item.time).toLocaleString()}</Text>
        </View>
        <Avatar.Icon icon="chevron-right" size={40} style={{ backgroundColor: 'transparent' }} />
      </View>
    </TouchableRipple>
  </Card>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 10 },
  header: { padding: 20, textAlign: 'center' },
  card: { marginHorizontal: 10, marginBottom: 10 },
  cardContent: { flexDirection: 'row', alignItems: 'center', padding: 15 },
  textContainer: { flex: 1, marginLeft: 15 },
  emptyText: { textAlign: 'center', marginTop: 50, color: 'gray' },
});


return (
  <View style={styles.container}>
    {checkins.length === 0 ? (
      <Text style={styles.emptyText}>Chưa có lịch sử check-in nào.</Text>
    ) : (
      <FlatList
        data={checkins}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={loadCheckins} />
        }
      />
    )}
  </View>
);
}