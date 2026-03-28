import { Platform } from 'react-native';
import {
  initialize,
  requestPermission,
  readRecords,
} from 'react-native-health-connect';

export async function initHealthConnect() {
  if (Platform.OS !== 'android') {
    return;
  }

  await initialize();

  await requestPermission([
    { accessType: 'read', recordType: 'Steps' },
  ]);
}

/** @returns {Promise<{ count: number }[]>} */
export async function getStepsToday() {
  if (Platform.OS !== 'android') {
    return [];
  }

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const { records } = await readRecords('Steps', {
    timeRangeFilter: {
      operator: 'between',
      startTime: startOfDay.toISOString(),
      endTime: new Date().toISOString(),
    },
  });

  return records ?? [];
}