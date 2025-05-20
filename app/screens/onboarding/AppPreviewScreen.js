import React, {useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ThemeContext from '../../theme/ThemeContext';
import {lightTheme, darkTheme} from '../../theme/theme';
import Button from '../../components/Button';
import AsyncStorage from '@react-native-async-storage/async-storage';

const {width} = Dimensions.get('window');

const AppPreviewScreen = ({navigation}) => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const handleGetStarted = async () => {
    // This would reset the firstLaunch state, which would trigger the main app to load
    // For now, just simulate it
    try {
      await AsyncStorage.setItem('alreadyLaunched', 'true');
      navigation.reset({
        index: 0,
        routes: [{name: 'Welcome'}], // This would normally navigate to the main app
      });
    } catch (error) {
      console.error('Error saving launch state:', error);
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {backgroundColor: currentTheme.colors.background},
      ]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, {color: currentTheme.colors.text}]}>
            You're All Set!
          </Text>
          <Text
            style={[
              styles.subtitle,
              {color: currentTheme.colors.secondaryText},
            ]}>
            Here's what you can do with Pulse
          </Text>
        </View>

        <View style={styles.previewsContainer}>
          {/* Map Preview */}
          <View
            style={[
              styles.previewCard,
              {backgroundColor: theme === 'dark' ? '#1E1E1E' : '#F5F5F5'},
            ]}>
            <View
              style={[
                styles.previewHeader,
                {borderBottomColor: currentTheme.colors.border},
              ]}>
              <Icon name="map" size={24} color={currentTheme.colors.happy} />
              <Text
                style={[
                  styles.previewTitle,
                  {color: currentTheme.colors.text},
                ]}>
                Emotional Map
              </Text>
            </View>
            <View style={styles.previewContent}>
              <View
                style={[
                  styles.previewImage,
                  {backgroundColor: theme === 'dark' ? '#2A2A2A' : '#E5E5E5'},
                ]}>
                <Text style={{color: currentTheme.colors.secondaryText}}>
                  Map Preview
                </Text>
              </View>
              <Text
                style={[
                  styles.previewDescription,
                  {color: currentTheme.colors.secondaryText},
                ]}>
                See real-time emotions of people within your chosen radius
                (1-20km)
              </Text>
            </View>
          </View>

          {/* Feed Preview */}
          <View
            style={[
              styles.previewCard,
              {backgroundColor: theme === 'dark' ? '#1E1E1E' : '#F5F5F5'},
            ]}>
            <View
              style={[
                styles.previewHeader,
                {borderBottomColor: currentTheme.colors.border},
              ]}>
              <Icon
                name="view-list"
                size={24}
                color={currentTheme.colors.sad}
              />
              <Text
                style={[
                  styles.previewTitle,
                  {color: currentTheme.colors.text},
                ]}>
                Pulse Feed
              </Text>
            </View>
            <View style={styles.previewContent}>
              <View
                style={[
                  styles.previewImage,
                  {backgroundColor: theme === 'dark' ? '#2A2A2A' : '#E5E5E5'},
                ]}>
                <Text style={{color: currentTheme.colors.secondaryText}}>
                  Feed Preview
                </Text>
              </View>
              <Text
                style={[
                  styles.previewDescription,
                  {color: currentTheme.colors.secondaryText},
                ]}>
                Browse pulses in your area by categories like Help, Advice,
                Stories, and more
              </Text>
            </View>
          </View>

          {/* Community Help Preview */}
          <View
            style={[
              styles.previewCard,
              {backgroundColor: theme === 'dark' ? '#1E1E1E' : '#F5F5F5'},
            ]}>
            <View
              style={[
                styles.previewHeader,
                {borderBottomColor: currentTheme.colors.border},
              ]}>
              <Icon
                name="hand-heart"
                size={24}
                color={currentTheme.colors.calm}
              />
              <Text
                style={[
                  styles.previewTitle,
                  {color: currentTheme.colors.text},
                ]}>
                Local Support
              </Text>
            </View>
            <View style={styles.previewContent}>
              <View
                style={[
                  styles.previewImage,
                  {backgroundColor: theme === 'dark' ? '#2A2A2A' : '#E5E5E5'},
                ]}>
                <Text style={{color: currentTheme.colors.secondaryText}}>
                  Help Preview
                </Text>
              </View>
              <Text
                style={[
                  styles.previewDescription,
                  {color: currentTheme.colors.secondaryText},
                ]}>
                Find or offer help within your community for emotional support
                or practical assistance
              </Text>
            </View>
          </View>

          {/* Trends Preview */}
          <View
            style={[
              styles.previewCard,
              {backgroundColor: theme === 'dark' ? '#1E1E1E' : '#F5F5F5'},
            ]}>
            <View
              style={[
                styles.previewHeader,
                {borderBottomColor: currentTheme.colors.border},
              ]}>
              <Icon
                name="chart-bar"
                size={24}
                color={currentTheme.colors.excited}
              />
              <Text
                style={[
                  styles.previewTitle,
                  {color: currentTheme.colors.text},
                ]}>
                Mood Trends
              </Text>
            </View>
            <View style={styles.previewContent}>
              <View
                style={[
                  styles.previewImage,
                  {backgroundColor: theme === 'dark' ? '#2A2A2A' : '#E5E5E5'},
                ]}>
                <Text style={{color: currentTheme.colors.secondaryText}}>
                  Trends Preview
                </Text>
              </View>
              <Text
                style={[
                  styles.previewDescription,
                  {color: currentTheme.colors.secondaryText},
                ]}>
                Track mood patterns in your area over time and see emotional
                hotspots
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.readyPrompt}>
          <Text style={[styles.readyText, {color: currentTheme.colors.text}]}>
            Ready to start connecting with your community?
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Get Started"
          onPress={handleGetStarted}
          style={styles.button}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
  },
  header: {
    marginBottom: 30,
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
  previewsContainer: {
    marginBottom: 24,
  },
  previewCard: {
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
  },
  previewContent: {
    padding: 16,
  },
  previewImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  readyPrompt: {
    marginTop: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  readyText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  footer: {
    padding: 24,
    paddingBottom: 36,
  },
  button: {
    paddingVertical: 14,
  },
});

export default AppPreviewScreen;
