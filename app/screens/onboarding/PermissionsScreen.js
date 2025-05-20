import React, {useState, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Switch,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ThemeContext from '../../theme/ThemeContext';
import {lightTheme, darkTheme} from '../../theme/theme';
import Button from '../../components/Button';

const PermissionsScreen = ({navigation}) => {
  const {theme} = useContext(ThemeContext);
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const [permissions, setPermissions] = useState({
    location: false,
    notifications: false,
    camera: false,
    microphone: false,
  });

  const togglePermission = permission => {
    setPermissions({
      ...permissions,
      [permission]: !permissions[permission],
    });
  };

  const handleContinue = () => {
    // In a real app, would request actual platform permissions here
    navigation.navigate('AppPreview');
  };

  const allRequired = permissions.location && permissions.notifications;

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
            App Permissions
          </Text>
          <Text
            style={[
              styles.subtitle,
              {color: currentTheme.colors.secondaryText},
            ]}>
            Pulse needs a few permissions to help you connect with people nearby
          </Text>
        </View>

        <View style={styles.permissionsContainer}>
          {/* Location Permission */}
          <View
            style={[
              styles.permissionItem,
              {borderColor: currentTheme.colors.border},
            ]}>
            <View style={styles.permissionIconSection}>
              <View
                style={[
                  styles.permissionIcon,
                  {backgroundColor: currentTheme.colors.happy + '20'},
                ]}>
                <Icon
                  name="map-marker"
                  size={24}
                  color={currentTheme.colors.happy}
                />
              </View>
              <View style={styles.permissionTextSection}>
                <Text
                  style={[
                    styles.permissionTitle,
                    {color: currentTheme.colors.text},
                  ]}>
                  Location Access
                </Text>
                <Text
                  style={[
                    styles.permissionDescription,
                    {color: currentTheme.colors.secondaryText},
                  ]}>
                  Required to show emotions from people around you and allow
                  your pulse to be seen by others nearby
                </Text>
                <View style={styles.requiredBadge}>
                  <Text style={styles.requiredText}>Required</Text>
                </View>
              </View>
            </View>
            <Switch
              trackColor={{
                false: currentTheme.colors.border,
                true: currentTheme.colors.happy + '70',
              }}
              thumbColor={
                permissions.location ? currentTheme.colors.happy : '#f4f3f4'
              }
              onValueChange={() => togglePermission('location')}
              value={permissions.location}
            />
          </View>

          {/* Notifications Permission */}
          <View
            style={[
              styles.permissionItem,
              {borderColor: currentTheme.colors.border},
            ]}>
            <View style={styles.permissionIconSection}>
              <View
                style={[
                  styles.permissionIcon,
                  {backgroundColor: currentTheme.colors.excited + '20'},
                ]}>
                <Icon
                  name="bell"
                  size={24}
                  color={currentTheme.colors.excited}
                />
              </View>
              <View style={styles.permissionTextSection}>
                <Text
                  style={[
                    styles.permissionTitle,
                    {color: currentTheme.colors.text},
                  ]}>
                  Notifications
                </Text>
                <Text
                  style={[
                    styles.permissionDescription,
                    {color: currentTheme.colors.secondaryText},
                  ]}>
                  Receive alerts when someone reacts to your pulse or sends a
                  message
                </Text>
                <View style={styles.requiredBadge}>
                  <Text style={styles.requiredText}>Required</Text>
                </View>
              </View>
            </View>
            <Switch
              trackColor={{
                false: currentTheme.colors.border,
                true: currentTheme.colors.excited + '70',
              }}
              thumbColor={
                permissions.notifications
                  ? currentTheme.colors.excited
                  : '#f4f3f4'
              }
              onValueChange={() => togglePermission('notifications')}
              value={permissions.notifications}
            />
          </View>

          {/* Camera Permission */}
          <View
            style={[
              styles.permissionItem,
              {borderColor: currentTheme.colors.border},
            ]}>
            <View style={styles.permissionIconSection}>
              <View
                style={[
                  styles.permissionIcon,
                  {backgroundColor: currentTheme.colors.sad + '20'},
                ]}>
                <Icon name="camera" size={24} color={currentTheme.colors.sad} />
              </View>
              <View style={styles.permissionTextSection}>
                <Text
                  style={[
                    styles.permissionTitle,
                    {color: currentTheme.colors.text},
                  ]}>
                  Camera Access
                </Text>
                <Text
                  style={[
                    styles.permissionDescription,
                    {color: currentTheme.colors.secondaryText},
                  ]}>
                  Attach photos to your pulses (optional)
                </Text>
              </View>
            </View>
            <Switch
              trackColor={{
                false: currentTheme.colors.border,
                true: currentTheme.colors.sad + '70',
              }}
              thumbColor={
                permissions.camera ? currentTheme.colors.sad : '#f4f3f4'
              }
              onValueChange={() => togglePermission('camera')}
              value={permissions.camera}
            />
          </View>

          {/* Microphone Permission */}
          <View
            style={[
              styles.permissionItem,
              {borderColor: currentTheme.colors.border},
            ]}>
            <View style={styles.permissionIconSection}>
              <View
                style={[
                  styles.permissionIcon,
                  {backgroundColor: currentTheme.colors.angry + '20'},
                ]}>
                <Icon
                  name="microphone"
                  size={24}
                  color={currentTheme.colors.angry}
                />
              </View>
              <View style={styles.permissionTextSection}>
                <Text
                  style={[
                    styles.permissionTitle,
                    {color: currentTheme.colors.text},
                  ]}>
                  Microphone
                </Text>
                <Text
                  style={[
                    styles.permissionDescription,
                    {color: currentTheme.colors.secondaryText},
                  ]}>
                  Record voice notes for your pulses (optional)
                </Text>
              </View>
            </View>
            <Switch
              trackColor={{
                false: currentTheme.colors.border,
                true: currentTheme.colors.angry + '70',
              }}
              thumbColor={
                permissions.microphone ? currentTheme.colors.angry : '#f4f3f4'
              }
              onValueChange={() => togglePermission('microphone')}
              value={permissions.microphone}
            />
          </View>
        </View>

        <Text
          style={[
            styles.privacyNote,
            {color: currentTheme.colors.secondaryText},
          ]}>
          Pulse respects your privacy. We only share information with the
          permissions you grant, and you can change these settings anytime.
        </Text>

        <TouchableOpacity style={styles.privacyLink}>
          <Text
            style={[
              styles.privacyLinkText,
              {color: currentTheme.colors.primary},
            ]}>
            Read our Privacy Policy
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={!allRequired}
          style={styles.button}
        />
        {!allRequired && (
          <Text
            style={[styles.requiredNote, {color: currentTheme.colors.error}]}>
            Location and notifications permissions are required
          </Text>
        )}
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
  permissionsContainer: {
    marginBottom: 24,
  },
  permissionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  permissionIconSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  permissionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  permissionTextSection: {
    flex: 1,
  },
  permissionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  permissionDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 6,
  },
  requiredBadge: {
    backgroundColor: '#FFD93D22',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  requiredText: {
    color: '#FFD93D',
    fontSize: 12,
    fontWeight: '600',
  },
  privacyNote: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  privacyLink: {
    alignItems: 'center',
  },
  privacyLinkText: {
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  footer: {
    padding: 24,
    paddingBottom: 36,
  },
  button: {
    paddingVertical: 14,
  },
  requiredNote: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 14,
  },
});

export default PermissionsScreen;
