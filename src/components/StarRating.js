import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StarRating = ({ rating, maxRating = 5, size = 16, showNumber = true, compact = false }) => {
  const displayRating = Math.min(rating || 0, maxRating);
  const stars = [];
  const fullStars = Math.floor(displayRating);
  const hasHalfStar = displayRating % 1 >= 0.5;

  for (let i = 0; i < fullStars && i < 5; i++) {
    stars.push(
      <Text key={i} style={[styles.star, { fontSize: size }]}>
        ★
      </Text>
    );
  }
  
  if (hasHalfStar && fullStars < 5) {
    stars.push(
      <Text key="half" style={[styles.star, styles.starHalf, { fontSize: size }]}>
        ★
      </Text>
    );
  }

  while (stars.length < 5) {
    stars.push(
      <Text key={`empty-${stars.length}`} style={[styles.star, styles.starEmpty, { fontSize: size }]}>
        ★
      </Text>
    );
  }

  const formatRating = (rating) => {
    const rounded = Math.round(rating * 2) / 2;
    if (rounded % 1 === 0) {
      return `${rounded}`;
    } else {
      return `${rounded.toFixed(1)}`;
    }
  };

  if (compact) {
    return (
      <View style={styles.compactContainer}>
        {stars}
        {showNumber && (
          <Text style={[styles.ratingText, { fontSize: size - 2 }]}>
            {formatRating(displayRating)}
          </Text>
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.starsContainer}>{stars}</View>
      {showNumber && (
        <Text style={[styles.ratingText, { fontSize: size }]}>
          {formatRating(displayRating)}/{maxRating}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 2,
  },
  star: {
    color: '#C9A961',
    textShadowColor: '#C9A961',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  starHalf: {
    opacity: 0.5,
  },
  starEmpty: {
    color: '#666',
    opacity: 0.3,
    textShadowColor: 'transparent',
  },
  ratingText: {
    color: '#C9A961',
    fontWeight: '700',
    marginLeft: 4,
    textShadowColor: '#C9A961',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 3,
  },
});

export default StarRating;
