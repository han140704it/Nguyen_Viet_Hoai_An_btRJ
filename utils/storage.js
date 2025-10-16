import AsyncStorage from '@react-native-async-storage/async-storage';

const CHECKINS_KEY = '@checkins_data';

export const saveCheckin = async (newCheckin) => {
  try {
    const existingCheckins = await getCheckins();
    const updatedCheckins = [newCheckin, ...existingCheckins];
    await AsyncStorage.setItem(CHECKINS_KEY, JSON.stringify(updatedCheckins));
    console.log('Check-in saved successfully!');
  } catch (e) {
    console.error('Failed to save check-in.', e);
  }
};

export const getCheckins = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(CHECKINS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Failed to fetch check-ins.', e);
    return [];
  }
};