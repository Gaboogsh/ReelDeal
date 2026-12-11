import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import ImageZoomViewer from './ImageZoomViewer';

const { width } = Dimensions.get('window');
const GALLERY_ITEM_SIZE = (width - 60) / 3;

const ImageGallery = ({ images, title }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [zoomVisible, setZoomVisible] = useState(false);
  const [imageLoading, setImageLoading] = useState({});

  const handleImagePress = (imageUri) => {
    setSelectedImage(imageUri);
    setZoomVisible(true);
  };

  const renderImageItem = ({ item, index }) => {
    const imageSource = typeof item === 'string' 
      ? { uri: item } 
      : typeof item === 'number'
      ? item
      : item;
    const isLoading = imageLoading[index];

    return (
      <TouchableOpacity
        style={styles.imageItem}
        onPress={() => handleImagePress(item)}
        activeOpacity={0.8}
      >
        <Image
          source={imageSource}
          style={styles.galleryImage}
          resizeMode="cover"
          onLoadStart={() => setImageLoading(prev => ({ ...prev, [index]: true }))}
          onLoad={() => setImageLoading(prev => ({ ...prev, [index]: false }))}
        />
        {isLoading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="small" color="#C9A961" />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  if (!images || images.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No images available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={images}
        renderItem={renderImageItem}
        keyExtractor={(item, index) => `gallery-${index}`}
        numColumns={3}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
      <ImageZoomViewer
        visible={zoomVisible}
        imageUri={selectedImage}
        onClose={() => {
          setZoomVisible(false);
          setSelectedImage(null);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 15,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  imageItem: {
    width: GALLERY_ITEM_SIZE,
    height: GALLERY_ITEM_SIZE * 1.5,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#1A1815',
    borderWidth: 1,
    borderColor: 'rgba(107, 15, 40, 0.2)',
  },
  galleryImage: {
    width: '100%',
    height: '100%',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 10, 10, 0.5)',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#999',
    fontSize: 14,
  },
});

export default ImageGallery;

