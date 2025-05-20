import React, {useState, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ThemeContext from '../theme/ThemeContext';
import {lightTheme, darkTheme} from '../theme/theme';
import Card from '../components/Card';
import MoodEmoji from '../components/MoodEmoji';
import Button from '../components/Button';

const PulseDetailsScreen = ({route, navigation}) => {
  const {pulse} = route.params || {};
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const [reactions, setReactions] = useState({
    likes: pulse?.reactions?.likes || 0,
    hearts: pulse?.reactions?.hearts || 0,
    supports: pulse?.reactions?.supports || 0,
  });

  const [userReactions, setUserReactions] = useState({
    like: false,
    heart: false,
    support: false,
  });

  const formatTimestamp = timestamp => {
    if (!timestamp) return '';

    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    });
  };

  const handleReaction = type => {
    setUserReactions(prev => {
      const newState = {...prev};
      newState[type] = !prev[type];

      // Update reaction counts
      setReactions(prevCounts => {
        const newCounts = {...prevCounts};
        if (type === 'like') {
          newCounts.likes += newState[type] ? 1 : -1;
        } else if (type === 'heart') {
          newCounts.hearts += newState[type] ? 1 : -1;
        } else if (type === 'support') {
          newCounts.supports += newState[type] ? 1 : -1;
        }
        return newCounts;
      });

      return newState;
    });
  };

  const handleStartChat = () => {
    // In a real app, would initiate a chat or redirect to chat screen
    alert('Chat feature would open here');
  };

  if (!pulse) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          {backgroundColor: currentTheme.colors.background},
        ]}>
        <View style={styles.errorContainer}>
          <Icon
            name="alert-circle"
            size={48}
            color={currentTheme.colors.error}
          />
          <Text style={[styles.errorText, {color: currentTheme.colors.text}]}>
            Pulse not found
          </Text>
          <Button
            title="Go Back"
            onPress={() => navigation.goBack()}
            style={styles.errorButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        {backgroundColor: currentTheme.colors.background},
      ]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={styles.pulseCard} mood={pulse.mood}>
          <View style={styles.pulseHeader}>
            <View style={styles.userSection}>
              <View style={styles.userInfo}>
                <View
                  style={[
                    styles.avatar,
                    {backgroundColor: currentTheme.colors[pulse.mood] + '30'},
                  ]}>
                  <MoodEmoji mood={pulse.mood} size={24} />
                </View>
                <View>
                  <Text
                    style={[
                      styles.username,
                      {color: currentTheme.colors.text},
                    ]}>
                    {pulse.username}
                  </Text>
                  <Text
                    style={[
                      styles.timestamp,
                      {color: currentTheme.colors.secondaryText},
                    ]}>
                    {formatTimestamp(pulse.timestamp)}
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.moodBadge,
                  {backgroundColor: currentTheme.colors[pulse.mood] + '20'},
                ]}>
                <MoodEmoji mood={pulse.mood} size={16} />
                <Text
                  style={[
                    styles.moodText,
                    {color: currentTheme.colors[pulse.mood]},
                  ]}>
                  {pulse.mood.charAt(0).toUpperCase() + pulse.mood.slice(1)}
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.categoryBadge,
                {
                  backgroundColor:
                    pulse.category === 'share'
                      ? currentTheme.colors.happy + '20'
                      : pulse.category === 'vent'
                      ? currentTheme.colors.angry + '20'
                      : pulse.category === 'advice'
                      ? currentTheme.colors.sad + '20'
                      : pulse.category === 'inspire'
                      ? currentTheme.colors.excited + '20'
                      : currentTheme.colors.calm + '20',
                },
              ]}>
              <Icon
                name={
                  pulse.category === 'share'
                    ? 'share-variant'
                    : pulse.category === 'vent'
                    ? 'emoticon-angry'
                    : pulse.category === 'advice'
                    ? 'help-circle'
                    : pulse.category === 'inspire'
                    ? 'star'
                    : 'calendar'
                }
                size={14}
                color={
                  pulse.category === 'share'
                    ? currentTheme.colors.happy
                    : pulse.category === 'vent'
                    ? currentTheme.colors.angry
                    : pulse.category === 'advice'
                    ? currentTheme.colors.sad
                    : pulse.category === 'inspire'
                    ? currentTheme.colors.excited
                    : currentTheme.colors.calm
                }
              />
              <Text
                style={[
                  styles.categoryText,
                  {
                    color:
                      pulse.category === 'share'
                        ? currentTheme.colors.happy
                        : pulse.category === 'vent'
                        ? currentTheme.colors.angry
                        : pulse.category === 'advice'
                        ? currentTheme.colors.sad
                        : pulse.category === 'inspire'
                        ? currentTheme.colors.excited
                        : currentTheme.colors.calm,
                  },
                ]}>
                {pulse.category === 'share'
                  ? 'Sharing Story'
                  : pulse.category === 'vent'
                  ? 'Venting'
                  : pulse.category === 'advice'
                  ? 'Asking for Advice'
                  : pulse.category === 'inspire'
                  ? 'Inspiration'
                  : 'Event Planning'}
              </Text>
            </View>
          </View>

          <Text style={[styles.pulseText, {color: currentTheme.colors.text}]}>
            {pulse.text}
          </Text>

          {pulse.hasPhoto && (
            <View style={styles.mediaContainer}>
              <View
                style={[
                  styles.photoPlaceholder,
                  {backgroundColor: theme === 'dark' ? '#2A2A2A' : '#E5E5E5'},
                ]}>
                <Icon
                  name="image"
                  size={32}
                  color={currentTheme.colors.secondaryText}
                />
                <Text
                  style={{
                    color: currentTheme.colors.secondaryText,
                    marginTop: 8,
                  }}>
                  Photo Attachment
                </Text>
              </View>
            </View>
          )}

          {pulse.hasVoice && (
            <View
              style={[
                styles.voiceContainer,
                {backgroundColor: theme === 'dark' ? '#2A2A2A' : '#F5F5F5'},
              ]}>
              <Icon
                name="microphone"
                size={24}
                color={currentTheme.colors.angry}
              />
              <View
                style={[
                  styles.voiceWaveform,
                  {backgroundColor: currentTheme.colors.angry + '30'},
                ]}
              />
              <Text style={{color: currentTheme.colors.secondaryText}}>
                0:23
              </Text>
              <TouchableOpacity
                style={[
                  styles.playButton,
                  {backgroundColor: currentTheme.colors.angry},
                ]}>
                <Icon name="play" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.locationContainer}>
            <Icon
              name="map-marker"
              size={16}
              color={currentTheme.colors.secondaryText}
            />
            <Text
              style={[
                styles.locationText,
                {color: currentTheme.colors.secondaryText},
              ]}>
              2.3 km away • San Francisco, CA
            </Text>
          </View>

          <View
            style={[
              styles.divider,
              {backgroundColor: currentTheme.colors.border},
            ]}
          />

          <View style={styles.reactionsContainer}>
            <TouchableOpacity
              style={[
                styles.reactionButton,
                userReactions.like && {
                  backgroundColor: currentTheme.colors.happy + '20',
                },
              ]}
              onPress={() => handleReaction('like')}>
              <Icon
                name={userReactions.like ? 'thumb-up' : 'thumb-up-outline'}
                size={20}
                color={currentTheme.colors.happy}
              />
              <Text
                style={[
                  styles.reactionCount,
                  {
                    color: userReactions.like
                      ? currentTheme.colors.happy
                      : currentTheme.colors.secondaryText,
                  },
                ]}>
                {reactions.likes}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.reactionButton,
                userReactions.heart && {
                  backgroundColor: currentTheme.colors.angry + '20',
                },
              ]}
              onPress={() => handleReaction('heart')}>
              <Icon
                name={userReactions.heart ? 'heart' : 'heart-outline'}
                size={20}
                color={currentTheme.colors.angry}
              />
              <Text
                style={[
                  styles.reactionCount,
                  {
                    color: userReactions.heart
                      ? currentTheme.colors.angry
                      : currentTheme.colors.secondaryText,
                  },
                ]}>
                {reactions.hearts}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.reactionButton,
                userReactions.support && {
                  backgroundColor: currentTheme.colors.calm + '20',
                },
              ]}
              onPress={() => handleReaction('support')}>
              <Icon
                name={
                  userReactions.support ? 'hand-heart' : 'hand-heart-outline'
                }
                size={20}
                color={currentTheme.colors.calm}
              />
              <Text
                style={[
                  styles.reactionCount,
                  {
                    color: userReactions.support
                      ? currentTheme.colors.calm
                      : currentTheme.colors.secondaryText,
                  },
                ]}>
                {reactions.supports}
              </Text>
            </TouchableOpacity>
          </View>
        </Card>

        <View style={styles.actionButtons}>
          <Button
            title="Send Message"
            icon={
              <Icon
                name="message-text"
                size={18}
                color="#FFFFFF"
                style={styles.buttonIcon}
              />
            }
            onPress={handleStartChat}
            style={styles.chatButton}
          />

          <TouchableOpacity
            style={[
              styles.reportButton,
              {borderColor: currentTheme.colors.border},
            ]}>
            <Icon name="flag" size={16} color={currentTheme.colors.error} />
            <Text
              style={[styles.reportText, {color: currentTheme.colors.error}]}>
              Report
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.suggestionsContainer}>
          <Text
            style={[
              styles.suggestionsTitle,
              {color: currentTheme.colors.text},
            ]}>
            Similar Pulses Nearby
          </Text>

          <View style={styles.suggestionsList}>
            {/* This would be a list of similar pulses */}
            <Text
              style={[
                styles.noSuggestions,
                {color: currentTheme.colors.secondaryText},
              ]}>
              No similar pulses found nearby
            </Text>
          </View>
        </View>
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
  pulseCard: {
    padding: 16,
  },
  pulseHeader: {
    marginBottom: 16,
  },
  userSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  username: {
    fontSize: 16,
    fontWeight: '600',
  },
  timestamp: {
    fontSize: 12,
    marginTop: 2,
  },
  moodBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
  },
  moodText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  pulseText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  mediaContainer: {
    marginBottom: 16,
    alignItems: 'center',
  },
  photoPlaceholder: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  voiceWaveform: {
    height: 30,
    flex: 1,
    borderRadius: 4,
    marginHorizontal: 10,
  },
  playButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 12,
    marginLeft: 4,
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  reactionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  reactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  reactionCount: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  actionButtons: {
    marginTop: 20,
    marginBottom: 24,
  },
  chatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginBottom: 12,
  },
  buttonIcon: {
    marginRight: 8,
  },
  reportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 8,
  },
  reportText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  suggestionsContainer: {
    marginBottom: 20,
  },
  suggestionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  suggestionsList: {
    minHeight: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noSuggestions: {
    fontSize: 14,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 16,
  },
  errorButton: {
    marginTop: 16,
    width: 120,
  },
});

export default PulseDetailsScreen;
