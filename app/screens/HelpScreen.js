import React, {useState, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ThemeContext from '../theme/ThemeContext';
import {lightTheme, darkTheme} from '../theme/theme';
import Card from '../components/Card';
import Button from '../components/Button';
import MoodEmoji from '../components/MoodEmoji';

// Mock data for help requests and offers
const helpData = {
  requests: [
    {
      id: '1',
      type: 'emotional',
      title: 'Need someone to talk to',
      description:
        'Going through a tough breakup and could use a friendly ear.',
      username: 'Alex',
      mood: 'sad',
      timestamp: new Date(Date.now() - 3600000),
      distance: 1.2,
    },
    {
      id: '2',
      type: 'practical',
      title: 'Help moving furniture',
      description: 'Need help moving a couch to my new apartment this weekend.',
      username: 'Sam',
      mood: 'neutral',
      timestamp: new Date(Date.now() - 7200000),
      distance: 0.8,
    },
    {
      id: '3',
      type: 'emotional',
      title: 'Anxiety about job interview',
      description:
        'Have an important interview tomorrow and feeling very anxious.',
      username: 'Jamie',
      mood: 'excited',
      timestamp: new Date(Date.now() - 10800000),
      distance: 2.5,
    },
  ],
  offers: [
    {
      id: '1',
      type: 'emotional',
      title: 'Free counseling session',
      description: "I'm a trained counselor offering free 30-minute sessions.",
      username: 'Taylor',
      mood: 'calm',
      timestamp: new Date(Date.now() - 5400000),
      distance: 3.1,
    },
    {
      id: '2',
      type: 'practical',
      title: 'Car rides for errands',
      description:
        'Happy to drive seniors or anyone who needs help with grocery shopping.',
      username: 'Jordan',
      mood: 'happy',
      timestamp: new Date(Date.now() - 12600000),
      distance: 1.5,
    },
  ],
};

const HelpScreen = () => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const [activeTab, setActiveTab] = useState('requests'); // 'requests' or 'offers'
  const [filterType, setFilterType] = useState('all'); // 'all', 'emotional', 'practical'
  const [searchText, setSearchText] = useState('');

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

  // Apply filters to data
  const getFilteredData = () => {
    const dataSource =
      activeTab === 'requests' ? helpData.requests : helpData.offers;

    return dataSource.filter(item => {
      // Type filter
      if (filterType !== 'all' && item.type !== filterType) {
        return false;
      }

      // Search text filter
      if (searchText) {
        const searchLower = searchText.toLowerCase();
        return (
          item.title.toLowerCase().includes(searchLower) ||
          item.description.toLowerCase().includes(searchLower) ||
          item.username.toLowerCase().includes(searchLower)
        );
      }

      return true;
    });
  };

  const filteredData = getFilteredData();

  const renderHelpItem = ({item}) => (
    <Card
      style={styles.helpCard}
      mood={item.mood}
      onPress={() => {
        /* Would navigate to detail view */
      }}>
      <View style={styles.helpCardHeader}>
        <View style={styles.userInfo}>
          <MoodEmoji mood={item.mood} size={24} />
          <Text style={[styles.username, {color: currentTheme.colors.text}]}>
            {item.username}
          </Text>
        </View>
        <View style={styles.helpMeta}>
          <Text
            style={[
              styles.timeDistance,
              {color: currentTheme.colors.secondaryText},
            ]}>
            {formatTimestamp(item.timestamp)} • {item.distance} km
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.typeBadge,
          {
            backgroundColor:
              item.type === 'emotional'
                ? currentTheme.colors.sad + '20'
                : currentTheme.colors.excited + '20',
          },
        ]}>
        <Icon
          name={item.type === 'emotional' ? 'heart' : 'hammer-wrench'}
          size={14}
          color={
            item.type === 'emotional'
              ? currentTheme.colors.sad
              : currentTheme.colors.excited
          }
        />
        <Text
          style={[
            styles.typeText,
            {
              color:
                item.type === 'emotional'
                  ? currentTheme.colors.sad
                  : currentTheme.colors.excited,
            },
          ]}>
          {item.type === 'emotional' ? 'Emotional Support' : 'Practical Help'}
        </Text>
      </View>

      <Text style={[styles.helpTitle, {color: currentTheme.colors.text}]}>
        {item.title}
      </Text>

      <Text
        style={[
          styles.helpDescription,
          {color: currentTheme.colors.secondaryText},
        ]}>
        {item.description}
      </Text>

      <View style={styles.helpCardFooter}>
        <Button title="Connect" type="primary" style={styles.connectButton} />
      </View>
    </Card>
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        {backgroundColor: currentTheme.colors.background},
      ]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, {color: currentTheme.colors.text}]}>
          Community Support
        </Text>

        {/* Search Bar */}
        <View
          style={[
            styles.searchBar,
            {
              backgroundColor: currentTheme.colors.card,
              borderColor: currentTheme.colors.border,
            },
          ]}>
          <Icon
            name="magnify"
            size={20}
            color={currentTheme.colors.secondaryText}
          />
          <TextInput
            style={[styles.searchInput, {color: currentTheme.colors.text}]}
            placeholder="Search for help..."
            placeholderTextColor={currentTheme.colors.secondaryText}
            value={searchText}
            onChangeText={setSearchText}
          />
          {searchText ? (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Icon
                name="close"
                size={20}
                color={currentTheme.colors.secondaryText}
              />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'requests' && styles.activeTab,
              activeTab === 'requests' && {
                backgroundColor: currentTheme.colors.sad + '20',
              },
            ]}
            onPress={() => setActiveTab('requests')}>
            <Icon
              name="hand"
              size={18}
              color={
                activeTab === 'requests'
                  ? currentTheme.colors.sad
                  : currentTheme.colors.secondaryText
              }
            />
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    activeTab === 'requests'
                      ? currentTheme.colors.sad
                      : currentTheme.colors.secondaryText,
                },
              ]}>
              Help Requests
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'offers' && styles.activeTab,
              activeTab === 'offers' && {
                backgroundColor: currentTheme.colors.happy + '20',
              },
            ]}
            onPress={() => setActiveTab('offers')}>
            <Icon
              name="hand-heart"
              size={18}
              color={
                activeTab === 'offers'
                  ? currentTheme.colors.happy
                  : currentTheme.colors.secondaryText
              }
            />
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    activeTab === 'offers'
                      ? currentTheme.colors.happy
                      : currentTheme.colors.secondaryText,
                },
              ]}>
              Help Offers
            </Text>
          </TouchableOpacity>
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContainer}>
          <TouchableOpacity
            style={[
              styles.filterChip,
              filterType === 'all' && styles.activeFilter,
              filterType === 'all' && {
                backgroundColor: currentTheme.colors.primary + '20',
              },
            ]}
            onPress={() => setFilterType('all')}>
            <Text
              style={[
                styles.filterText,
                {
                  color:
                    filterType === 'all'
                      ? currentTheme.colors.primary
                      : currentTheme.colors.secondaryText,
                },
              ]}>
              All Types
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterChip,
              filterType === 'emotional' && styles.activeFilter,
              filterType === 'emotional' && {
                backgroundColor: currentTheme.colors.sad + '20',
              },
            ]}
            onPress={() => setFilterType('emotional')}>
            <Icon
              name="heart"
              size={16}
              color={
                filterType === 'emotional'
                  ? currentTheme.colors.sad
                  : currentTheme.colors.secondaryText
              }
              style={styles.filterIcon}
            />
            <Text
              style={[
                styles.filterText,
                {
                  color:
                    filterType === 'emotional'
                      ? currentTheme.colors.sad
                      : currentTheme.colors.secondaryText,
                },
              ]}>
              Emotional
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterChip,
              filterType === 'practical' && styles.activeFilter,
              filterType === 'practical' && {
                backgroundColor: currentTheme.colors.excited + '20',
              },
            ]}
            onPress={() => setFilterType('practical')}>
            <Icon
              name="hammer-wrench"
              size={16}
              color={
                filterType === 'practical'
                  ? currentTheme.colors.excited
                  : currentTheme.colors.secondaryText
              }
              style={styles.filterIcon}
            />
            <Text
              style={[
                styles.filterText,
                {
                  color:
                    filterType === 'practical'
                      ? currentTheme.colors.excited
                      : currentTheme.colors.secondaryText,
                },
              ]}>
              Practical
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Help List */}
      <FlatList
        data={filteredData}
        renderItem={renderHelpItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon
              name="emoticon-sad"
              size={48}
              color={currentTheme.colors.secondaryText}
            />
            <Text
              style={[
                styles.emptyText,
                {color: currentTheme.colors.secondaryText},
              ]}>
              No {activeTab === 'requests' ? 'help requests' : 'help offers'}{' '}
              found
            </Text>
          </View>
        }
      />

      {/* Create Button */}
      <View style={styles.createButtonContainer}>
        <Button
          title={activeTab === 'requests' ? 'Ask for Help' : 'Offer Help'}
          icon={
            <Icon
              name={
                activeTab === 'requests'
                  ? 'help-circle-outline'
                  : 'hand-heart-outline'
              }
              size={18}
              color="#FFFFFF"
              style={styles.createButtonIcon}
            />
          }
          style={[
            styles.createButton,
            {
              backgroundColor:
                activeTab === 'requests'
                  ? currentTheme.colors.sad
                  : currentTheme.colors.happy,
            },
          ]}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingBottom: 0,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    height: '100%',
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 12,
  },
  activeTab: {
    borderWidth: 0,
  },
  tabText: {
    marginLeft: 6,
    fontWeight: '600',
    fontSize: 14,
  },
  filterContainer: {
    paddingBottom: 16,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginRight: 8,
  },
  activeFilter: {
    borderWidth: 0,
  },
  filterIcon: {
    marginRight: 4,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
  },
  listContainer: {
    padding: 16,
    paddingTop: 0,
  },
  helpCard: {
    marginBottom: 16,
    padding: 16,
  },
  helpCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    marginLeft: 8,
    fontSize: 15,
    fontWeight: '600',
  },
  helpMeta: {
    alignItems: 'flex-end',
  },
  timeDistance: {
    fontSize: 12,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  helpTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  helpDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  helpCardFooter: {
    alignItems: 'flex-end',
  },
  connectButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 16,
    marginTop: 12,
    textAlign: 'center',
  },
  createButtonContainer: {
    padding: 16,
    paddingTop: 0,
  },
  createButton: {
    paddingVertical: 14,
  },
  createButtonIcon: {
    marginRight: 8,
  },
});

export default HelpScreen;
