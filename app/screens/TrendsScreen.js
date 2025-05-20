import React, {useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ThemeContext from '../theme/ThemeContext';
import {lightTheme, darkTheme} from '../theme/theme';
import Card from '../components/Card';

const {width} = Dimensions.get('window');

// Mock data for trends
const trendData = {
  todayMoods: [
    {mood: 'happy', percentage: 35},
    {mood: 'excited', percentage: 15},
    {mood: 'calm', percentage: 20},
    {mood: 'sad', percentage: 10},
    {mood: 'angry', percentage: 8},
    {mood: 'neutral', percentage: 12},
  ],
  lastWeek: [
    {day: 'Mon', happy: 30, sad: 15, angry: 10, calm: 25, excited: 20},
    {day: 'Tue', happy: 35, sad: 10, angry: 5, calm: 30, excited: 20},
    {day: 'Wed', happy: 25, sad: 20, angry: 15, calm: 25, excited: 15},
    {day: 'Thu', happy: 30, sad: 15, angry: 10, calm: 25, excited: 20},
    {day: 'Fri', happy: 40, sad: 10, angry: 5, calm: 20, excited: 25},
    {day: 'Sat', happy: 45, sad: 5, angry: 5, calm: 15, excited: 30},
    {day: 'Sun', happy: 35, sad: 10, angry: 8, calm: 22, excited: 25},
  ],
  hotspots: [
    {location: 'Downtown Park', mood: 'happy', count: 42},
    {location: 'University Campus', mood: 'excited', count: 38},
    {location: 'Central Station', mood: 'neutral', count: 26},
    {location: 'Business District', mood: 'calm', count: 24},
    {location: 'Shopping Mall', mood: 'happy', count: 22},
  ],
};

const TrendsScreen = () => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const renderMoodBar = (mood, percentage) => {
    const moodColor =
      mood === 'happy'
        ? currentTheme.colors.happy
        : mood === 'sad'
        ? currentTheme.colors.sad
        : mood === 'angry'
        ? currentTheme.colors.angry
        : mood === 'calm'
        ? currentTheme.colors.calm
        : mood === 'excited'
        ? currentTheme.colors.excited
        : '#9E9E9E';

    const iconName =
      mood === 'happy'
        ? 'emoticon'
        : mood === 'sad'
        ? 'emoticon-sad'
        : mood === 'angry'
        ? 'emoticon-angry'
        : mood === 'calm'
        ? 'emoticon-cool'
        : mood === 'excited'
        ? 'emoticon-excited'
        : 'emoticon-neutral';

    return (
      <View key={mood} style={styles.moodBarContainer}>
        <View style={styles.moodBarHeader}>
          <View style={styles.moodLabel}>
            <Icon name={iconName} size={18} color={moodColor} />
            <Text style={[styles.moodText, {color: currentTheme.colors.text}]}>
              {mood.charAt(0).toUpperCase() + mood.slice(1)}
            </Text>
          </View>
          <Text
            style={[
              styles.percentageText,
              {color: currentTheme.colors.secondaryText},
            ]}>
            {percentage}%
          </Text>
        </View>
        <View
          style={[
            styles.moodBarBackground,
            {backgroundColor: currentTheme.colors.border + '50'},
          ]}>
          <View
            style={[
              styles.moodBarFill,
              {
                width: `${percentage}%`,
                backgroundColor: moodColor,
              },
            ]}
          />
        </View>
      </View>
    );
  };

  // For a real implementation, this would be an actual chart component
  const renderWeeklyChart = () => {
    return (
      <View
        style={[
          styles.chartPlaceholder,
          {backgroundColor: theme === 'dark' ? '#1E1E1E' : '#F5F5F5'},
        ]}>
        <Icon
          name="chart-line"
          size={40}
          color={currentTheme.colors.secondaryText}
        />
        <Text
          style={[
            styles.chartText,
            {color: currentTheme.colors.secondaryText},
          ]}>
          Weekly Emotion Chart
        </Text>
        <Text
          style={[
            styles.chartSubtext,
            {color: currentTheme.colors.secondaryText},
          ]}>
          (This would be a real chart in a production app)
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {backgroundColor: currentTheme.colors.background},
      ]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, {color: currentTheme.colors.text}]}>
            Mood Trends
          </Text>
          <Text
            style={[
              styles.headerSubtitle,
              {color: currentTheme.colors.secondaryText},
            ]}>
            See how people around you are feeling
          </Text>
        </View>

        {/* Today's Mood Distribution */}
        <Card style={styles.sectionCard}>
          <Text
            style={[styles.sectionTitle, {color: currentTheme.colors.text}]}>
            Today's Mood Distribution
          </Text>
          <View style={styles.moodBars}>
            {trendData.todayMoods.map(item =>
              renderMoodBar(item.mood, item.percentage),
            )}
          </View>
          <View style={styles.insightContainer}>
            <Icon
              name="lightbulb-on"
              size={20}
              color={currentTheme.colors.excited}
            />
            <Text
              style={[styles.insightText, {color: currentTheme.colors.text}]}>
              Most people in your area are feeling happy today! It's a good day
              to connect with others.
            </Text>
          </View>
        </Card>

        {/* Weekly Trends */}
        <Card style={styles.sectionCard}>
          <Text
            style={[styles.sectionTitle, {color: currentTheme.colors.text}]}>
            Weekly Mood Trends
          </Text>
          {renderWeeklyChart()}
          <View style={styles.insightContainer}>
            <Icon
              name="trending-up"
              size={20}
              color={currentTheme.colors.happy}
            />
            <Text
              style={[styles.insightText, {color: currentTheme.colors.text}]}>
              Happiness has increased by 15% over the past week in your area.
            </Text>
          </View>
        </Card>

        {/* Mood Hotspots */}
        <Card style={styles.sectionCard}>
          <Text
            style={[styles.sectionTitle, {color: currentTheme.colors.text}]}>
            Mood Hotspots Nearby
          </Text>
          <View style={styles.hotspotsList}>
            {trendData.hotspots.map((hotspot, index) => (
              <View
                key={index}
                style={[
                  styles.hotspotItem,
                  index < trendData.hotspots.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: currentTheme.colors.border,
                  },
                ]}>
                <View style={styles.hotspotInfo}>
                  <Text
                    style={[
                      styles.hotspotName,
                      {color: currentTheme.colors.text},
                    ]}>
                    {hotspot.location}
                  </Text>
                  <View style={styles.hotspotMood}>
                    <Icon
                      name={
                        hotspot.mood === 'happy'
                          ? 'emoticon'
                          : hotspot.mood === 'sad'
                          ? 'emoticon-sad'
                          : hotspot.mood === 'angry'
                          ? 'emoticon-angry'
                          : hotspot.mood === 'calm'
                          ? 'emoticon-cool'
                          : hotspot.mood === 'excited'
                          ? 'emoticon-excited'
                          : 'emoticon-neutral'
                      }
                      size={16}
                      color={
                        hotspot.mood === 'happy'
                          ? currentTheme.colors.happy
                          : hotspot.mood === 'sad'
                          ? currentTheme.colors.sad
                          : hotspot.mood === 'angry'
                          ? currentTheme.colors.angry
                          : hotspot.mood === 'calm'
                          ? currentTheme.colors.calm
                          : hotspot.mood === 'excited'
                          ? currentTheme.colors.excited
                          : '#9E9E9E'
                      }
                    />
                    <Text
                      style={[
                        styles.hotspotMoodText,
                        {
                          color:
                            hotspot.mood === 'happy'
                              ? currentTheme.colors.happy
                              : hotspot.mood === 'sad'
                              ? currentTheme.colors.sad
                              : hotspot.mood === 'angry'
                              ? currentTheme.colors.angry
                              : hotspot.mood === 'calm'
                              ? currentTheme.colors.calm
                              : hotspot.mood === 'excited'
                              ? currentTheme.colors.excited
                              : currentTheme.colors.secondaryText,
                        },
                      ]}>
                      {hotspot.mood.charAt(0).toUpperCase() +
                        hotspot.mood.slice(1)}
                    </Text>
                  </View>
                </View>
                <Text
                  style={[
                    styles.hotspotCount,
                    {color: currentTheme.colors.secondaryText},
                  ]}>
                  {hotspot.count} people
                </Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Disclaimer */}
        <Text
          style={[
            styles.disclaimer,
            {color: currentTheme.colors.secondaryText},
          ]}>
          Trend data is anonymized and refreshed every hour. Location data is
          approximated to protect privacy.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
  },
  sectionCard: {
    marginBottom: 20,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  moodBars: {
    marginBottom: 16,
  },
  moodBarContainer: {
    marginBottom: 12,
  },
  moodBarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  moodLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moodText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  percentageText: {
    fontSize: 14,
    fontWeight: '500',
  },
  moodBarBackground: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  moodBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  chartPlaceholder: {
    height: 200,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  chartText: {
    fontSize: 16,
    fontWeight: '500',
    marginTop: 8,
  },
  chartSubtext: {
    fontSize: 12,
    marginTop: 4,
    fontStyle: 'italic',
  },
  insightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
  },
  insightText: {
    fontSize: 14,
    marginLeft: 8,
    flex: 1,
  },
  hotspotsList: {
    marginBottom: 8,
  },
  hotspotItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  hotspotInfo: {
    flex: 1,
  },
  hotspotName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  hotspotMood: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hotspotMoodText: {
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '500',
  },
  hotspotCount: {
    fontSize: 14,
    fontWeight: '500',
  },
  disclaimer: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
  },
});

export default TrendsScreen;
