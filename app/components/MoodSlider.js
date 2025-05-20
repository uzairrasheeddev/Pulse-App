import React, {useState, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import ThemeContext from '../theme/ThemeContext';
import {lightTheme, darkTheme} from '../theme/theme';
import MoodEmoji from './MoodEmoji';

const {width} = Dimensions.get('window');

const moods = [
  {id: 'happy', label: 'Happy'},
  {id: 'excited', label: 'Excited'},
  {id: 'calm', label: 'Calm'},
  {id: 'neutral', label: 'Neutral'},
  {id: 'sad', label: 'Sad'},
  {id: 'angry', label: 'Angry'},
];

const MoodSlider = ({selectedMood, onSelectMood, style = {}}) => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const itemWidth = width / 4; // Show about 4 options at once

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.title, {color: currentTheme.colors.text}]}>
        How are you feeling?
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        decelerationRate="fast"
        snapToInterval={itemWidth}
        snapToAlignment="center">
        {moods.map(mood => (
          <TouchableOpacity
            key={mood.id}
            style={[
              styles.moodItem,
              {width: itemWidth},
              selectedMood === mood.id && styles.selectedMoodItem,
              selectedMood === mood.id && {
                borderColor:
                  currentTheme.colors[mood.id] || currentTheme.colors.primary,
              },
            ]}
            onPress={() => onSelectMood(mood.id)}
            activeOpacity={0.7}>
            <MoodEmoji mood={mood.id} size={40} showLabel={true} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  scrollContent: {
    paddingHorizontal: 8,
  },
  moodItem: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    marginHorizontal: 4,
  },
  selectedMoodItem: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
});

export default MoodSlider;
