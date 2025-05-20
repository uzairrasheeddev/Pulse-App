import React, {useState, useContext} from 'react';
import {View, Text, StyleSheet, SafeAreaView, Image} from 'react-native';
import ThemeContext from '../../theme/ThemeContext';
import {lightTheme, darkTheme} from '../../theme/theme';
import Button from '../../components/Button';
import MoodSlider from '../../components/MoodSlider';

const MoodQuestionScreen = ({navigation}) => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
  const [selectedMood, setSelectedMood] = useState(null);

  const handleContinue = () => {
    navigation.navigate('Permissions');
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {backgroundColor: currentTheme.colors.background},
      ]}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, {color: currentTheme.colors.text}]}>
            How are you feeling today?
          </Text>
          <Text
            style={[
              styles.subtitle,
              {color: currentTheme.colors.secondaryText},
            ]}>
            Pulse helps you connect with people based on emotions. Let's start
            by sharing yours!
          </Text>
        </View>

        <View style={styles.moodContainer}>
          <MoodSlider
            selectedMood={selectedMood}
            onSelectMood={setSelectedMood}
            style={styles.moodSlider}
          />

          {selectedMood && (
            <View
              style={[
                styles.moodFeedback,
                {backgroundColor: currentTheme.colors[selectedMood] + '20'},
              ]}>
              <Text
                style={[
                  styles.moodFeedbackText,
                  {color: currentTheme.colors[selectedMood]},
                ]}>
                {selectedMood === 'happy' &&
                  "That's great! Sharing positive vibes helps others too."}{' '}
                {selectedMood === 'sad' &&
                  "It's okay to feel down. Connecting might help you feel better."}
                {selectedMood === 'angry' &&
                  'Take a deep breath. Expressing feelings can help release tension.'}
                {selectedMood === 'calm' &&
                  'Peaceful energy is wonderful to share with others around you.'}
                {selectedMood === 'excited' &&
                  'Channel that energy! Maybe someone nearby shares your excitement.'}
                {selectedMood === 'neutral' &&
                  'Sometimes a steady mood is just what we need.'}
              </Text>
            </View>
          )}

          {/* Illustration */}
          <View style={styles.illustration}>
            <View
              style={[
                styles.illustrationPlaceholder,
                {backgroundColor: theme === 'dark' ? '#1E1E1E' : '#F5F5F5'},
              ]}>
              <Text style={{color: currentTheme.colors.secondaryText}}>
                Mood Illustration
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={!selectedMood}
          style={styles.button}
        />
        <Button
          title="Skip for now"
          onPress={handleContinue}
          type="text"
          style={styles.skipButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
  moodContainer: {
    alignItems: 'center',
    flex: 1,
  },
  moodSlider: {
    width: '100%',
  },
  moodFeedback: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    width: '100%',
  },
  moodFeedbackText: {
    fontSize: 15,
    textAlign: 'center',
    fontWeight: '500',
  },
  illustration: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  illustrationPlaceholder: {
    width: 200,
    height: 200,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    padding: 24,
    paddingBottom: 36,
  },
  button: {
    paddingVertical: 14,
    marginBottom: 8,
  },
  skipButton: {
    marginTop: 4,
  },
});

export default MoodQuestionScreen;
