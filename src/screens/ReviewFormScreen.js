import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Animated,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import StarRating from '../components/StarRating';
import RatingSlider from '../components/RatingSlider';
import ImageCarousel from '../components/ImageCarousel';

const { width } = Dimensions.get('window');

const ReviewFormScreen = ({ navigation }) => {
  const { allMovies, addReview } = useApp();
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const successAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSubmit = () => {
    if (!selectedMovieId) {
      Alert.alert('Error', 'Please select a movie');
      return;
    }
    if (rating === 0) {
      Alert.alert('Error', 'Please provide a rating');
      return;
    }
    if (!comment.trim()) {
      Alert.alert('Error', 'Please write a review');
      return;
    }

    addReview(selectedMovieId, rating, comment.trim());
    
    Animated.sequence([
      Animated.timing(successAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.delay(1500),
      Animated.timing(successAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setSelectedMovieId(null);
      setRating(0);
      setComment('');
      navigation.goBack();
    });
  };

  const selectedMovie = allMovies.find(m => m.id === selectedMovieId);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0A0A0A', '#1A1815', '#0A0A0A']}
        style={styles.background}
      >
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back" size={24} color="#C9A961" />
            </TouchableOpacity>
            <Text style={styles.title}>ADD REVIEW</Text>
            <View style={styles.placeholder} />
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>SELECT MOVIE</Text>
              <View style={styles.movieSelector}>
                {allMovies.map((movie) => (
                  <TouchableOpacity
                    key={movie.id}
                    style={[
                      styles.movieOption,
                      selectedMovieId === movie.id && styles.movieOptionSelected,
                    ]}
                    onPress={() => setSelectedMovieId(movie.id)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.movieOptionText,
                        selectedMovieId === movie.id && styles.movieOptionTextSelected,
                      ]}
                    >
                      {movie.name}
                    </Text>
                    {selectedMovieId === movie.id && (
                      <Ionicons name="checkmark-circle" size={20} color="#6B0F28" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {selectedMovie && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>YOUR RATING</Text>
                <View style={styles.moviePreview}>
                  <ImageCarousel
                    images={selectedMovie.posterImage ? [selectedMovie.posterImage] : selectedMovie.dashboardImage ? [selectedMovie.dashboardImage] : []}
                    title={selectedMovie.name}
                    style={styles.previewImage}
                    autoRotate={false}
                  />
                  <View style={styles.previewInfo}>
                    <Text style={styles.previewTitle}>{selectedMovie.name}</Text>
                    <Text style={styles.previewYear}>{selectedMovie.yearReleased}</Text>
                  </View>
                </View>
                <View style={styles.ratingContainer}>
                  <StarRating rating={rating} maxRating={5} size={32} showNumber={false} />
                  <RatingSlider value={rating} onValueChange={setRating} />
                  <View style={styles.ratingButtons}>
                    {[0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5].map((value) => (
                      <TouchableOpacity
                        key={value}
                        style={[
                          styles.ratingButton,
                          Math.abs(rating - value) < 0.1 && styles.ratingButtonActive,
                        ]}
                        onPress={() => setRating(value)}
                        activeOpacity={0.7}
                      >
                        <Text
                          style={[
                            styles.ratingButtonText,
                            Math.abs(rating - value) < 0.1 && styles.ratingButtonTextActive,
                          ]}
                        >
                          {value}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>
            )}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>YOUR REVIEW</Text>
              <TextInput
                style={styles.commentInput}
                placeholder="Write your review here..."
                placeholderTextColor="#666"
                value={comment}
                onChangeText={setComment}
                multiline
                maxLength={1000}
                textAlignVertical="top"
              />
              <Text style={styles.charCount}>
                {comment.length}/1000 characters
              </Text>
            </View>

            <TouchableOpacity
              style={[
                styles.submitButton,
                (!selectedMovieId || rating === 0 || !comment.trim()) && styles.submitButtonDisabled,
              ]}
              onPress={handleSubmit}
              disabled={!selectedMovieId || rating === 0 || !comment.trim()}
              activeOpacity={0.7}
            >
              <Text style={styles.submitButtonText}>SUBMIT REVIEW</Text>
            </TouchableOpacity>
          </ScrollView>
        </Animated.View>

        <Animated.View
          style={[
            styles.successOverlay,
            {
              opacity: successAnim,
              transform: [
                {
                  scale: successAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1],
                  }),
                },
              ],
            },
          ]}
          pointerEvents="none"
        >
          <View style={styles.successContent}>
            <Ionicons name="checkmark-circle" size={80} color="#C9A961" />
            <Text style={styles.successText}>Review Submitted!</Text>
          </View>
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  background: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: 'rgba(107, 15, 40, 0.3)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(26, 10, 26, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#6B0F28',
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: '#C9A961',
    letterSpacing: 3,
    textShadowColor: '#C9A961',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 14,
    color: '#D4A574',
    fontWeight: '700',
    letterSpacing: 3,
    marginBottom: 15,
    textShadowColor: '#D4A574',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4,
  },
  movieSelector: {
    gap: 10,
  },
  movieOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  movieOptionSelected: {
    borderColor: '#6B0F28',
    backgroundColor: 'rgba(139, 21, 56, 0.1)',
  },
  movieOptionText: {
    fontSize: 16,
    color: '#999',
    fontWeight: '600',
  },
  movieOptionTextSelected: {
    color: '#6B0F28',
    fontWeight: '700',
  },
  ratingContainer: {
    alignItems: 'center',
    gap: 15,
  },
  moviePreview: {
    flexDirection: 'row',
    marginBottom: 20,
    padding: 15,
    borderRadius: 12,
    backgroundColor: 'rgba(26, 24, 21, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(107, 15, 40, 0.3)',
  },
  previewImage: {
    width: 80,
    height: 120,
    borderRadius: 8,
    marginRight: 15,
  },
  previewInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F5F1E8',
    marginBottom: 6,
  },
  previewYear: {
    fontSize: 14,
    color: '#D4A574',
    fontWeight: '500',
  },
  ratingButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    marginTop: 15,
  },
  ratingButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#666',
    backgroundColor: 'rgba(26, 24, 21, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ratingButtonActive: {
    borderColor: '#C9A961',
    backgroundColor: 'rgba(201, 169, 97, 0.2)',
  },
  ratingButtonText: {
    fontSize: 16,
    color: '#999',
    fontWeight: '700',
  },
  ratingButtonTextActive: {
    color: '#C9A961',
  },
  commentInput: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: 12,
    padding: 15,
    color: '#FFFFFF',
    fontSize: 14,
    minHeight: 150,
    borderWidth: 1,
    borderColor: '#333',
  },
  charCount: {
    fontSize: 12,
    color: '#666',
    textAlign: 'right',
    marginTop: 8,
  },
  submitButton: {
    backgroundColor: '#6B0F28',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
    borderWidth: 2,
    borderColor: '#6B0F28',
    shadowColor: '#C9A961',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  submitButtonDisabled: {
    opacity: 0.4,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 3,
  },
  successOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  successContent: {
    alignItems: 'center',
    gap: 20,
  },
  successText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#C9A961',
    letterSpacing: 2,
    textShadowColor: '#C9A961',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
});

export default ReviewFormScreen;

