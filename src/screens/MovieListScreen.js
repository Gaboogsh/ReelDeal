import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Animated,
  Dimensions,
  RefreshControl,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import SearchBar from '../components/SearchBar';
import FilterChips from '../components/FilterChips';
import ImageCarousel from '../components/ImageCarousel';
import StarRating from '../components/StarRating';

const { width, height } = Dimensions.get('window');
const CAROUSEL_HEIGHT = height * 0.45;
const HEADER_HEIGHT = 100;

const MovieListScreen = ({ navigation }) => {
  const { movies, searchQuery, setSearchQuery } = useApp();
  const [refreshing, setRefreshing] = useState(false);
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);
  const scrollY = useRef(new Animated.Value(0)).current;
  const carouselScrollRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const marqueeAnim = useRef(new Animated.Value(width)).current;

  useEffect(() => {
    const marqueeAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(marqueeAnim, {
          toValue: -400,
          duration: 15000,
          useNativeDriver: true,
        }),
        Animated.timing(marqueeAnim, {
          toValue: width,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );
    marqueeAnimation.start();
  }, []);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, CAROUSEL_HEIGHT * 0.6],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const carouselTranslateY = scrollY.interpolate({
    inputRange: [0, CAROUSEL_HEIGHT],
    outputRange: [0, -CAROUSEL_HEIGHT],
    extrapolate: 'clamp',
  });

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: false }
  );

  const carouselImages = [
    require('../../assets/images/movies/matrix.jpg'),
    require('../../assets/images/movies/lalaland.jpg'),
    require('../../assets/images/movies/bookoflife.jpg'),
    require('../../assets/images/movies/zohan.jpg'),
    require('../../assets/images/movies/realsteel.jpg'),
  ];

  const featuredMovies = movies.slice(0, Math.min(movies.length, 3));

  const renderCarouselItem = ({ item, index }) => {
    const carouselImage = carouselImages[index % carouselImages.length];
    return (
      <TouchableOpacity
        style={styles.carouselItem}
        activeOpacity={0.9}
        onPress={() => navigation.navigate('MovieDetail', { movie: item })}
      >
        <ImageCarousel
          images={[carouselImage]}
          title={item.name}
          style={styles.carouselImage}
          autoRotate={false}
        />
        <LinearGradient
          colors={['transparent', 'rgba(10, 10, 10, 0.95)']}
          style={styles.carouselGradient}
        >
          <Text style={styles.carouselTitle}>{item.name}</Text>
          <View style={styles.carouselRating}>
            <StarRating rating={item.rating} maxRating={5} size={16} showNumber={true} />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  const MovieCard = React.memo(({ item, index, onPress }) => {
    const cardFadeAnim = useRef(new Animated.Value(0)).current;
    const cardSlideAnim = useRef(new Animated.Value(30)).current;

    useEffect(() => {
      Animated.parallel([
        Animated.timing(cardFadeAnim, {
          toValue: 1,
          duration: 400,
          delay: index * 100,
          useNativeDriver: true,
        }),
        Animated.spring(cardSlideAnim, {
          toValue: 0,
          tension: 50,
          friction: 7,
          delay: index * 100,
          useNativeDriver: true,
        }),
      ]).start();
    }, []);

    return (
      <Animated.View
        style={[
          styles.cardContainer,
          {
            opacity: cardFadeAnim,
            transform: [{ translateY: cardSlideAnim }],
          },
        ]}
      >
        <TouchableOpacity
          style={styles.card}
          onPress={onPress}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['rgba(26, 24, 21, 0.8)', 'rgba(10, 10, 10, 0.9)']}
            style={styles.cardGradient}
          >
            <View style={styles.cardContent}>
              <View style={styles.cardImageContainer}>
                <ImageCarousel
                  images={item.dashboardImage ? [item.dashboardImage] : []}
                  title={item.name}
                  style={styles.movieImage}
                  autoRotate={false}
                />
              </View>
              <View style={styles.cardInfo}>
                <View style={styles.titleRow}>
                  <Text style={styles.movieTitle} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Ionicons name="chevron-forward" size={18} color="#666" style={styles.chevronIcon} />
                </View>
                <View style={styles.ratingContainer}>
                  <StarRating rating={item.rating} maxRating={5} size={14} showNumber={true} />
                </View>
                <View style={styles.tagsContainer}>
                  {item.tags && item.tags.slice(0, 3).map((tag, idx) => (
                    <View key={idx} style={styles.tagChip}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  });

  const renderMovieCard = ({ item, index }) => (
    <MovieCard
      item={item}
      index={index}
      onPress={() => navigation.navigate('MovieDetail', { movie: item })}
    />
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0A0A0A', '#1A1815', '#0A0A0A']}
        style={styles.background}
      >
        <Animated.View
          style={[
            styles.header,
            {
              opacity: headerOpacity,
              height: HEADER_HEIGHT,
            },
          ]}
        >
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>REEL</Text>
            <Text style={styles.star}>★</Text>
            <Text style={styles.logo}>DEAL</Text>
          </View>
        </Animated.View>

        <Animated.ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#C9A961"
            />
          }
        >
          <Animated.View
            style={[
              styles.carouselWrapper,
              {
                transform: [{ translateY: carouselTranslateY }],
                opacity: headerOpacity,
              },
            ]}
          >
            <FlatList
              ref={carouselScrollRef}
              data={featuredMovies}
              renderItem={renderCarouselItem}
              keyExtractor={(item) => `carousel-${item.id}`}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={(event) => {
                const index = Math.round(event.nativeEvent.contentOffset.x / width);
                setCurrentCarouselIndex(index);
              }}
            />
            {featuredMovies.length > 1 && (
              <View style={styles.carouselDots}>
                {featuredMovies.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.dot,
                      currentCarouselIndex === index && styles.dotActive,
                    ]}
                  />
                ))}
              </View>
            )}
          </Animated.View>

          <View style={styles.marqueeContainer}>
            <Animated.View
              style={[
                styles.marqueeTextContainer,
                { transform: [{ translateX: marqueeAnim }] },
              ]}
            >
              <Text style={styles.marqueeText}>
                NOW SHOWING • NOW SHOWING • NOW SHOWING • NOW SHOWING • NOW SHOWING • NOW SHOWING • NOW SHOWING • NOW SHOWING • NOW SHOWING • NOW SHOWING • NOW SHOWING • NOW SHOWING • NOW SHOWING • NOW SHOWING • NOW SHOWING •{' '}
              </Text>
            </Animated.View>
          </View>

          <View style={styles.searchSection}>
            <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
            <FilterChips />
          </View>

          <View style={styles.moviesSection}>
            <Text style={styles.sectionTitle}>ALL MOVIES</Text>
            <FlatList
              data={movies}
              renderItem={renderMovieCard}
              keyExtractor={(item) => `movie-${item.id}`}
              scrollEnabled={false}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          </View>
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
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
    paddingTop: 50,
    paddingBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(107, 15, 40, 0.3)',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  logo: {
    fontSize: 24,
    fontWeight: '800',
    color: '#6B0F28',
    letterSpacing: 3,
  },
  star: {
    fontSize: 20,
    color: '#C9A961',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: HEADER_HEIGHT,
    paddingBottom: 100,
  },
  carouselWrapper: {
    height: CAROUSEL_HEIGHT,
    marginBottom: 15,
  },
  carouselItem: {
    width: width,
    height: CAROUSEL_HEIGHT,
    position: 'relative',
  },
  carouselImage: {
    width: '100%',
    height: '100%',
  },
  carouselGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    justifyContent: 'flex-end',
    padding: 20,
  },
  carouselTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F5F1E8',
    marginBottom: 8,
  },
  carouselRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  carouselDots: {
    position: 'absolute',
    bottom: 15,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  dotActive: {
    backgroundColor: '#C9A961',
    width: 20,
  },
  marqueeContainer: {
    height: 32,
    marginHorizontal: 15,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#C9A961',
    borderRadius: 4,
    backgroundColor: 'rgba(10, 10, 10, 0.8)',
    justifyContent: 'center',
  },
  marqueeTextContainer: {
    flexDirection: 'row',
  },
  marqueeText: {
    fontSize: 11,
    color: '#C9A961',
    fontWeight: '600',
    letterSpacing: 1.5,
  },
  searchSection: {
    marginBottom: 15,
  },
  moviesSection: {
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#C9A961',
    letterSpacing: 2,
    marginBottom: 12,
  },
  cardContainer: {
    marginBottom: 12,
  },
  card: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  cardGradient: {
    borderRadius: 10,
  },
  cardContent: {
    flexDirection: 'row',
    padding: 10,
    gap: 12,
    alignItems: 'flex-start',
  },
  cardImageContainer: {
    width: 80,
    height: 120,
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: '#0A0A0A',
  },
  movieImage: {
    width: 80,
    height: 120,
  },
  cardInfo: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingVertical: 4,
    minHeight: 120,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 6,
    gap: 8,
  },
  movieTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F5F1E8',
    flex: 1,
    letterSpacing: 0.3,
  },
  chevronIcon: {
    opacity: 0.6,
    marginTop: 2,
  },
  ratingContainer: {
    marginBottom: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  tagChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    backgroundColor: 'rgba(212, 165, 116, 0.2)',
    borderWidth: 1.5,
    borderColor: 'rgba(212, 165, 116, 0.5)',
  },
  tagText: {
    fontSize: 10,
    color: '#F5E6D3',
    fontWeight: '600',
  },
  separator: {
    height: 0,
  },
});

export default MovieListScreen;
