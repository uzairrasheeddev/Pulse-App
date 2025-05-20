import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const moodConfig = {
  happy: {
    icon: 'emoticon',
    color: '#FFD93D', // Yellow
    label: 'Happy',
  },
  sad: {
    icon: 'emoticon-sad',
    color: '#4A90E2', // Blue
    label: 'Sad',
  },
  angry: {
    icon: 'emoticon-angry',
    color: '#E94E4E', // Red
    label: 'Angry',
  },
  calm: {
    icon: 'emoticon-cool',
    color: '#4CAF50', // Green
    label: 'Calm',
  },
  excited: {
    icon: 'emoticon-excited',
    color: '#FF7F50', // Coral/orange
    label: 'Excited',
  },
  neutral: {
    icon: 'emoticon-neutral',
    color: '#9E9E9E', // Gray
    label: 'Neutral',
  },
};

const MoodEmoji = ({mood, size = 24, showLabel = false, style}) => {
  const moodData = moodConfig[mood] || moodConfig.neutral;

  return (
    <View style={[styles.container, style]}>
      <Icon name={moodData.icon} size={size} color={moodData.color} />
      {showLabel && (
        <Text style={[styles.label, {color: moodData.color}]}>
          {moodData.label}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '600',
  },
});

export default MoodEmoji;
