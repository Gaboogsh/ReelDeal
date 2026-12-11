import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { movies as initialMovies } from '../data/moviesData';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [movies, setMovies] = useState(initialMovies);
  const [userProfile, setUserProfile] = useState({
    id: 1,
    username: 'FilmEnthusiast',
    displayName: 'Movie Lover',
    bio: 'Passionate about cinema',
    avatar: null,
    favoriteMovies: [],
    watchlist: [],
    reviews: [],
    savedComments: [],
    savedReviews: [],
    achievements: [],
    streak: 0,
    totalWatchTime: 0,
    favoriteGenres: [],
    lastActiveDate: new Date().toISOString(),
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState([]);

  useEffect(() => {
    checkAuth();
    loadUserData();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      saveUserData();
    }
  }, [userProfile, movies, isAuthenticated]);

  const checkAuth = async () => {
    try {
      const authStatus = await AsyncStorage.getItem('isAuthenticated');
      const savedUser = await AsyncStorage.getItem('currentUser');
      if (authStatus === 'true' && savedUser) {
        setIsAuthenticated(true);
        setUserProfile(JSON.parse(savedUser));
      }
    } catch (error) {
      console.error('Error checking auth:', error);
    }
  };

  const login = async (username, password) => {
    try {
      const users = await AsyncStorage.getItem('users');
      const usersList = users ? JSON.parse(users) : [];
      const user = usersList.find(u => u.username === username && u.password === password);
      
      if (user) {
        setIsAuthenticated(true);
        setUserProfile(user);
        await AsyncStorage.setItem('isAuthenticated', 'true');
        await AsyncStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true };
      }
      return { success: false, error: 'Invalid credentials' };
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const register = async (username, password, displayName) => {
    try {
      const users = await AsyncStorage.getItem('users');
      const usersList = users ? JSON.parse(users) : [];
      
      if (usersList.find(u => u.username === username)) {
        return { success: false, error: 'Username already exists' };
      }

      const newUser = {
        id: Date.now(),
        username,
        displayName: displayName || username,
        bio: '',
        avatar: null,
        favoriteMovies: [],
        watchlist: [],
        reviews: [],
        savedComments: [],
        savedReviews: [],
        achievements: [],
        streak: 0,
        totalWatchTime: 0,
        favoriteGenres: [],
        lastActiveDate: new Date().toISOString(),
      };

      usersList.push({ ...newUser, password });
      await AsyncStorage.setItem('users', JSON.stringify(usersList));
      
      setIsAuthenticated(true);
      setUserProfile(newUser);
      await AsyncStorage.setItem('isAuthenticated', 'true');
      await AsyncStorage.setItem('currentUser', JSON.stringify(newUser));
      
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Registration failed' };
    }
  };

  const logout = async () => {
    setIsAuthenticated(false);
    await AsyncStorage.removeItem('isAuthenticated');
    await AsyncStorage.removeItem('currentUser');
  };

  const loadUserData = async () => {
    try {
      const savedProfile = await AsyncStorage.getItem('currentUser');
      const savedMovies = await AsyncStorage.getItem('movies');
      
      if (savedProfile) {
        setUserProfile(JSON.parse(savedProfile));
      }
      if (savedMovies) {
        setMovies(JSON.parse(savedMovies));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const saveUserData = async () => {
    try {
      await AsyncStorage.setItem('currentUser', JSON.stringify(userProfile));
      await AsyncStorage.setItem('movies', JSON.stringify(movies));
    } catch (error) {
      console.error('Error saving user data:', error);
    }
  };

  const toggleLike = (movieId) => {
    setMovies(prevMovies =>
      prevMovies.map(movie =>
        movie.id === movieId
          ? { ...movie, isLiked: !movie.isLiked }
          : movie
      )
    );
  };

  const toggleFavorite = (movieId) => {
    const isFavorite = userProfile.favoriteMovies.includes(movieId);
    setUserProfile(prev => ({
      ...prev,
      favoriteMovies: isFavorite
        ? prev.favoriteMovies.filter(id => id !== movieId)
        : [...prev.favoriteMovies, movieId]
    }));
    setMovies(prevMovies =>
      prevMovies.map(movie =>
        movie.id === movieId
          ? { ...movie, isFavorite: !movie.isFavorite }
          : movie
      )
    );
  };

  const toggleWatchlist = (movieId) => {
    const inWatchlist = userProfile.watchlist.includes(movieId);
    setUserProfile(prev => ({
      ...prev,
      watchlist: inWatchlist
        ? prev.watchlist.filter(id => id !== movieId)
        : [...prev.watchlist, movieId]
    }));
    setMovies(prevMovies =>
      prevMovies.map(movie =>
        movie.id === movieId
          ? { ...movie, inWatchlist: !movie.inWatchlist }
          : movie
      )
    );
  };

  const addComment = (movieId, comment) => {
    setMovies(prevMovies =>
      prevMovies.map(movie =>
        movie.id === movieId
          ? {
              ...movie,
              comments: [
                ...(Array.isArray(movie.comments) ? movie.comments.filter(c => c.id && c.text) : []),
                {
                  id: Date.now(),
                  userId: userProfile.id,
                  username: userProfile.displayName,
                  avatar: userProfile.avatar,
                  text: comment,
                  timestamp: new Date().toISOString(),
                  likes: 0,
                  replies: [],
                  isSaved: false,
                }
              ]
            }
          : movie
      )
    );
  };

  const likeComment = (movieId, commentId) => {
    setMovies(prevMovies =>
      prevMovies.map(movie =>
        movie.id === movieId
          ? {
              ...movie,
              comments: (Array.isArray(movie.comments) ? movie.comments : []).map(comment =>
                comment.id === commentId
                  ? { ...comment, likes: (comment.likes || 0) + 1 }
                  : comment
              )
            }
          : movie
      )
    );
  };

  const replyToComment = (movieId, commentId, replyText) => {
    setMovies(prevMovies =>
      prevMovies.map(movie =>
        movie.id === movieId
          ? {
              ...movie,
              comments: (Array.isArray(movie.comments) ? movie.comments : []).map(comment =>
                comment.id === commentId
                  ? {
                      ...comment,
                      replies: [
                        ...(Array.isArray(comment.replies) ? comment.replies : []),
                        {
                          id: Date.now(),
                          userId: userProfile.id,
                          username: userProfile.displayName,
                          avatar: userProfile.avatar,
                          text: replyText,
                          timestamp: new Date().toISOString(),
                          likes: 0,
                        }
                      ]
                    }
                  : comment
              )
            }
          : movie
      )
    );
  };

  const saveComment = (movieId, commentId) => {
    const movie = movies.find(m => m.id === movieId);
    const comments = Array.isArray(movie?.comments) ? movie.comments : [];
    const comment = comments.find(c => c && c.id === commentId);
    
    if (comment && !userProfile.savedComments.find(sc => sc && sc.id === commentId)) {
      setUserProfile(prev => ({
        ...prev,
        savedComments: [...(Array.isArray(prev.savedComments) ? prev.savedComments : []), { movieId, ...comment }]
      }));
    }
  };

  const addReview = (movieId, rating, comment) => {
    const review = {
      id: Date.now(),
      movieId,
      movieName: movies.find(m => m.id === movieId)?.name,
      rating,
      comment,
      timestamp: new Date().toISOString(),
    };
    
    setUserProfile(prev => ({
      ...prev,
      reviews: [review, ...prev.reviews]
    }));

    setMovies(prevMovies =>
      prevMovies.map(movie =>
        movie.id === movieId
          ? {
              ...movie,
              rating: rating,
              comments: movie.comments || [],
            }
          : movie
      )
    );
  };

  const updateReview = (reviewId, rating, comment) => {
    setUserProfile(prev => ({
      ...prev,
      reviews: prev.reviews.map(review =>
        review.id === reviewId
          ? { ...review, rating, comment, timestamp: new Date().toISOString() }
          : review
      )
    }));

    const review = userProfile.reviews.find(r => r.id === reviewId);
    if (review) {
      setMovies(prevMovies =>
        prevMovies.map(movie =>
          movie.id === review.movieId
            ? { ...movie, rating: rating }
            : movie
        )
      );
    }
  };

  const deleteReview = (reviewId) => {
    const review = userProfile.reviews.find(r => r.id === reviewId);
    setUserProfile(prev => ({
      ...prev,
      reviews: prev.reviews.filter(r => r.id !== reviewId)
    }));

    if (review) {
      setMovies(prevMovies =>
        prevMovies.map(movie =>
          movie.id === review.movieId
            ? { ...movie, rating: 0 }
            : movie
        )
      );
    }
  };

  const updateProfile = (profileData) => {
    setUserProfile(prev => ({ ...prev, ...profileData }));
  };

  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilters.length === 0 || 
      activeFilters.some(filter => movie.tags && movie.tags.includes(filter));
    return matchesSearch && matchesFilter;
  });

  return (
    <AppContext.Provider
      value={{
        movies: filteredMovies,
        allMovies: movies,
        userProfile,
        isAuthenticated,
        searchQuery,
        setSearchQuery,
        activeFilters,
        setActiveFilters,
        login,
        register,
        logout,
        toggleLike,
        toggleFavorite,
        toggleWatchlist,
        addComment,
        likeComment,
        replyToComment,
        saveComment,
        addReview,
        updateReview,
        deleteReview,
        updateProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
