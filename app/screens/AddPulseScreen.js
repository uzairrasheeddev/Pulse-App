import React, {useState, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ThemeContext from '../theme/ThemeContext';
import {lightTheme, darkTheme} from '../theme/theme';
import MoodSlider from '../components/MoodSlider';
import Button from '../components/Button';
import MoodEmoji from '../components/MoodEmoji';

const AddPulseScreen = ({navigation}) => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const [selectedMood, setSelectedMood] = useState(null);
  const [text, setText] = useState('');
  const [hasVoice, setHasVoice] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [category, setCategory] = useState('share'); // share, vent, advice, inspire, event

  const handleSelectMood = mood => {
    setSelectedMood(mood);
  };

  const handleRecordVoice = () => {
    // Toggle recording state
    if (isRecording) {
      setIsRecording(false);
      setHasVoice(true);
    } else {
      setIsRecording(true);
    }
  };

  const handleTakePhoto = () => {
    // In a real app, would open camera or photo picker
    setHasPhoto(true);
  };

  const handlePost = () => {
    // In a real app, would save to database
    navigation.goBack();
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {backgroundColor: currentTheme.colors.background},
      ]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Mood Slider */}
          <MoodSlider
            selectedMood={selectedMood}
            onSelectMood={handleSelectMood}
          />

          {/* Categories */}
          <View style={styles.categories}>
            <Text
              style={[styles.sectionTitle, {color: currentTheme.colors.text}]}>
              What would you like to do?
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryScrollContent}>
              <TouchableOpacity
                style={[
                  styles.categoryOption,
                  category === 'share' && styles.categorySelected,
                  category === 'share' && {
                    borderColor: currentTheme.colors.happy,
                  },
                ]}
                onPress={() => setCategory('share')}>
                <Icon
                  name="share-variant"
                  size={22}
                  color={
                    category === 'share'
                      ? currentTheme.colors.happy
                      : currentTheme.colors.secondaryText
                  }
                />
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color:
                        category === 'share'
                          ? currentTheme.colors.happy
                          : currentTheme.colors.secondaryText,
                    },
                  ]}>
                  Share Story
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.categoryOption,
                  category === 'vent' && styles.categorySelected,
                  category === 'vent' && {
                    borderColor: currentTheme.colors.angry,
                  },
                ]}
                onPress={() => setCategory('vent')}>
                <Icon
                  name="emoticon-angry"
                  size={22}
                  color={
                    category === 'vent'
                      ? currentTheme.colors.angry
                      : currentTheme.colors.secondaryText
                  }
                />
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color:
                        category === 'vent'
                          ? currentTheme.colors.angry
                          : currentTheme.colors.secondaryText,
                    },
                  ]}>
                  Vent
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.categoryOption,
                  category === 'advice' && styles.categorySelected,
                  category === 'advice' && {
                    borderColor: currentTheme.colors.sad,
                  },
                ]}
                onPress={() => setCategory('advice')}>
                <Icon
                  name="help-circle"
                  size={22}
                  color={
                    category === 'advice'
                      ? currentTheme.colors.sad
                      : currentTheme.colors.secondaryText
                  }
                />
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color:
                        category === 'advice'
                          ? currentTheme.colors.sad
                          : currentTheme.colors.secondaryText,
                    },
                  ]}>
                  Ask for Advice
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.categoryOption,
                  category === 'inspire' && styles.categorySelected,
                  category === 'inspire' && {
                    borderColor: currentTheme.colors.excited,
                  },
                ]}
                onPress={() => setCategory('inspire')}>
                <Icon
                  name="star"
                  size={22}
                  color={
                    category === 'inspire'
                      ? currentTheme.colors.excited
                      : currentTheme.colors.secondaryText
                  }
                />
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color:
                        category === 'inspire'
                          ? currentTheme.colors.excited
                          : currentTheme.colors.secondaryText,
                    },
                  ]}>
                  Inspire
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.categoryOption,
                  category === 'event' && styles.categorySelected,
                  category === 'event' && {
                    borderColor: currentTheme.colors.calm,
                  },
                ]}
                onPress={() => setCategory('event')}>
                <Icon
                  name="calendar"
                  size={22}
                  color={
                    category === 'event'
                      ? currentTheme.colors.calm
                      : currentTheme.colors.secondaryText
                  }
                />
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color:
                        category === 'event'
                          ? currentTheme.colors.calm
                          : currentTheme.colors.secondaryText,
                    },
                  ]}>
                  Event Planning
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>

          {/* Text Input */}
          <View style={styles.textInputContainer}>
            <TextInput
              style={[
                styles.textInput,
                {
                  backgroundColor: currentTheme.colors.card,
                  color: currentTheme.colors.text,
                  borderColor: currentTheme.colors.border,
                },
              ]}
              placeholder="What's on your mind? (optional)"
              placeholderTextColor={currentTheme.colors.secondaryText}
              multiline
              value={text}
              onChangeText={setText}
              maxLength={300}
            />
            <Text
              style={[
                styles.charCount,
                {color: currentTheme.colors.secondaryText},
              ]}>
              {text.length}/300
            </Text>
          </View>

          {/* Media Options */}
          <View style={styles.mediaOptions}>
            {/* Voice Note Button */}
            <TouchableOpacity
              style={[
                styles.mediaButton,
                {
                  backgroundColor:
                    hasVoice || isRecording
                      ? 'rgba(233, 78, 78, 0.1)'
                      : currentTheme.colors.card,
                  borderColor:
                    hasVoice || isRecording
                      ? currentTheme.colors.angry
                      : currentTheme.colors.border,
                },
              ]}
              onPress={handleRecordVoice}>
              <Icon
                name={
                  isRecording
                    ? 'microphone'
                    : hasVoice
                    ? 'microphone-check'
                    : 'microphone-outline'
                }
                size={24}
                color={
                  hasVoice || isRecording
                    ? currentTheme.colors.angry
                    : currentTheme.colors.secondaryText
                }
              />
              <Text
                style={[
                  styles.mediaButtonText,
                  {
                    color:
                      hasVoice || isRecording
                        ? currentTheme.colors.angry
                        : currentTheme.colors.secondaryText,
                  },
                ]}>
                {isRecording
                  ? 'Stop Recording'
                  : hasVoice
                  ? 'Voice Added'
                  : 'Add Voice'}
              </Text>
            </TouchableOpacity>

            {/* Photo Button */}
            <TouchableOpacity
              style={[
                styles.mediaButton,
                {
                  backgroundColor: hasPhoto
                    ? 'rgba(74, 144, 226, 0.1)'
                    : currentTheme.colors.card,
                  borderColor: hasPhoto
                    ? currentTheme.colors.sad
                    : currentTheme.colors.border,
                },
              ]}
              onPress={handleTakePhoto}>
              <Icon
                name={hasPhoto ? 'image-check' : 'image-outline'}
                size={24}
                color={
                  hasPhoto
                    ? currentTheme.colors.sad
                    : currentTheme.colors.secondaryText
                }
              />
              <Text
                style={[
                  styles.mediaButtonText,
                  {
                    color: hasPhoto
                      ? currentTheme.colors.sad
                      : currentTheme.colors.secondaryText,
                  },
                ]}>
                {hasPhoto ? 'Photo Added' : 'Add Photo'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Location Tag - In a real app, would get from device */}
          <View
            style={[
              styles.locationTag,
              {borderColor: currentTheme.colors.border},
            ]}>
            <Icon
              name="map-marker"
              size={22}
              color={currentTheme.colors.primary}
            />
            <Text
              style={[styles.locationText, {color: currentTheme.colors.text}]}>
              Current Location
            </Text>
            <TouchableOpacity>
              <Text
                style={[
                  styles.changeLocationText,
                  {color: currentTheme.colors.primary},
                ]}>
                Change
              </Text>
            </TouchableOpacity>
          </View>

          {/* Post Button */}
          <Button
            title="Post Pulse"
            onPress={handlePost}
            disabled={!selectedMood}
            style={styles.postButton}
          />

          {/* Help text */}
          <Text
            style={[
              styles.helpText,
              {color: currentTheme.colors.secondaryText},
            ]}>
            Your pulse will be visible to people nearby for 24 hours
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  categories: {
    marginVertical: 16,
  },
  categoryScrollContent: {
    paddingRight: 16,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    marginRight: 10,
  },
  categorySelected: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  categoryText: {
    marginLeft: 6,
    fontWeight: '500',
  },
  textInputContainer: {
    marginVertical: 16,
  },
  textInput: {
    minHeight: 100,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  mediaOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
  },
  mediaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48%',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  mediaButtonText: {
    marginLeft: 8,
    fontWeight: '500',
  },
  locationTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginVertical: 16,
  },
  locationText: {
    flex: 1,
    marginLeft: 8,
  },
  changeLocationText: {
    fontWeight: '600',
  },
  postButton: {
    marginVertical: 16,
  },
  helpText: {
    textAlign: 'center',
    fontSize: 13,
    marginBottom: 20,
  },
});

export default AddPulseScreen;
