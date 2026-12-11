import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';

const RatingSlider = ({ value, onValueChange, style }) => {
  return (
    <View style={[styles.container, style]}>
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={5}
        step={0.5}
        value={value}
        onValueChange={onValueChange}
        minimumTrackTintColor="#C9A961"
        maximumTrackTintColor="#333"
        thumbTintColor="#C9A961"
      />
      <View style={styles.labelsContainer}>
        <Text style={styles.label}>0</Text>
        <Text style={styles.label}>2.5</Text>
        <Text style={styles.label}>5</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 20,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginBottom: 20,
  },
  valueText: {
    fontSize: 36,
    fontWeight: '900',
    color: '#C9A961',
    letterSpacing: 1,
  },
  maxText: {
    fontSize: 20,
    color: '#999',
    fontWeight: '600',
    marginLeft: 4,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  labelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginTop: 8,
  },
  label: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
});

export default RatingSlider;

