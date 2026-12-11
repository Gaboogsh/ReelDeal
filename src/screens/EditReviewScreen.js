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
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import StarRating from '../components/StarRating';
import RatingSlider from '../components/RatingSlider';
import ImageCarousel from '../components/ImageCarousel';

const { width } = Dimensions.get('window');

const EditReviewScreen = ({ route, navigation }) => {
  const { review } = route.params;
  const { allMovies, updateReview, deleteReview } = useApp();
  const [rating, setRating] = useState(review.rating);
  const [comment, setComment] = useState(review.comment);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSave = () => {
    if (rating === 0) {
      Alert.alert('Error', 'Please provide a rating');
      return;
    }
    if (!comment.trim()) {
      Alert.alert('Error', 'Please write a review');
      return;
    }

    updateReview(review.id, rating, comment.trim());
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Review',
      'Are you sure you want to delete this review?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteReview(review.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  const movie = allMovies.find(m => m.id === review.movieId);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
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
              <Ionicons name="arrow-back" size={22} color="#C9A961" />
            </TouchableOpacity>
            <Text style={styles.title}>EDIT REVIEW</Text>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={handleDelete}
              activeOpacity={0.7}
            >
              <Ionicons name="trash-outline" size={22} color="#FF4444" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {movie && (
              <View style={styles.moviePreview}>
                <ImageCarousel
                  images={movie.posterImage ? [movie.posterImage] : movie.dashboardImage ? [movie.dashboardImage] : []}
                  title={movie.name}
                  style={styles.previewImage}
                  autoRotate={false}
                />
                <View style={styles.previewInfo}>
                  <Text style={styles.previewTitle}>{movie.name}</Text>
                  <Text style={styles.previewYear}>{movie.yearReleased}</Text>
                </View>
              </View>
            )}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>YOUR RATING</Text>
              <View style={styles.ratingContainer}>
                <StarRating rating={rating} maxRating={5} size={28} showNumber={true} />
                <RatingSlider value={rating} onValueChange={setRating} />
              </View>
            </View>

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
              style={styles.saveButton}
              onPress={handleSave}
              activeOpacity={0.7}
            >
              <Text style={styles.saveButtonText}>SAVE CHANGES</Text>
            </TouchableOpacity>
          </ScrollView>
        </Animated.View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(107, 15, 40, 0.3)',
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#C9A961',
    letterSpacing: 1,
  },
  deleteButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  moviePreview: {
    marginBottom: 25,
    alignItems: 'center',
  },
  previewImage: {
    width: 120,
    height: 180,
    borderRadius: 8,
    marginBottom: 12,
  },
  previewInfo: {
    alignItems: 'center',
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F5F1E8',
    marginBottom: 4,
  },
  previewYear: {
    fontSize: 14,
    color: '#999',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#D4A574',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  ratingContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  commentInput: {
    backgroundColor: 'rgba(26, 24, 21, 0.6)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 165, 116, 0.3)',
    padding: 15,
    color: '#F5F1E8',
    fontSize: 15,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    color: '#666',
    textAlign: 'right',
    marginTop: 8,
  },
  saveButton: {
    backgroundColor: '#6B0F28',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#C9A961',
  },
  saveButtonText: {
    color: '#F5F1E8',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1,
  },
});

export default EditReviewScreen;

