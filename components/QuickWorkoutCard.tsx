
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Typography, Layout } from '../goqiiDesignSystem';
import { Workout } from '../types';

interface QuickWorkoutCardProps {
  workout: Workout;
  onStart: (w: Workout) => void;
}

const QuickWorkoutCard: React.FC<QuickWorkoutCardProps> = ({ workout, onStart }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onStart(workout)}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: workout.imageUrl }} style={styles.image} />
        <View style={styles.durationBadge}>
          <Text style={styles.badgeText}>{workout.duration}</Text>
        </View>
        <View style={styles.targetBadge}>
          <Text style={styles.targetText}>{workout.target}</Text>
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{workout.title}</Text>
        <View style={styles.footer}>
          <Text style={styles.category}>{workout.category}</Text>
          <View style={styles.playBtn}>
            <Text style={styles.playIcon}>play_arrow</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 240,
    backgroundColor: Colors.white,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.separator,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 140,
    width: '100%',
    backgroundColor: '#eee',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  durationBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(255,255,255,0.85)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Layout.fullRadius,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '900',
    color: Colors.textPrimary,
    textTransform: 'uppercase',
  },
  targetBadge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Layout.fullRadius,
  },
  targetText: {
    fontSize: 9,
    fontWeight: '900',
    color: Colors.white,
    textTransform: 'uppercase',
  },
  content: {
    padding: 15,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 5,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textLightGray,
    textTransform: 'uppercase',
  },
  playBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary + '1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    fontFamily: 'Material Icons Round',
    fontSize: 20,
    color: Colors.primary,
  }
});

export default QuickWorkoutCard;
