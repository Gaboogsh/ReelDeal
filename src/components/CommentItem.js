import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useApp } from '../context/AppContext';
import PlaceholderImage from './PlaceholderImage';

const CommentItem = ({ comment, movieId, isReply = false }) => {
  const { likeComment, replyToComment, saveComment, userProfile } = useApp();
  const [showReplyInput, setShowReplyInput] = useState(false);
  const [replyText, setReplyText] = useState('');

  const handleReply = () => {
    if (replyText.trim()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      replyToComment(movieId, comment.id, replyText);
      setReplyText('');
      setShowReplyInput(false);
    }
  };

  const handleSave = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    saveComment(movieId, comment.id);
  };

  const isSaved = userProfile.savedComments.some(sc => sc.id === comment.id);

  return (
    <View style={[styles.container, isReply && styles.replyContainer]}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          {comment.avatar ? (
            <PlaceholderImage title={comment.username[0]} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>{comment.username[0]}</Text>
            </View>
          )}
        </View>
        <View style={styles.info}>
          <Text style={styles.username}>{comment.username}</Text>
          <Text style={styles.timestamp}>
            {new Date(comment.timestamp).toLocaleDateString()}
          </Text>
        </View>
      </View>

      <Text style={styles.text}>{comment.text}</Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            likeComment(movieId, comment.id);
          }}
          activeOpacity={0.7}
        >
          <Ionicons name="heart-outline" size={18} color="#C9A961" />
          <Text style={styles.actionText}>{comment.likes || 0}</Text>
        </TouchableOpacity>

        {!isReply && (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setShowReplyInput(!showReplyInput)}
            activeOpacity={0.7}
          >
            <Ionicons name="chatbubble-outline" size={18} color="#D4A574" />
            <Text style={styles.actionText}>Reply</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleSave}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={18}
            color={isSaved ? '#C9A961' : '#999'}
          />
          <Text style={styles.actionText}>Save</Text>
        </TouchableOpacity>
      </View>

      {showReplyInput && !isReply && (
        <View style={styles.replyInputContainer}>
          <TextInput
            style={styles.replyInput}
            placeholder="Write a reply..."
            placeholderTextColor="#666"
            value={replyText}
            onChangeText={setReplyText}
            multiline
          />
          <TouchableOpacity
            style={styles.replyButton}
            onPress={handleReply}
            activeOpacity={0.7}
          >
            <Text style={styles.replyButtonText}>Post</Text>
          </TouchableOpacity>
        </View>
      )}

      {comment.replies && comment.replies.length > 0 && (
        <View style={styles.repliesContainer}>
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              movieId={movieId}
              isReply={true}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(139, 21, 56, 0.05)',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(139, 21, 56, 0.2)',
  },
  replyContainer: {
    marginLeft: 30,
    backgroundColor: 'rgba(78, 205, 196, 0.03)',
    borderColor: 'rgba(78, 205, 196, 0.2)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatarContainer: {
    marginRight: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#6B0F28',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#F5F5F5',
    fontWeight: '700',
    fontSize: 16,
  },
  info: {
    flex: 1,
  },
  username: {
    color: '#C9A961',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  timestamp: {
    color: '#999',
    fontSize: 11,
  },
  text: {
    color: '#F5F5F5',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    color: '#CCC',
    fontSize: 12,
    fontWeight: '500',
  },
  replyInputContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  replyInput: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 8,
    padding: 12,
    color: '#F5F5F5',
    fontSize: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#333',
  },
  replyButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#6B0F28',
    borderWidth: 1,
    borderColor: '#C9A961',
  },
  replyButtonText: {
    color: '#F5F5F5',
    fontWeight: '700',
    fontSize: 13,
  },
  repliesContainer: {
    marginTop: 12,
  },
});

export default CommentItem;

