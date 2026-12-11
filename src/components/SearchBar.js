import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const SearchBar = ({ value = '', onChangeText, placeholder = 'Search movies...' }) => {
  const safeValue = value || '';
  
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0A0A0A', '#1A1815']}
        style={styles.gradient}
      >
        <Ionicons name="search" size={20} color="#D4A574" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#666"
          value={safeValue}
          onChangeText={onChangeText}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {safeValue.length > 0 && (
          <TouchableOpacity
            onPress={() => onChangeText && onChangeText('')}
            activeOpacity={0.7}
          >
            <Ionicons
              name="close-circle"
              size={20}
              color="#6B0F28"
              style={styles.clearIcon}
            />
          </TouchableOpacity>
        )}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 25,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#D4A574',
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#F5F5F5',
    fontSize: 15,
    fontWeight: '400',
    letterSpacing: 0.3,
  },
  clearIcon: {
    marginLeft: 10,
  },
});

export default SearchBar;

