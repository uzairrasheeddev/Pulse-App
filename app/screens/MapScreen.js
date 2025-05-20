import React, {useState, useContext, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Platform,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ThemeContext from '../theme/ThemeContext';
import {lightTheme, darkTheme} from '../theme/theme';
import PulseBubble from '../components/PulseBubble';
import Card from '../components/Card';
import Button from '../components/Button';

// Mock data for the demo
const mockPulses = [
  {
    id: '1',
    mood: 'happy',
    lat: 37.7749,
    lng: -122.4194,
    active: true,
    timestamp: new Date(),
  },
  {
    id: '2',
    mood: 'sad',
    lat: 37.7831,
    lng: -122.4039,
    active: false,
    timestamp: new Date(Date.now() - 3600000),
  },
  {
    id: '3',
    mood: 'angry',
    lat: 37.7694,
    lng: -122.4862,
    active: true,
    timestamp: new Date(),
  },
  {
    id: '4',
    mood: 'calm',
    lat: 37.8018,
    lng: -122.4524,
    active: false,
    timestamp: new Date(Date.now() - 7200000),
  },
  {
    id: '5',
    mood: 'excited',
    lat: 37.7841,
    lng: -122.4448,
    active: true,
    timestamp: new Date(),
  },
];

const MapScreen = ({navigation}) => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedRadius, setSelectedRadius] = useState(5); // in km

  // Animation for the add pulse FAB
  const fabAnim = useRef(new Animated.Value(1)).current;

  // Filter pulses by mood if selected
  const filteredPulses = selectedMood
    ? mockPulses.filter(pulse => pulse.mood === selectedMood)
    : mockPulses;

  // Calculate mood percentages for the trend card
  const calculateMoodTrends = () => {
    const counts = {
      happy: 0,
      sad: 0,
      angry: 0,
      calm: 0,
      excited: 0,
    };

    mockPulses.forEach(pulse => {
      if (counts[pulse.mood] !== undefined) {
        counts[pulse.mood]++;
      }
    });

    const total = Object.values(counts).reduce((sum, count) => sum + count, 0);

    return Object.keys(counts).map(mood => ({
      mood,
      percentage: total > 0 ? Math.round((counts[mood] / total) * 100) : 0,
    }));
  };

  const moodTrends = calculateMoodTrends();

  // Get dominant mood
  const dominantMood = moodTrends.reduce(
    (max, trend) => (trend.percentage > max.percentage ? trend : max),
    {mood: 'neutral', percentage: 0},
  );

  const handleAddPulse = () => {
    // Animate FAB on press
    Animated.sequence([
      Animated.timing(fabAnim, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(fabAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      navigation.navigate('AddPulse');
    });
  };

  const handlePulsePress = pulse => {
    navigation.navigate('PulseDetails', {pulse});
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {backgroundColor: currentTheme.colors.background},
      ]}>
      {/* Filter Bar */}
      <View
        style={[styles.filterBar, {backgroundColor: currentTheme.colors.card}]}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedMood === 'happy' && {
              backgroundColor: currentTheme.colors.happy + '30',
            },
          ]}
          onPress={() =>
            setSelectedMood(selectedMood === 'happy' ? null : 'happy')
          }>
          <Icon name="emoticon" size={22} color={currentTheme.colors.happy} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedMood === 'sad' && {
              backgroundColor: currentTheme.colors.sad + '30',
            },
          ]}
          onPress={() =>
            setSelectedMood(selectedMood === 'sad' ? null : 'sad')
          }>
          <Icon name="emoticon-sad" size={22} color={currentTheme.colors.sad} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedMood === 'angry' && {
              backgroundColor: currentTheme.colors.angry + '30',
            },
          ]}
          onPress={() =>
            setSelectedMood(selectedMood === 'angry' ? null : 'angry')
          }>
          <Icon
            name="emoticon-angry"
            size={22}
            color={currentTheme.colors.angry}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedMood === 'calm' && {
              backgroundColor: currentTheme.colors.calm + '30',
            },
          ]}
          onPress={() =>
            setSelectedMood(selectedMood === 'calm' ? null : 'calm')
          }>
          <Icon
            name="emoticon-cool"
            size={22}
            color={currentTheme.colors.calm}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedMood === 'excited' && {
              backgroundColor: currentTheme.colors.excited + '30',
            },
          ]}
          onPress={() =>
            setSelectedMood(selectedMood === 'excited' ? null : 'excited')
          }>
          <Icon
            name="emoticon-excited"
            size={22}
            color={currentTheme.colors.excited}
          />
        </TouchableOpacity>

        <View style={styles.spacer} />

        <TouchableOpacity
          style={styles.radiusButton}
          onPress={() => {
            // Cycle through radius options: 1km, 5km, 10km, 20km
            const nextRadius =
              selectedRadius === 1
                ? 5
                : selectedRadius === 5
                ? 10
                : selectedRadius === 10
                ? 20
                : 1;
            setSelectedRadius(nextRadius);
          }}>
          <Text style={{color: currentTheme.colors.primary, fontWeight: '600'}}>
            {selectedRadius}km
          </Text>
        </TouchableOpacity>
      </View>

      {/* Map Placeholder */}
      <View
        style={[
          styles.mapContainer,
          {backgroundColor: theme === 'dark' ? '#1A1A1A' : '#E8EEF6'},
        ]}>
        <Text
          style={[
            styles.mapPlaceholder,
            {color: currentTheme.colors.secondaryText},
          ]}>
          Google Maps Integration
        </Text>

        {/* Render pulse bubbles on the map */}
        {filteredPulses.map(pulse => (
          <PulseBubble
            key={pulse.id}
            mood={pulse.mood}
            size={48}
            active={pulse.active}
            onPress={() => handlePulsePress(pulse)}
            style={styles.pulseBubble}
          />
        ))}
      </View>

      {/* Floating Trend Card */}
      <Card style={styles.trendCard}>
        <Text style={[styles.trendTitle, {color: currentTheme.colors.text}]}>
          Today's Mood Trend
        </Text>

        <View style={styles.trendDescription}>
          <Icon
            name={
              dominantMood.mood === 'happy'
                ? 'emoticon'
                : dominantMood.mood === 'sad'
                ? 'emoticon-sad'
                : dominantMood.mood === 'angry'
                ? 'emoticon-angry'
                : dominantMood.mood === 'calm'
                ? 'emoticon-cool'
                : dominantMood.mood === 'excited'
                ? 'emoticon-excited'
                : 'emoticon-neutral'
            }
            size={24}
            color={
              currentTheme.colors[dominantMood.mood] ||
              currentTheme.colors.secondaryText
            }
          />
          <Text style={[styles.trendText, {color: currentTheme.colors.text}]}>
            {dominantMood.percentage}% of people are feeling {dominantMood.mood}
          </Text>
        </View>

        {/* Mood percentages */}
        <View style={styles.moodBars}>
          {moodTrends.map(trend => (
            <View key={trend.mood} style={styles.moodBarContainer}>
              <View style={styles.moodBarLabels}>
                <Icon
                  name={
                    trend.mood === 'happy'
                      ? 'emoticon'
                      : trend.mood === 'sad'
                      ? 'emoticon-sad'
                      : trend.mood === 'angry'
                      ? 'emoticon-angry'
                      : trend.mood === 'calm'
                      ? 'emoticon-cool'
                      : 'emoticon-excited'
                  }
                  size={16}
                  color={currentTheme.colors[trend.mood]}
                />
                <Text
                  style={[
                    styles.moodPercentage,
                    {color: currentTheme.colors.secondaryText},
                  ]}>
                  {trend.percentage}%
                </Text>
              </View>
              <View style={styles.moodBarBackground}>
                <View
                  style={[
                    styles.moodBarFill,
                    {
                      width: `${trend.percentage}%`,
                      backgroundColor: currentTheme.colors[trend.mood],
                    },
                  ]}
                />
              </View>
            </View>
          ))}
        </View>
      </Card>

      {/* Add Pulse FAB */}
      <Animated.View
        style={[styles.fabContainer, {transform: [{scale: fabAnim}]}]}>
        <TouchableOpacity
          style={[styles.fab, {backgroundColor: currentTheme.colors.primary}]}
          onPress={handleAddPulse}
          activeOpacity={0.8}>
          <Icon name="plus" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  filterBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    zIndex: 10,
  },
  filterButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  radiusButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  spacer: {
    flex: 1,
  },
  mapContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  mapPlaceholder: {
    fontSize: 16,
    opacity: 0.7,
  },
  pulseBubble: {
    position: 'absolute',
    // Random positions for demo purposes
    top: '30%',
    left: '40%',
  },
  trendCard: {
    position: 'absolute',
    top: 70,
    right: 16,
    width: '60%',
    padding: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  trendTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  trendDescription: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  trendText: {
    fontSize: 14,
    marginLeft: 6,
  },
  moodBars: {
    marginTop: 8,
  },
  moodBarContainer: {
    marginBottom: 6,
  },
  moodBarLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  moodPercentage: {
    fontSize: 12,
  },
  moodBarBackground: {
    height: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  moodBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default MapScreen;
