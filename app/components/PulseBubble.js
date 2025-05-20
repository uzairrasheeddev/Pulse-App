import React, {useContext} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import ThemeContext from '../theme/ThemeContext';
import {lightTheme, darkTheme} from '../theme/theme';
import MoodEmoji from './MoodEmoji';

const PulseBubble = ({
  mood = 'happy',
  size = 40,
  onPress,
  active = false,
  style = {},
}) => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  // Get color based on mood
  const getMoodColor = () => {
    switch (mood) {
      case 'happy':
        return currentTheme.colors.happy;
      case 'sad':
        return currentTheme.colors.sad;
      case 'angry':
        return currentTheme.colors.angry;
      case 'calm':
        return currentTheme.colors.calm;
      case 'excited':
        return currentTheme.colors.excited;
      default:
        return '#9E9E9E'; // Neutral gray
    }
  };

  const moodColor = getMoodColor();

  // Animated values for pulse effect
  const pulseAnim = React.useRef(new Animated.Value(1)).current;
  const opacityAnim = React.useRef(new Animated.Value(0.7)).current;

  React.useEffect(() => {
    if (active) {
      // Start pulsing animation
      Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(pulseAnim, {
              toValue: 1.2,
              duration: 1500,
              useNativeDriver: true,
              easing: Easing.out(Easing.ease),
            }),
            Animated.timing(pulseAnim, {
              toValue: 1,
              duration: 1500,
              useNativeDriver: true,
              easing: Easing.in(Easing.ease),
            }),
          ]),
          Animated.sequence([
            Animated.timing(opacityAnim, {
              toValue: 0.9,
              duration: 1500,
              useNativeDriver: true,
              easing: Easing.out(Easing.ease),
            }),
            Animated.timing(opacityAnim, {
              toValue: 0.7,
              duration: 1500,
              useNativeDriver: true,
              easing: Easing.in(Easing.ease),
            }),
          ]),
        ]),
      ).start();
    }
  }, [active, pulseAnim, opacityAnim]);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.container, style]}>
      {/* Outer animated glow */}
      {active && (
        <Animated.View
          style={[
            styles.outerGlow,
            {
              backgroundColor: moodColor,
              width: size * 1.8,
              height: size * 1.8,
              borderRadius: (size * 1.8) / 2,
              transform: [{scale: pulseAnim}],
              opacity: opacityAnim,
            },
          ]}
        />
      )}

      {/* Main bubble */}
      <View
        style={[
          styles.bubble,
          {
            backgroundColor:
              theme === 'dark' ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.9)',
            borderColor: moodColor,
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: 2,
          },
        ]}>
        <MoodEmoji mood={mood} size={size * 0.6} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  outerGlow: {
    position: 'absolute',
    zIndex: 1,
  },
  bubble: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    zIndex: 2,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
});

export default PulseBubble;
