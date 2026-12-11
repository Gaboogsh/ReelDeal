import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  Animated,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import PlaceholderImage from './PlaceholderImage';

const { width } = Dimensions.get('window');

const ImageCarousel = ({ images, title, autoRotate = false, autoRotateInterval = 3000, style, onImagePress }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const scrollViewRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const [imageErrors, setImageErrors] = useState({});
  const [imageLoading, setImageLoading] = useState({});

  useEffect(() => {
    if (!autoRotate || !images || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, autoRotateInterval);

    return () => clearInterval(interval);
  }, [images, autoRotateInterval, autoRotate]);

  useEffect(() => {
    if (scrollViewRef.current && images && images.length > 1 && autoRotate) {
      scrollViewRef.current.scrollTo({
        x: currentIndex * width,
        animated: true,
      });
    }

    if (images && images.length > 1) {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0.5,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [currentIndex, autoRotate]);

  const handleImageError = (index, error) => {
    console.log(`Image ${index} failed to load`);
    setImageErrors(prev => ({ ...prev, [index]: true }));
    setImageLoading(prev => ({ ...prev, [index]: false }));
  };

  const handleImageLoadStart = (index) => {
    setImageLoading(prev => ({ ...prev, [index]: true }));
  };

  const handleImageLoad = (index) => {
    setImageLoading(prev => ({ ...prev, [index]: false }));
  };

  const handleImagePress = (imageUri) => {
    if (onImagePress && typeof onImagePress === 'function') {
      onImagePress(imageUri);
    }
  };

  const validImages = (images || []).filter((img, idx) => {
    if (!img || img === '' || img === null || img === undefined) return false;
    if (imageErrors[idx]) return false;
    return true;
  });

  if (!images || images.length === 0 || validImages.length === 0) {
    return <PlaceholderImage title={title || 'Movie'} style={style} />;
  }

  if (validImages.length === 1) {
    const imageSource = typeof validImages[0] === 'string' 
      ? { uri: validImages[0] }
      : typeof validImages[0] === 'number'
      ? validImages[0]
      : validImages[0];
    
    const isLoading = imageLoading[0];
    
    return (
      <View style={[styles.singleImageContainer, style]}>
        <TouchableOpacity
          style={styles.imageWrapper}
          onPress={() => handleImagePress(validImages[0])}
          activeOpacity={0.9}
          disabled={!onImagePress}
        >
          {isLoading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#C9A961" />
            </View>
          )}
          <Image 
            source={imageSource} 
            style={styles.image} 
            resizeMode="cover"
            onError={(e) => {
              handleImageError(0, e);
            }}
            onLoadStart={() => handleImageLoadStart(0)}
            onLoad={() => handleImageLoad(0)}
          />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <Animated.ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={!autoRotate}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        style={styles.scrollView}
      >
        {validImages.map((image, index) => {
          const imageSource = typeof image === 'string' 
            ? { uri: image }
            : typeof image === 'number'
            ? image
            : image;
          const isLoading = imageLoading[index];
          
          return (
            <TouchableOpacity
              key={index}
              style={styles.imageWrapper}
              onPress={() => handleImagePress(image)}
              activeOpacity={0.9}
              disabled={!onImagePress}
            >
              {isLoading && (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color="#C9A961" />
                </View>
              )}
              <Image
                source={imageSource}
                style={styles.image}
                resizeMode="cover"
                onError={(e) => {
                  handleImageError(index, e);
                }}
                onLoadStart={() => handleImageLoadStart(index)}
                onLoad={() => handleImageLoad(index)}
              />
            </TouchableOpacity>
          );
        })}
      </Animated.ScrollView>
      
      {validImages.length > 1 && (
        <View style={styles.dotsContainer}>
          {validImages.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index && styles.dotActive,
              ]}
            />
          ))}
        </View>
      )}
      
      <LinearGradient
        colors={['transparent', 'rgba(10, 10, 10, 0.3)']}
        style={styles.overlay}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'relative',
  },
  singleImageContainer: {
    width: '100%',
    height: '100%',
  },
  scrollView: {
    width: width,
  },
  imageWrapper: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0A0A0A',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: '#0A0A0A',
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 10, 10, 0.7)',
    zIndex: 1,
  },
  dotsContainer: {
    position: 'absolute',
    bottom: 10,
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
    shadowColor: '#C9A961',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 50,
    pointerEvents: 'none',
  },
});

export default ImageCarousel;
