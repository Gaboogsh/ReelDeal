import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const PlaceholderImage = ({ title, style }) => {
  const gradientColors = [
    ['#6B0F28', '#1A0A0A'],
    ['#D4A574', '#1A1815'],
    ['#C9A961', '#1A1815'],
    ['#6B0F28', '#0A0A0A'],
    ['#D4A574', '#1A0A0A'],
  ];
  
  const colorIndex = (title.charCodeAt(0) || 0) % gradientColors.length;
  const colors = gradientColors[colorIndex];

  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.container, style]}
    >
      <View style={styles.content}>
        <Text style={styles.titleText}>{title}</Text>
        <View style={styles.filmStrip}>
          <View style={styles.hole} />
          <View style={styles.hole} />
          <View style={styles.hole} />
          <View style={styles.hole} />
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  content: {
    alignItems: 'center',
    zIndex: 1,
  },
  titleText: {
    fontSize: 28,
    fontWeight: '900',
    color: '#F5F5F5',
    textAlign: 'center',
    letterSpacing: 3,
    textShadowColor: '#000000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  filmStrip: {
    flexDirection: 'row',
    marginTop: 10,
  },
  hole: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 7.5,
  },
});

export default PlaceholderImage;

