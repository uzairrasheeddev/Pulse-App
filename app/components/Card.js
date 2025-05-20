import React, {useContext} from 'react';
import {View, StyleSheet, TouchableOpacity, Platform} from 'react-native';
import ThemeContext from '../theme/ThemeContext';
import {lightTheme, darkTheme} from '../theme/theme';

const Card = ({
  children,
  style = {},
  onPress = null,
  elevation = 2,
  mood = null,
}) => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const cardStyle = {
    ...styles.card,
    backgroundColor: currentTheme.colors.card,
    borderRadius: currentTheme.borderRadius.medium,
    borderColor: currentTheme.colors.border,
    // Add shadow for light mode, use elevation for Android
    ...(!theme === 'dark' && Platform.OS === 'ios'
      ? {
          shadowColor: '#000',
          shadowOffset: {width: 0, height: 2},
          shadowOpacity: 0.1,
          shadowRadius: 4,
        }
      : {
          elevation: elevation,
        }),
  };

  // If mood is provided, add a colored left border
  if (mood) {
    let borderColor;
    switch (mood) {
      case 'happy':
        borderColor = currentTheme.colors.happy;
        break;
      case 'sad':
        borderColor = currentTheme.colors.sad;
        break;
      case 'angry':
        borderColor = currentTheme.colors.angry;
        break;
      case 'calm':
        borderColor = currentTheme.colors.calm;
        break;
      case 'excited':
        borderColor = currentTheme.colors.excited;
        break;
      default:
        borderColor = currentTheme.colors.border;
    }

    cardStyle.borderLeftWidth = 4;
    cardStyle.borderLeftColor = borderColor;
  }

  const CardComponent = onPress ? TouchableOpacity : View;

  return (
    <CardComponent
      style={[cardStyle, style]}
      onPress={onPress}
      activeOpacity={onPress ? 0.8 : 1}>
      {children}
    </CardComponent>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    marginVertical: 8,
    borderWidth: 1,
  },
});

export default Card;
