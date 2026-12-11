import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import ImageCarousel from '../components/ImageCarousel';
import StarRating from '../components/StarRating';
import CommentItem from '../components/CommentItem';
import ActionButtons from '../components/ActionButtons';
import MovieDetailTabs from '../components/MovieDetailTabs';
import PreSeededReview from '../components/PreSeededReview';
import ImageGallery from '../components/ImageGallery';
import ImageZoomViewer from '../components/ImageZoomViewer';

const { width, height } = Dimensions.get('window');

const MovieDetailScreen = ({ route, navigation }) => {
  const { movie: initialMovie } = route.params;
  const { allMovies, addComment, userProfile } = useApp();
  const movie = allMovies.find(m => m.id === initialMovie.id) || initialMovie;
  const userReview = userProfile.reviews?.find(r => r.movieId === movie.id);
  
  const [activeTab, setActiveTab] = useState('overview');
  const [commentText, setCommentText] = useState('');
  const [zoomImageUri, setZoomImageUri] = useState(null);
  const [zoomVisible, setZoomVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleImagePress = (imageUri) => {
    setZoomImageUri(imageUri);
    setZoomVisible(true);
  };

  const formatRatingCount = (count) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M+`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}k+`;
    return count.toString();
  };

  const handleSubmitComment = () => {
    if (commentText.trim()) {
      addComment(movie.id, commentText.trim());
      setCommentText('');
    }
  };

  const renderOverviewTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.synopsisSection}>
        <Text style={styles.sectionTitle}>SYNOPSIS</Text>
        <Text style={styles.synopsisText}>{movie.synopsis || movie.personalReview}</Text>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Director</Text>
          <Text style={styles.infoValue}>{movie.director || 'N/A'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Runtime</Text>
          <Text style={styles.infoValue}>{movie.runtime || 'N/A'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Year</Text>
          <Text style={styles.infoValue}>{movie.yearReleased}</Text>
        </View>
      </View>

      {userReview && (
        <View style={styles.ratingSection}>
          <Text style={styles.ratingLabel}>YOUR RATING</Text>
          <View style={styles.ratingContainer}>
            <StarRating rating={userReview.rating} maxRating={5} size={24} showNumber={true} />
            <Text style={styles.ratingScaleText}>
              ({Math.round(userReview.rating * 2)}/10)
            </Text>
          </View>
        </View>
      )}

      <ActionButtons movie={movie} />

      <View style={styles.communityRatingSection}>
        <View style={styles.communityRatingContainer}>
          <View style={styles.communityStars}>
            <StarRating rating={movie.communityRating?.average || 0} maxRating={5} size={20} showNumber={false} />
          </View>
          <Text style={styles.communityRatingText}>
            {movie.communityRating?.average?.toFixed(1) || '4.5'}/5 ⭐ ({formatRatingCount(movie.communityRating?.count || 49234)} ratings)
          </Text>
        </View>
      </View>
    </View>
  );

  const renderReviewsTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.preSeededSection}>
        <Text style={styles.sectionTitle}>FEATURED REVIEWS</Text>
        {movie.preSeededReviews && movie.preSeededReviews.length > 0 ? (
          movie.preSeededReviews.map((review) => (
            <PreSeededReview
              key={review.id}
              review={review}
              isSaved={review.isSaved || false}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>No featured reviews yet</Text>
        )}
      </View>

      <View style={styles.divider} />

      <View style={styles.commentsSection}>
        <Text style={styles.sectionTitle}>DISCUSSION</Text>
        {movie.comments && movie.comments.length > 0 ? (
          movie.comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              movieId={movie.id}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>No comments yet. Start the discussion!</Text>
        )}
      </View>

      <View style={styles.commentInputContainer}>
        <TextInput
          style={styles.commentInput}
          placeholder="Join the discussion..."
          placeholderTextColor="#666"
          value={commentText}
          onChangeText={setCommentText}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[styles.submitButton, !commentText.trim() && styles.submitButtonDisabled]}
          onPress={handleSubmitComment}
          disabled={!commentText.trim()}
          activeOpacity={0.7}
        >
          <Text style={styles.submitButtonText}>POST</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderGalleryTab = () => {
    const allImages = [
      movie.posterImage,
      movie.dashboardImage,
      ...(movie.galleryImages || []),
    ].filter(Boolean);

    return (
      <View style={styles.tabContent}>
        <ImageGallery images={allImages} title={movie.name} />
      </View>
    );
  };

  const renderCastTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.castSection}>
        <Text style={styles.sectionTitle}>DIRECTOR</Text>
        <Text style={styles.castName}>{movie.director || 'N/A'}</Text>
      </View>

      <View style={styles.castSection}>
        <Text style={styles.sectionTitle}>RUNTIME</Text>
        <Text style={styles.castName}>{movie.runtime || 'N/A'}</Text>
      </View>

      <View style={styles.castSection}>
        <Text style={styles.sectionTitle}>CAST</Text>
        {movie.cast && movie.cast.length > 0 ? (
          movie.cast.map((actor, idx) => (
            <View key={idx} style={styles.castItem}>
              <Text style={styles.castName}>{actor}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>Cast information not available</Text>
        )}
      </View>
    </View>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverviewTab();
      case 'reviews':
        return renderReviewsTab();
      case 'gallery':
        return renderGalleryTab();
      case 'cast':
        return renderCastTab();
      default:
        return renderOverviewTab();
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <LinearGradient
        colors={['#0A0A0A', '#1A1815', '#0A0A0A']}
        style={styles.background}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color="#C9A961" />
        </TouchableOpacity>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >

          <Animated.View
            style={[
              styles.content,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.imageWrapper}>
              <ImageCarousel
                images={movie.posterImage ? [movie.posterImage] : movie.dashboardImage ? [movie.dashboardImage] : []}
                title={movie.name}
                style={styles.heroImage}
                autoRotate={false}
                onImagePress={handleImagePress}
              />
              <LinearGradient
                colors={['transparent', '#0A0A0A']}
                style={styles.imageGradient}
              />
            </View>

            <View style={styles.detailsContainer}>
              <View style={styles.titleSection}>
                <Text style={styles.movieTitle}>{movie.name}</Text>
                <View style={styles.yearBadge}>
                  <Text style={styles.yearText}>{movie.yearReleased}</Text>
                </View>
              </View>

              <View style={styles.communityRatingSection}>
                <View style={styles.communityRatingContainer}>
                  <View style={styles.communityStars}>
                    <StarRating rating={movie.communityRating?.average || 0} maxRating={5} size={20} showNumber={false} />
                  </View>
                  <Text style={styles.communityRatingText}>
                    {movie.communityRating?.average?.toFixed(1) || '4.5'}/5 ⭐ ({formatRatingCount(movie.communityRating?.count || 49234)} ratings)
                  </Text>
                </View>
              </View>

              <View style={styles.tagsSection}>
                {movie.tags && movie.tags.map((tag, idx) => (
                  <View key={idx} style={styles.tagChip}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>

              <MovieDetailTabs activeTab={activeTab} onTabChange={setActiveTab} />

              {renderTabContent()}
            </View>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
      <ImageZoomViewer
        visible={zoomVisible}
        imageUri={zoomImageUri}
        onClose={() => {
          setZoomVisible(false);
          setZoomImageUri(null);
        }}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  background: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 15,
    zIndex: 100,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(10, 10, 10, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 45,
    left: 15,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(26, 24, 21, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#6B0F28',
  },
  content: {
    flex: 1,
  },
  imageWrapper: {
    width: width,
    height: height * 0.4,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  imageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 150,
  },
  detailsContainer: {
    padding: 20,
    marginTop: -40,
  },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  movieTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#F5F1E8',
    letterSpacing: 0.5,
    flex: 1,
    marginRight: 10,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  yearBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#C9A961',
    backgroundColor: 'rgba(201, 169, 97, 0.1)',
  },
  yearText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#C9A961',
    letterSpacing: 1,
  },
  communityRatingSection: {
    marginBottom: 15,
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 12,
    backgroundColor: 'rgba(201, 169, 97, 0.12)',
    borderWidth: 1.5,
    borderColor: 'rgba(201, 169, 97, 0.5)',
  },
  communityRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  communityStars: {
    flexDirection: 'row',
  },
  communityRatingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#C9A961',
    letterSpacing: 0.5,
  },
  tagsSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 18,
    gap: 8,
  },
  tagChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: '#D4A574',
    backgroundColor: 'rgba(212, 165, 116, 0.2)',
  },
  tagText: {
    fontSize: 12,
    color: '#F5E6D3',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  tabContent: {
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#C9A961',
    letterSpacing: 2,
    marginBottom: 15,
  },
  synopsisSection: {
    marginBottom: 25,
  },
  synopsisText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#F5F1E8',
    letterSpacing: 0.2,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  infoSection: {
    marginBottom: 25,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(107, 15, 40, 0.2)',
  },
  infoLabel: {
    fontSize: 13,
    color: '#D4A574',
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 13,
    color: '#F5F1E8',
    fontWeight: '500',
  },
  ratingSection: {
    marginBottom: 25,
    alignItems: 'center',
  },
  ratingLabel: {
    fontSize: 12,
    color: '#D4A574',
    fontWeight: '600',
    letterSpacing: 2,
    marginBottom: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingScaleText: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
  },
  preSeededSection: {
    marginBottom: 20,
  },
  commentsSection: {
    marginTop: 20,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(107, 15, 40, 0.3)',
    marginVertical: 20,
  },
  commentInputContainer: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(107, 15, 40, 0.2)',
  },
  commentInput: {
    backgroundColor: 'rgba(26, 24, 21, 0.7)',
    borderRadius: 10,
    padding: 15,
    color: '#F5F1E8',
    fontSize: 14,
    minHeight: 80,
    textAlignVertical: 'top',
    borderWidth: 1.5,
    borderColor: 'rgba(107, 15, 40, 0.5)',
    marginBottom: 12,
  },
  submitButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    backgroundColor: '#6B0F28',
    borderWidth: 1,
    borderColor: '#C9A961',
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: '#F5F1E8',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 2,
  },
  castSection: {
    marginBottom: 25,
  },
  castItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(107, 15, 40, 0.2)',
  },
  castName: {
    fontSize: 15,
    color: '#F5F1E8',
    fontWeight: '500',
  },
  emptyText: {
    color: '#999',
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 30,
    fontStyle: 'italic',
  },
});

export default MovieDetailScreen;
