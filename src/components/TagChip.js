import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TagChip = ({ tag, style }) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.text}>{tag}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(78, 205, 196, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(78, 205, 196, 0.3)',
    marginRight: 6,
    marginBottom: 6,
  },
  text: {
    color: '#4ECDC4',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});

export default TagChip;

