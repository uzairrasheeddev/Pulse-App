import React, {useContext} from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import ThemeContext from '../theme/ThemeContext';
import {lightTheme, darkTheme} from '../theme/theme';

const Button = ({
  title,
  onPress,
  type = 'primary',
  disabled = false,
  loading = false,
  icon = null,
  style = {},
  textStyle = {},
}) => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const getButtonStyles = () => {
    let buttonStyle = {
      ...styles.button,
      borderRadius: currentTheme.borderRadius.medium,
    };

    if (type === 'primary') {
      buttonStyle.backgroundColor = currentTheme.colors.buttonPrimary;
    } else if (type === 'secondary') {
      buttonStyle.backgroundColor = currentTheme.colors.buttonSecondary;
      buttonStyle.borderWidth = 1;
      buttonStyle.borderColor = currentTheme.colors.border;
    } else if (type === 'outline') {
      buttonStyle.backgroundColor = 'transparent';
      buttonStyle.borderWidth = 1;
      buttonStyle.borderColor = currentTheme.colors.primary;
    } else if (type === 'text') {
      buttonStyle.backgroundColor = 'transparent';
      buttonStyle.paddingHorizontal = 0;
      buttonStyle.paddingVertical = 8;
    }

    if (disabled) {
      buttonStyle.opacity = 0.6;
    }

    return buttonStyle;
  };

  const getTextStyles = () => {
    let textColors = {
      ...styles.buttonText,
    };

    if (type === 'primary') {
      textColors.color = currentTheme.colors.buttonTextLight;
    } else if (type === 'secondary') {
      textColors.color = currentTheme.colors.buttonText;
    } else if (type === 'outline' || type === 'text') {
      textColors.color = currentTheme.colors.primary;
    }

    return textColors;
  };

  return (
    <TouchableOpacity
      style={[getButtonStyles(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}>
      {loading ? (
        <ActivityIndicator
          color={type === 'primary' ? '#FFFFFF' : currentTheme.colors.primary}
          size="small"
        />
      ) : (
        <>
          {icon && icon}
          <Text style={[getTextStyles(), textStyle]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    elevation: 2,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default Button;
