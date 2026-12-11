import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useApp } from '../context/AppContext';

const ActionButtons = ({ movie }) => {
  const { toggleLike, toggleFavorite, toggleWatchlist } = useApp();
  const [scaleAnim] = useState(new Animated.Value(1));

  const animatePress = (callback) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    callback();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, movie.isLiked && styles.buttonActive]}
        onPress={() => animatePress(() => toggleLike(movie.id))}
        activeOpacity={0.7}
      >
        <Ionicons
          name={movie.isLiked ? 'heart' : 'heart-outline'}
          size={24}
          color={movie.isLiked ? '#8B1538' : '#F5F5F5'}
        />
        <Text style={[styles.buttonText, movie.isLiked && styles.buttonTextActive]}>
          Like
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, movie.isFavorite && styles.buttonActive]}
        onPress={() => animatePress(() => toggleFavorite(movie.id))}
        activeOpacity={0.7}
      >
        <Ionicons
          name={movie.isFavorite ? 'star' : 'star-outline'}
          size={24}
          color={movie.isFavorite ? '#D4AF37' : '#F5F5F5'}
        />
        <Text style={[styles.buttonText, movie.isFavorite && styles.buttonTextActive]}>
          Favorite
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, movie.inWatchlist && styles.buttonActive]}
        onPress={() => animatePress(() => toggleWatchlist(movie.id))}
        activeOpacity={0.7}
      >
        <Ionicons
          name={movie.inWatchlist ? 'bookmark' : 'bookmark-outline'}
          size={24}
          color={movie.inWatchlist ? '#4ECDC4' : '#F5F5F5'}
        />
        <Text style={[styles.buttonText, movie.inWatchlist && styles.buttonTextActive]}>
          Watchlist
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    paddingHorizontal: 20,
    gap: 15,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#333',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    gap: 8,
  },
  buttonActive: {
    borderColor: '#8B1538',
    backgroundColor: 'rgba(139, 21, 56, 0.1)',
  },
  buttonText: {
    color: '#999',
    fontSize: 13,
    fontWeight: '600',
  },
  buttonTextActive: {
    color: '#8B1538',
  },
});

export default ActionButtons;

