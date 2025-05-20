import React, {useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ThemeContext from '../theme/ThemeContext';
import {lightTheme, darkTheme} from '../theme/theme';
import Card from '../components/Card';
import Button from '../components/Button';
import MoodEmoji from '../components/MoodEmoji';

const ProfileScreen = () => {
  const {theme, toggleTheme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  // Mock user data
  const userData = {
    username: 'Madison',
    joinDate: 'January 2023',
    location: 'San Francisco, CA',
    mood: 'happy',
    bio: 'Psychology student and outdoor enthusiast. I believe in the power of emotional connection and community support.',
    stats: {
      pulsesShared: 47,
      connections: 18,
      helpRequests: 3,
      helpOffers: 5,
    },
    settings: {
      notifications: true,
      locationSharing: true,
      anonymousMode: false,
      dataCollection: true,
    },
  };

  // Menu sections
  const menuSections = [
    {
      title: 'Account',
      items: [
        {icon: 'account', label: 'Edit Profile', action: () => {}},
        {icon: 'emoticon', label: 'Saved Moods', action: () => {}},
        {icon: 'map-marker', label: 'My Locations', action: () => {}},
        {icon: 'incognito', label: 'Privacy Settings', action: () => {}},
      ],
    },
    {
      title: 'Help & Support',
      items: [
        {icon: 'information', label: 'About Pulse', action: () => {}},
        {icon: 'help-circle', label: 'Help Center', action: () => {}},
        {icon: 'message-text', label: 'Contact Support', action: () => {}},
        {icon: 'shield', label: 'Terms & Privacy Policy', action: () => {}},
      ],
    },
  ];

  const handleLogout = () => {
    // In a real app, would handle logout
    alert('Logout function would run here');
  };

  const toggleSetting = setting => {
    // In a real app, would update the setting
    userData.settings[setting] = !userData.settings[setting];
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {backgroundColor: currentTheme.colors.background},
      ]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          {/* Avatar */}
          <View
            style={[
              styles.avatarContainer,
              {backgroundColor: currentTheme.colors[userData.mood] + '30'},
            ]}>
            <Text
              style={[
                styles.avatarText,
                {color: currentTheme.colors[userData.mood]},
              ]}>
              {userData.username.charAt(0).toUpperCase()}
            </Text>
            <View style={styles.moodBadge}>
              <MoodEmoji mood={userData.mood} size={20} />
            </View>
          </View>

          {/* User Info */}
          <View style={styles.userInfo}>
            <Text style={[styles.username, {color: currentTheme.colors.text}]}>
              {userData.username}
            </Text>
            <Text
              style={[
                styles.locationText,
                {color: currentTheme.colors.secondaryText},
              ]}>
              {userData.location}
            </Text>
          </View>

          {/* Edit Profile Button */}
          <TouchableOpacity
            style={[
              styles.editButton,
              {borderColor: currentTheme.colors.border},
            ]}>
            <Icon name="pencil" size={18} color={currentTheme.colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Bio */}
        {userData.bio && (
          <View style={styles.bioContainer}>
            <Text style={[styles.bioText, {color: currentTheme.colors.text}]}>
              {userData.bio}
            </Text>
          </View>
        )}

        {/* Stats */}
        <Card style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text
                style={[styles.statValue, {color: currentTheme.colors.text}]}>
                {userData.stats.pulsesShared}
              </Text>
              <Text
                style={[
                  styles.statLabel,
                  {color: currentTheme.colors.secondaryText},
                ]}>
                Pulses
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text
                style={[styles.statValue, {color: currentTheme.colors.text}]}>
                {userData.stats.connections}
              </Text>
              <Text
                style={[
                  styles.statLabel,
                  {color: currentTheme.colors.secondaryText},
                ]}>
                Connections
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text
                style={[styles.statValue, {color: currentTheme.colors.text}]}>
                {userData.stats.helpRequests + userData.stats.helpOffers}
              </Text>
              <Text
                style={[
                  styles.statLabel,
                  {color: currentTheme.colors.secondaryText},
                ]}>
                Help Actions
              </Text>
            </View>
          </View>
        </Card>

        {/* Settings */}
        <View style={styles.settingsSection}>
          <Text
            style={[styles.sectionTitle, {color: currentTheme.colors.text}]}>
            Settings
          </Text>

          <Card style={styles.settingsCard}>
            {/* Dark Mode */}
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon
                  name={
                    theme === 'dark' ? 'weather-night' : 'white-balance-sunny'
                  }
                  size={22}
                  color={
                    theme === 'dark'
                      ? currentTheme.colors.sad
                      : currentTheme.colors.happy
                  }
                />
                <Text
                  style={[
                    styles.settingLabel,
                    {color: currentTheme.colors.text},
                  ]}>
                  {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                </Text>
              </View>
              <Switch
                trackColor={{
                  false: currentTheme.colors.border,
                  true: currentTheme.colors.primary + '70',
                }}
                thumbColor={
                  theme === 'dark' ? currentTheme.colors.primary : '#f4f3f4'
                }
                onValueChange={toggleTheme}
                value={theme === 'dark'}
              />
            </View>

            {/* Notifications */}
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon
                  name="bell"
                  size={22}
                  color={
                    userData.settings.notifications
                      ? currentTheme.colors.excited
                      : currentTheme.colors.secondaryText
                  }
                />
                <Text
                  style={[
                    styles.settingLabel,
                    {color: currentTheme.colors.text},
                  ]}>
                  Push Notifications
                </Text>
              </View>
              <Switch
                trackColor={{
                  false: currentTheme.colors.border,
                  true: currentTheme.colors.excited + '70',
                }}
                thumbColor={
                  userData.settings.notifications
                    ? currentTheme.colors.excited
                    : '#f4f3f4'
                }
                onValueChange={() => toggleSetting('notifications')}
                value={userData.settings.notifications}
              />
            </View>

            {/* Location Sharing */}
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon
                  name="map-marker"
                  size={22}
                  color={
                    userData.settings.locationSharing
                      ? currentTheme.colors.happy
                      : currentTheme.colors.secondaryText
                  }
                />
                <Text
                  style={[
                    styles.settingLabel,
                    {color: currentTheme.colors.text},
                  ]}>
                  Location Sharing
                </Text>
              </View>
              <Switch
                trackColor={{
                  false: currentTheme.colors.border,
                  true: currentTheme.colors.happy + '70',
                }}
                thumbColor={
                  userData.settings.locationSharing
                    ? currentTheme.colors.happy
                    : '#f4f3f4'
                }
                onValueChange={() => toggleSetting('locationSharing')}
                value={userData.settings.locationSharing}
              />
            </View>

            {/* Anonymous Mode */}
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon
                  name="incognito"
                  size={22}
                  color={
                    userData.settings.anonymousMode
                      ? currentTheme.colors.angry
                      : currentTheme.colors.secondaryText
                  }
                />
                <Text
                  style={[
                    styles.settingLabel,
                    {color: currentTheme.colors.text},
                  ]}>
                  Anonymous Mode
                </Text>
              </View>
              <Switch
                trackColor={{
                  false: currentTheme.colors.border,
                  true: currentTheme.colors.angry + '70',
                }}
                thumbColor={
                  userData.settings.anonymousMode
                    ? currentTheme.colors.angry
                    : '#f4f3f4'
                }
                onValueChange={() => toggleSetting('anonymousMode')}
                value={userData.settings.anonymousMode}
              />
            </View>
          </Card>
        </View>

        {/* Menu Sections */}
        {menuSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.menuSection}>
            <Text
              style={[styles.sectionTitle, {color: currentTheme.colors.text}]}>
              {section.title}
            </Text>

            <Card style={styles.menuCard}>
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={itemIndex}
                  style={[
                    styles.menuItem,
                    itemIndex < section.items.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: currentTheme.colors.border,
                    },
                  ]}
                  onPress={item.action}>
                  <View style={styles.menuItemContent}>
                    <Icon
                      name={item.icon}
                      size={22}
                      color={currentTheme.colors.primary}
                    />
                    <Text
                      style={[
                        styles.menuItemLabel,
                        {color: currentTheme.colors.text},
                      ]}>
                      {item.label}
                    </Text>
                  </View>
                  <Icon
                    name="chevron-right"
                    size={22}
                    color={currentTheme.colors.secondaryText}
                  />
                </TouchableOpacity>
              ))}
            </Card>
          </View>
        ))}

        {/* Logout Button */}
        <Button
          title="Logout"
          type="outline"
          onPress={handleLogout}
          style={styles.logoutButton}
        />

        {/* App Version */}
        <Text
          style={[
            styles.versionText,
            {color: currentTheme.colors.secondaryText},
          ]}>
          Pulse v1.0.0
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
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  moodBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  userInfo: {
    flex: 1,
    marginLeft: 16,
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  locationText: {
    fontSize: 14,
  },
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bioContainer: {
    marginBottom: 20,
  },
  bioText: {
    fontSize: 14,
    lineHeight: 20,
  },
  statsCard: {
    marginBottom: 20,
    padding: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#E0E0E0',
  },
  settingsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  settingsCard: {
    padding: 0,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 16,
    marginLeft: 12,
  },
  menuSection: {
    marginBottom: 20,
  },
  menuCard: {
    padding: 0,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemLabel: {
    fontSize: 16,
    marginLeft: 12,
  },
  logoutButton: {
    marginBottom: 16,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    marginBottom: 20,
  },
});

export default ProfileScreen;
