import React, {useState, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ThemeContext from '../theme/ThemeContext';
import {lightTheme, darkTheme} from '../theme/theme';
import Card from '../components/Card';
import MoodEmoji from '../components/MoodEmoji';

// Mock data
const mockPulses = [
  {
    id: '1',
    mood: 'happy',
    text: 'Just got a promotion at work! So excited to start this new chapter!',
    timestamp: new Date(Date.now() - 1800000),
    category: 'share',
    hasVoice: false,
    hasPhoto: false,
    username: 'Alex',
    reactions: {likes: 12, hearts: 5, supports: 3},
  },
  {
    id: '2',
    mood: 'sad',
    text: 'Feeling a bit down today. Anyone else struggling with the rainy weather?',
    timestamp: new Date(Date.now() - 3600000),
    category: 'vent',
    hasVoice: true,
    hasPhoto: false,
    username: 'Jamie',
    reactions: {likes: 3, hearts: 0, supports: 8},
  },
  {
    id: '3',
    mood: 'calm',
    text: 'Found a beautiful park nearby for meditation. The morning silence is so peaceful.',
    timestamp: new Date(Date.now() - 7200000),
    category: 'share',
    hasVoice: false,
    hasPhoto: true,
    username: 'Taylor',
    reactions: {likes: 15, hearts: 7, supports: 2},
  },
  {
    id: '4',
    mood: 'angry',
    text: "Someone hit my car in the parking lot and didn't leave a note! So frustrated right now.",
    timestamp: new Date(Date.now() - 10800000),
    category: 'vent',
    hasVoice: false,
    hasPhoto: false,
    username: 'Jordan',
    reactions: {likes: 0, hearts: 0, supports: 14},
  },
  {
    id: '5',
    mood: 'excited',
    text: "Anyone interested in joining a community cleanup this weekend? I'm organizing one at Riverside Park!",
    timestamp: new Date(Date.now() - 14400000),
    category: 'event',
    hasVoice: false,
    hasPhoto: true,
    username: 'Riley',
    reactions: {likes: 22, hearts: 8, supports: 10},
  },
];

const categories = [
  {id: 'all', label: 'All', icon: 'view-dashboard'},
  {id: 'share', label: 'Stories', icon: 'share-variant'},
  {id: 'vent', label: 'Venting', icon: 'emoticon-angry'},
  {id: 'advice', label: 'Advice', icon: 'help-circle'},
  {id: 'inspire', label: 'Inspire', icon: 'star'},
  {id: 'event', label: 'Events', icon: 'calendar'},
];

const {width} = Dimensions.get('window');

const FeedScreen = ({navigation}) => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const [selectedCategory, setSelectedCategory] = useState('all');

  const formatTimestamp = timestamp => {
    const now = new Date();
    const diffMs = now - timestamp;
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 60) {
      return `${diffMins}m ago`;
    } else if (diffMins < 1440) {
      return `${Math.floor(diffMins / 60)}h ago`;
    } else {
      return `${Math.floor(diffMins / 1440)}d ago`;
    }
  };

  const filteredPulses =
    selectedCategory === 'all'
      ? mockPulses
      : mockPulses.filter(pulse => pulse.category === selectedCategory);

  const renderPulseCard = ({item}) => (
    <Card
      style={styles.pulseCard}
      mood={item.mood}
      onPress={() => navigation.navigate('PulseDetails', {pulse: item})}>
      <View style={styles.pulseHeader}>
        <View style={styles.userInfo}>
          <MoodEmoji mood={item.mood} size={24} />
          <Text style={[styles.username, {color: currentTheme.colors.text}]}>
            {item.username}
          </Text>
          <Text
            style={[
              styles.timestamp,
              {color: currentTheme.colors.secondaryText},
            ]}>
            {formatTimestamp(item.timestamp)}
          </Text>
        </View>

        <View
          style={[
            styles.categoryBadge,
            {
              backgroundColor:
                item.category === 'share'
                  ? currentTheme.colors.happy + '20'
                  : item.category === 'vent'
                  ? currentTheme.colors.angry + '20'
                  : item.category === 'advice'
                  ? currentTheme.colors.sad + '20'
                  : item.category === 'inspire'
                  ? currentTheme.colors.excited + '20'
                  : currentTheme.colors.calm + '20',
            },
          ]}>
          <Icon
            name={
              item.category === 'share'
                ? 'share-variant'
                : item.category === 'vent'
                ? 'emoticon-angry'
                : item.category === 'advice'
                ? 'help-circle'
                : item.category === 'inspire'
                ? 'star'
                : 'calendar'
            }
            size={12}
            color={
              item.category === 'share'
                ? currentTheme.colors.happy
                : item.category === 'vent'
                ? currentTheme.colors.angry
                : item.category === 'advice'
                ? currentTheme.colors.sad
                : item.category === 'inspire'
                ? currentTheme.colors.excited
                : currentTheme.colors.calm
            }
          />
          <Text
            style={[
              styles.categoryText,
              {
                color:
                  item.category === 'share'
                    ? currentTheme.colors.happy
                    : item.category === 'vent'
                    ? currentTheme.colors.angry
                    : item.category === 'advice'
                    ? currentTheme.colors.sad
                    : item.category === 'inspire'
                    ? currentTheme.colors.excited
                    : currentTheme.colors.calm,
              },
            ]}>
            {item.category === 'share'
              ? 'Story'
              : item.category === 'vent'
              ? 'Venting'
              : item.category === 'advice'
              ? 'Advice'
              : item.category === 'inspire'
              ? 'Inspire'
              : 'Event'}
          </Text>
        </View>
      </View>

      <Text style={[styles.pulseText, {color: currentTheme.colors.text}]}>
        {item.text}
      </Text>

      <View style={styles.pulseFooter}>
        <View style={styles.mediaIcons}>
          {item.hasVoice && (
            <Icon
              name="microphone"
              size={16}
              color={currentTheme.colors.angry}
              style={styles.mediaIcon}
            />
          )}
          {item.hasPhoto && (
            <Icon
              name="image"
              size={16}
              color={currentTheme.colors.sad}
              style={styles.mediaIcon}
            />
          )}
        </View>

        <View style={styles.reactions}>
          <View style={styles.reaction}>
            <Icon name="thumb-up" size={16} color={currentTheme.colors.happy} />
            <Text
              style={[
                styles.reactionCount,
                {color: currentTheme.colors.secondaryText},
              ]}>
              {item.reactions.likes}
            </Text>
          </View>

          <View style={styles.reaction}>
            <Icon name="heart" size={16} color={currentTheme.colors.angry} />
            <Text
              style={[
                styles.reactionCount,
                {color: currentTheme.colors.secondaryText},
              ]}>
              {item.reactions.hearts}
            </Text>
          </View>

          <View style={styles.reaction}>
            <Icon
              name="hand-heart"
              size={16}
              color={currentTheme.colors.calm}
            />
            <Text
              style={[
                styles.reactionCount,
                {color: currentTheme.colors.secondaryText},
              ]}>
              {item.reactions.supports}
            </Text>
          </View>
        </View>
      </View>
    </Card>
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        {backgroundColor: currentTheme.colors.background},
      ]}>
      {/* Category Filter */}
      <View
        style={[
          styles.categoriesContainer,
          {backgroundColor: currentTheme.colors.card},
        ]}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <TouchableOpacity
              style={[
                styles.categoryButton,
                selectedCategory === item.id && styles.selectedCategory,
                selectedCategory === item.id && {
                  backgroundColor:
                    item.id === 'share'
                      ? currentTheme.colors.happy + '20'
                      : item.id === 'vent'
                      ? currentTheme.colors.angry + '20'
                      : item.id === 'advice'
                      ? currentTheme.colors.sad + '20'
                      : item.id === 'inspire'
                      ? currentTheme.colors.excited + '20'
                      : item.id === 'event'
                      ? currentTheme.colors.calm + '20'
                      : currentTheme.colors.primary + '20',
                },
              ]}
              onPress={() => setSelectedCategory(item.id)}>
              <Icon
                name={item.icon}
                size={18}
                color={
                  selectedCategory === item.id
                    ? item.id === 'share'
                      ? currentTheme.colors.happy
                      : item.id === 'vent'
                      ? currentTheme.colors.angry
                      : item.id === 'advice'
                      ? currentTheme.colors.sad
                      : item.id === 'inspire'
                      ? currentTheme.colors.excited
                      : item.id === 'event'
                      ? currentTheme.colors.calm
                      : currentTheme.colors.primary
                    : currentTheme.colors.secondaryText
                }
                style={styles.categoryIcon}
              />
              <Text
                style={[
                  styles.categoryButtonText,
                  {
                    color:
                      selectedCategory === item.id
                        ? item.id === 'share'
                          ? currentTheme.colors.happy
                          : item.id === 'vent'
                          ? currentTheme.colors.angry
                          : item.id === 'advice'
                          ? currentTheme.colors.sad
                          : item.id === 'inspire'
                          ? currentTheme.colors.excited
                          : item.id === 'event'
                          ? currentTheme.colors.calm
                          : currentTheme.colors.primary
                        : currentTheme.colors.secondaryText,
                  },
                ]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Pulses List */}
      <FlatList
        data={filteredPulses}
        keyExtractor={item => item.id}
        renderItem={renderPulseCard}
        contentContainerStyle={styles.pulsesList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon
              name="emoticon-sad"
              size={48}
              color={currentTheme.colors.secondaryText}
              style={styles.emptyIcon}
            />
            <Text
              style={[
                styles.emptyText,
                {color: currentTheme.colors.secondaryText},
              ]}>
              No pulses in this category yet
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  categoriesContainer: {
    paddingVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  categoriesList: {
    paddingHorizontal: 16,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 8,
  },
  selectedCategory: {
    borderWidth: 0,
  },
  categoryIcon: {
    marginRight: 4,
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  pulsesList: {
    padding: 16,
  },
  pulseCard: {
    marginBottom: 12,
    padding: 12,
  },
  pulseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    fontWeight: '600',
    marginLeft: 6,
    marginRight: 8,
  },
  timestamp: {
    fontSize: 12,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 4,
  },
  pulseText: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
  },
  pulseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mediaIcons: {
    flexDirection: 'row',
  },
  mediaIcon: {
    marginRight: 8,
  },
  reactions: {
    flexDirection: 'row',
  },
  reaction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  reactionCount: {
    fontSize: 12,
    marginLeft: 3,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyIcon: {
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
  },
});

export default FeedScreen;
