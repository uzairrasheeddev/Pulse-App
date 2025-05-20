import React, {useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import ThemeContext from '../../theme/ThemeContext';
import {lightTheme, darkTheme} from '../../theme/theme';
import Button from '../../components/Button';

const WelcomeScreen = ({navigation}) => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <SafeAreaView
      style={[
        styles.container,
        {backgroundColor: currentTheme.colors.background},
      ]}>
      <StatusBar
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={currentTheme.colors.background}
      />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, {color: currentTheme.colors.text}]}>
            Welcome to Pulse
          </Text>
          <Text
            style={[
              styles.subtitle,
              {color: currentTheme.colors.secondaryText},
            ]}>
            Your live emotional radar for connecting with people nearby
          </Text>
        </View>

        <View style={styles.imageContainer}>
          {/* Placeholder for app preview image */}
          <View
            style={[
              styles.imagePlaceholder,
              {backgroundColor: theme === 'dark' ? '#1E1E1E' : '#F5F5F5'},
            ]}>
            <Text style={{color: currentTheme.colors.secondaryText}}>
              App Preview Image
            </Text>
          </View>
        </View>

        <View style={styles.features}>
          <View style={styles.featureItem}>
            <View
              style={[
                styles.featureIcon,
                {backgroundColor: currentTheme.colors.happy + '20'},
              ]}>
              <Text style={styles.emoji}>🌈</Text>
            </View>
            <View style={styles.featureText}>
              <Text
                style={[
                  styles.featureTitle,
                  {color: currentTheme.colors.text},
                ]}>
                Emotional Map
              </Text>
              <Text
                style={[
                  styles.featureDescription,
                  {color: currentTheme.colors.secondaryText},
                ]}>
                See real-time emotions of people around you
              </Text>
            </View>
          </View>

          <View style={styles.featureItem}>
            <View
              style={[
                styles.featureIcon,
                {backgroundColor: currentTheme.colors.excited + '20'},
              ]}>
              <Text style={styles.emoji}>💬</Text>
            </View>
            <View style={styles.featureText}>
              <Text
                style={[
                  styles.featureTitle,
                  {color: currentTheme.colors.text},
                ]}>
                Connect Safely
              </Text>
              <Text
                style={[
                  styles.featureDescription,
                  {color: currentTheme.colors.secondaryText},
                ]}>
                Share feelings anonymously or with your profile
              </Text>
            </View>
          </View>

          <View style={styles.featureItem}>
            <View
              style={[
                styles.featureIcon,
                {backgroundColor: currentTheme.colors.calm + '20'},
              ]}>
              <Text style={styles.emoji}>🤝</Text>
            </View>
            <View style={styles.featureText}>
              <Text
                style={[
                  styles.featureTitle,
                  {color: currentTheme.colors.text},
                ]}>
                Community Support
              </Text>
              <Text
                style={[
                  styles.featureDescription,
                  {color: currentTheme.colors.secondaryText},
                ]}>
                Find and offer help to people around you
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Get Started"
          onPress={() => navigation.navigate('MoodQuestion')}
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
  content: {
    flex: 1,
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  imagePlaceholder: {
    width: 250,
    height: 250,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  features: {
    marginBottom: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  emoji: {
    fontSize: 24,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
  },
  footer: {
    padding: 24,
    paddingBottom: 36,
  },
  button: {
    paddingVertical: 14,
  },
});

export default WelcomeScreen;
