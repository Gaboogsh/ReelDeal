import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';

const FilterChips = () => {
  const { allMovies, activeFilters, setActiveFilters } = useApp();

  const allTags = useMemo(() => {
    const tagSet = new Set();
    allMovies.forEach(movie => {
      if (movie.tags && Array.isArray(movie.tags)) {
        movie.tags.forEach(tag => tagSet.add(tag));
      }
    });
    return Array.from(tagSet).sort();
  }, [allMovies]);

  const toggleFilter = (tag) => {
    setActiveFilters(prev => {
      if (prev.includes(tag)) {
        return prev.filter(t => t !== tag);
      } else {
        return [...prev, tag];
      }
    });
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {allTags.map((tag) => {
        const isActive = activeFilters.includes(tag);
        return (
          <TouchableOpacity
            key={tag}
            style={[
              styles.chip,
              isActive && styles.chipActive,
            ]}
            onPress={() => toggleFilter(tag)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.chipText,
                isActive && styles.chipTextActive,
              ]}
            >
              {tag}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 10,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#666',
    backgroundColor: 'rgba(212, 165, 116, 0.05)',
    marginRight: 10,
  },
  chipActive: {
    borderColor: '#6B0F28',
    backgroundColor: 'rgba(107, 15, 40, 0.2)',
  },
  chipText: {
    color: '#999',
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  chipTextActive: {
    color: '#C9A961',
    textShadowColor: '#C9A961',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
});

export default FilterChips;
