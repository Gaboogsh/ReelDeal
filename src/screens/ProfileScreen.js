import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Animated,
  Dimensions,
  Alert,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import ProfileStatsCard from '../components/ProfileStatsCard';
import ImageCarousel from '../components/ImageCarousel';
import StarRating from '../components/StarRating';

const { width } = Dimensions.get('window');

const ProfileScreen = ({ navigation }) => {
  const { userProfile, allMovies, updateProfile, logout, movies } = useApp();
  const [activeTab, setActiveTab] = useState('favorites');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            await logout();
            navigation.getParent()?.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ]
    );
  };

  const favoriteMovies = allMovies.filter(m => userProfile.favoriteMovies.includes(m.id));
  const watchlistMovies = allMovies.filter(m => userProfile.watchlist.includes(m.id));
  const recentReviews = userProfile.reviews || [];
  const savedComments = userProfile.savedComments || [];

  const averageRating = recentReviews.length > 0
    ? (recentReviews.reduce((sum, r) => sum + (r.rating || 0), 0) / recentReviews.length).toFixed(1)
    : '0.0';

  const renderContent = () => {
    switch (activeTab) {
      case 'favorites':
        return (
          <View style={styles.contentSection}>
            {favoriteMovies.length > 0 ? (
              <FlatList
                data={favoriteMovies}
                numColumns={2}
                columnWrapperStyle={styles.row}
                keyExtractor={(item) => `fav-${item.id}`}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.movieGridItem}
                    onPress={() => {
                      navigation.getParent()?.navigate('Dashboard', {
                        screen: 'MovieDetail',
                        params: { movie: item },
                      });
                    }}
                    activeOpacity={0.8}
                  >
                    <ImageCarousel
                      images={item.dashboardImage ? [item.dashboardImage] : item.posterImage ? [item.posterImage] : []}
                      title={item.name}
                      style={styles.gridImage}
                      autoRotate={false}
                    />
                    <View style={styles.gridInfo}>
                      <Text style={styles.gridTitle} numberOfLines={1}>{item.name}</Text>
                      <StarRating rating={item.rating} maxRating={5} size={12} showNumber={false} />
                    </View>
                  </TouchableOpacity>
                )}
                scrollEnabled={false}
              />
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="heart-outline" size={48} color="#666" />
                <Text style={styles.emptyText}>No favorite movies yet</Text>
                <Text style={styles.emptySubtext}>Start adding movies to your favorites!</Text>
              </View>
            )}
          </View>
        );
      case 'watchlist':
        return (
          <View style={styles.contentSection}>
            {watchlistMovies.length > 0 ? (
              <FlatList
                data={watchlistMovies}
                numColumns={2}
                columnWrapperStyle={styles.row}
                keyExtractor={(item) => `watch-${item.id}`}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.movieGridItem}
                    onPress={() => {
                      navigation.getParent()?.navigate('Dashboard', {
                        screen: 'MovieDetail',
                        params: { movie: item },
                      });
                    }}
                    activeOpacity={0.8}
                  >
                    <ImageCarousel
                      images={item.dashboardImage ? [item.dashboardImage] : item.posterImage ? [item.posterImage] : []}
                      title={item.name}
                      style={styles.gridImage}
                      autoRotate={false}
                    />
                    <View style={styles.gridInfo}>
                      <Text style={styles.gridTitle} numberOfLines={1}>{item.name}</Text>
                      <StarRating rating={item.rating} maxRating={5} size={12} showNumber={false} />
                    </View>
                  </TouchableOpacity>
                )}
                scrollEnabled={false}
              />
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="bookmark-outline" size={48} color="#666" />
                <Text style={styles.emptyText}>Your watchlist is empty</Text>
                <Text style={styles.emptySubtext}>Add movies you want to watch later!</Text>
              </View>
            )}
          </View>
        );
      case 'reviews':
        return (
          <View style={styles.contentSection}>
            {recentReviews.length > 0 ? (
              recentReviews.map((review) => {
                const movie = allMovies.find(m => m.id === review.movieId);
                return (
                  <TouchableOpacity
                    key={review.id}
                    style={styles.reviewItem}
                    onPress={() => navigation.navigate('EditReview', { review })}
                    activeOpacity={0.7}
                  >
                    <View style={styles.reviewHeader}>
                      <View style={styles.reviewMovieInfo}>
                        <Text style={styles.reviewMovieName}>{movie?.name || 'Unknown Movie'}</Text>
                        <Text style={styles.reviewDate}>
                          {new Date(review.timestamp).toLocaleDateString()}
                        </Text>
                      </View>
                      <TouchableOpacity
                        onPress={(e) => {
                          e.stopPropagation();
                          navigation.navigate('EditReview', { review });
                        }}
                        style={styles.editButton}
                      >
                        <Ionicons name="create-outline" size={18} color="#C9A961" />
                      </TouchableOpacity>
                    </View>
                    <StarRating rating={review.rating} maxRating={5} size={16} showNumber={true} />
                    <Text style={styles.reviewText} numberOfLines={3}>{review.comment}</Text>
                  </TouchableOpacity>
                );
              })
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="star-outline" size={48} color="#666" />
                <Text style={styles.emptyText}>No reviews yet</Text>
                <Text style={styles.emptySubtext}>Share your thoughts on movies!</Text>
              </View>
            )}
          </View>
        );
      case 'saved':
        return (
          <View style={styles.contentSection}>
            {savedComments.length > 0 ? (
              savedComments.map((comment, idx) => (
                <View key={idx} style={styles.savedItem}>
                  <Text style={styles.savedMovieName}>{comment.movieName || 'Movie'}</Text>
                  <Text style={styles.savedText}>{comment.text}</Text>
                </View>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Ionicons name="bookmark-outline" size={48} color="#666" />
                <Text style={styles.emptyText}>No saved items</Text>
                <Text style={styles.emptySubtext}>Save comments and reviews you love!</Text>
              </View>
            )}
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0A0A0A', '#1A1815', '#0A0A0A']}
        style={styles.background}
      >
        <Animated.ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.profileHeader}>
              <TouchableOpacity
                style={styles.avatarContainer}
                onPress={() => navigation.navigate('EditProfile')}
                activeOpacity={0.8}
              >
                {userProfile.avatar ? (
                  <Image source={{ uri: userProfile.avatar }} style={styles.avatar} />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <Text style={styles.avatarText}>
                      {userProfile.displayName?.[0]?.toUpperCase() || 'U'}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
              
              <View style={styles.profileInfo}>
                <Text style={styles.displayName}>{userProfile.displayName || 'User'}</Text>
                <Text style={styles.username}>@{userProfile.username || 'username'}</Text>
                {userProfile.bio && (
                  <Text style={styles.bio}>{userProfile.bio}</Text>
                )}
              </View>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.editProfileButton}
                onPress={() => navigation.navigate('EditProfile')}
                activeOpacity={0.7}
              >
                <Text style={styles.editProfileText}>Edit Profile</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.logoutButton}
                onPress={handleLogout}
                activeOpacity={0.7}
              >
                <Ionicons name="log-out-outline" size={20} color="#FF4444" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.statsContainer}>
            <ProfileStatsCard
              icon="document-text"
              label="Reviews"
              value={recentReviews.length.toString()}
            />
            <ProfileStatsCard
              icon="star"
              label="Avg Rating"
              value={averageRating}
            />
            <ProfileStatsCard
              icon="bookmark"
              label="Watchlist"
              value={watchlistMovies.length.toString()}
            />
            <ProfileStatsCard
              icon="heart"
              label="Favorites"
              value={favoriteMovies.length.toString()}
            />
          </View>

          <View style={styles.tabsContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'favorites' && styles.tabActive]}
              onPress={() => setActiveTab('favorites')}
              activeOpacity={0.7}
            >
              <Ionicons
                name={activeTab === 'favorites' ? 'heart' : 'heart-outline'}
                size={20}
                color={activeTab === 'favorites' ? '#C9A961' : '#666'}
              />
              <Text style={[styles.tabText, activeTab === 'favorites' && styles.tabTextActive]}>
                Favorites
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'watchlist' && styles.tabActive]}
              onPress={() => setActiveTab('watchlist')}
              activeOpacity={0.7}
            >
              <Ionicons
                name={activeTab === 'watchlist' ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color={activeTab === 'watchlist' ? '#C9A961' : '#666'}
              />
              <Text style={[styles.tabText, activeTab === 'watchlist' && styles.tabTextActive]}>
                Watchlist
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'reviews' && styles.tabActive]}
              onPress={() => setActiveTab('reviews')}
              activeOpacity={0.7}
            >
              <Ionicons
                name={activeTab === 'reviews' ? 'star' : 'star-outline'}
                size={20}
                color={activeTab === 'reviews' ? '#C9A961' : '#666'}
              />
              <Text style={[styles.tabText, activeTab === 'reviews' && styles.tabTextActive]}>
                Reviews
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'saved' && styles.tabActive]}
              onPress={() => setActiveTab('saved')}
              activeOpacity={0.7}
            >
              <Ionicons
                name={activeTab === 'saved' ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color={activeTab === 'saved' ? '#C9A961' : '#666'}
              />
              <Text style={[styles.tabText, activeTab === 'saved' && styles.tabTextActive]}>
                Saved
              </Text>
            </TouchableOpacity>
          </View>

          <Animated.View style={[styles.contentWrapper, { opacity: fadeAnim }]}>
            {renderContent()}
          </Animated.View>
        </Animated.ScrollView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(107, 15, 40, 0.3)',
  },
  profileHeader: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 15,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#C9A961',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#6B0F28',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#F5F1E8',
    fontSize: 32,
    fontWeight: '900',
  },
  profileInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  displayName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#F5F1E8',
    marginBottom: 4,
  },
  username: {
    fontSize: 14,
    color: '#999',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#CCC',
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  editProfileButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#C9A961',
    backgroundColor: 'rgba(201, 169, 97, 0.1)',
    alignItems: 'center',
  },
  editProfileText: {
    color: '#C9A961',
    fontSize: 14,
    fontWeight: '700',
  },
  logoutButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#FF4444',
    backgroundColor: 'rgba(255, 68, 68, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 10,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(107, 15, 40, 0.3)',
    gap: 8,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 12,
    gap: 6,
    backgroundColor: 'rgba(26, 24, 21, 0.3)',
  },
  tabActive: {
    backgroundColor: 'rgba(107, 15, 40, 0.2)',
    borderWidth: 1,
    borderColor: '#6B0F28',
  },
  tabText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#C9A961',
    fontWeight: '700',
  },
  contentWrapper: {
    flex: 1,
  },
  contentSection: {
    padding: 20,
    minHeight: 200,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  movieGridItem: {
    width: (width - 60) / 2,
    marginBottom: 15,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'rgba(26, 24, 21, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(107, 15, 40, 0.3)',
  },
  gridImage: {
    width: '100%',
    height: 200,
  },
  gridInfo: {
    padding: 10,
  },
  gridTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F5F1E8',
    marginBottom: 6,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
  },
  reviewItem: {
    backgroundColor: 'rgba(107, 15, 40, 0.1)',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: 'rgba(107, 15, 40, 0.3)',
    marginBottom: 12,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  reviewMovieInfo: {
    flex: 1,
  },
  reviewMovieName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#C9A961',
    marginBottom: 4,
  },
  reviewDate: {
    fontSize: 12,
    color: '#666',
  },
  editButton: {
    padding: 6,
  },
  reviewText: {
    fontSize: 14,
    color: '#F5F1E8',
    lineHeight: 20,
    marginTop: 8,
  },
  savedItem: {
    backgroundColor: 'rgba(212, 165, 116, 0.1)',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: 'rgba(212, 165, 116, 0.3)',
    marginBottom: 12,
  },
  savedMovieName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#D4A574',
    marginBottom: 8,
  },
  savedText: {
    fontSize: 14,
    color: '#F5F1E8',
    lineHeight: 20,
  },
});

export default ProfileScreen;
