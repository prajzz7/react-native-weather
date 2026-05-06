import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  PermissionsAndroid,
  Button,
  Platform,
  ImageBackground,
} from 'react-native';
import CustomBottomSheet from '../components/CustomBottomSheet';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';

export default function HomeScreen() {
  const handleGetLocation = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      console.log('granted', granted);
    }
  };

  return (

    <View style={{flex: 1}}>
      <ImageBackground
      source={require('../assets/weather-bg.jpg')}
        // source={{ uri: 'https://images.unsplash.com/photo-1534274988757-a28bf1a57c17' }} // Placeholder for testing
        style={[styles.container, styles.overlay]}
      >
        {/* Header - Cleaned up redundant wrapper Views */}
        <View style={styles.header}>
          <Text style={styles.headerText}>London, UK</Text>
          <Text style={styles.profileText}>Profile</Text>
        </View>

        {/* SubHeader - Cleaned up redundant wrapper Views */}
        <View style={styles.subHeader}>
          <Text style={styles.subHeaderText}>Today, Oct 18 5:10</Text>
        </View>
        
        {/* Temperature Section */}
        <View style={styles.temperatureContainer}>
          <View style={styles.temperatureContent}>
            <Text style={styles.temperatureText}>16</Text>
            <Text style={styles.degreeText}>°C</Text>        
          </View>
          <View style={styles.sideContent}>
            <Text style={styles.cloudyText}>Mostly Cloudy</Text>
          </View>
        </View>

        {/* High/Low Temperature Pill (Glass Effect) */}
        <View style={styles.highLowPill}>
          <View style={styles.changeTempContainer}>
            <Text style={styles.arrowText}>↑</Text>
            <Text style={styles.changeTempText}>17°</Text>
          </View>
          <View style={styles.changeTempContainer}>
            <Text style={styles.arrowText}>↓</Text>
            <Text style={styles.changeTempText}>10°</Text>
          </View>
        </View>

        {/* Weather Details Card (Glass Effect) */}
        <View style={styles.glassCard}>
          {/* Detail Item 1 */}
          <View style={styles.glassItem}>
            <Text style={styles.glassValue}>23:00</Text>
            <Text style={styles.glassLabel}>Slight chance{'\n'}of rain</Text>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Detail Item 2 */}
          <View style={styles.glassItem}>
            <Text style={styles.glassValue}>↗ 14 km/h</Text>
            <Text style={styles.glassLabel}>Gentle breeze{'\n'}now</Text>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Detail Item 3 */}
          <View style={styles.glassItem}>
            <Text style={styles.glassValue}>☀ UVI 2</Text>
            <Text style={styles.glassLabel}>Low sunburn{'\n'}risk today</Text>
          </View>
        </View>

        <View style={styles.bottomControls}>
          <Button title="Select Location" onPress={handleGetLocation} />
        </View>
      </ImageBackground>
      <CustomBottomSheet />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  /* --- Cleaned Up Header Styles --- */
  header: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 16,
    marginTop: 60,
  },
  headerText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#fff',
  },
  profileText: {
    color: '#fff', // Or your icon styles
  },
  subHeader: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  subHeaderText: {
    fontSize: 14,
    color: '#e0e0e0',
  },
  /* -------------------------------- */
  temperatureContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    position: 'relative',
  },
  temperatureContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  temperatureText: {
    fontSize: 110,
    fontWeight: '300',
    color: '#fff',
    includeFontPadding: false,
  },
  degreeText: {
    fontSize: 40,
    fontWeight: '300',
    color: '#fff',
    marginTop: 15,
  },
  sideContent: {
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  cloudyText: {
    fontSize: 14,
    color: '#fff',
    transform: [{ rotate: '270deg' }],
    width: 100,
    textAlign: 'right',
    position: 'absolute',
  },
  highLowPill: {
    flexDirection: 'row',
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 16,
    marginLeft: 20,
    marginTop: -10,
  },
  changeTempContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  arrowText: {
    fontSize: 14,
    color: '#fff',
  },
  changeTempText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
  },
  glassCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.15)', 
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)', 
    paddingVertical: 20,
    paddingHorizontal: 10,
    marginTop: 40,
    marginHorizontal: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  glassItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glassValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  glassLabel: {
    color: '#d1d1d1',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 16,
  },
  divider: {
    width: 1,
    height: '80%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  bottomControls: {
    marginTop: 'auto',
    marginBottom: 40,
    alignItems: 'center',
  }
});