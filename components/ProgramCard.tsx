
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Program } from '../types';
import { Colors, Typography, Layout } from '../goqiiDesignSystem';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface ProgramCardProps {
  program: Program;
  onStart?: () => void;
}

const getLevelStyles = (level: string) => {
  const l = level?.toLowerCase() || '';
  if (l.includes('beginner')) return { bg: Colors.primary + '1A', text: Colors.primary, border: Colors.primary + '33' };
  if (l.includes('intermediate')) return { bg: '#FFF7ED', text: '#EA580C', border: '#FFEDD5' };
  if (l.includes('advanced') || l.includes('elite')) return { bg: '#FEF2F2', text: '#DC2626', border: '#FEE2E2' };
  return { bg: '#EFF6FF', text: '#2563EB', border: '#DBEAFE' };
};

const ProgramCard: React.FC<ProgramCardProps> = ({ program, onStart }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const levelStyles = getLevelStyles(program.level);

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsExpanded(!isExpanded);
  };

  return (
    <TouchableOpacity 
      activeOpacity={0.9}
      onPress={toggleExpand}
      style={[styles.container, isExpanded && styles.expandedContainer]}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: program.imageUrl || 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800' }}
          style={styles.image}
        />
        <View style={styles.overlay} />
        
        <View style={styles.topBadges}>
          {program.status === 'active' && (
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>Active Protocol</Text>
            </View>
          )}
          <View style={[styles.levelBadge, { backgroundColor: levelStyles.bg, borderColor: levelStyles.border }]}>
            <Text style={[styles.levelBadgeText, { color: levelStyles.text }]}>{program.level}</Text>
          </View>
        </View>

        <View style={styles.bottomInfo}>
          <Text style={styles.title}>{program.title}</Text>
          <View style={styles.statsRow}>
            <View style={styles.statChip}>
              <Text style={styles.statIcon}>calendar_today</Text>
              <Text style={styles.statText}>{program.durationWeeks} Weeks</Text>
            </View>
            <View style={styles.statChip}>
              <Text style={styles.statIcon}>event</Text>
              <Text style={styles.statText}>{program.sessionsPerWeek} Days/Week</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.actionRow}>
        <View style={styles.equipmentInfo}>
          <Text style={styles.label}>Equipment</Text>
          <Text style={styles.value}>{program.equipment || 'No Gear Required'}</Text>
        </View>
        <TouchableOpacity 
          style={styles.startButton}
          onPress={(e) => {
            e.stopPropagation();
            onStart?.();
          }}
        >
          <Text style={styles.startButtonText}>Start</Text>
          <Text style={styles.playIcon}>play_arrow</Text>
        </TouchableOpacity>
      </View>

      {isExpanded && (
        <View style={styles.expandedContent}>
          <View style={styles.divider} />
          <Text style={styles.label}>Protocol Brief</Text>
          <Text style={styles.description}>{program.description}</Text>
          
          <View style={styles.tagCloud}>
            {(program.tags || [program.level]).map(tag => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.separator,
    marginBottom: 15,
    overflow: 'hidden',
  },
  expandedContainer: {
    transform: [{ scale: 1.01 }],
  },
  imageWrapper: {
    height: 220,
    width: '100%',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  topBadges: {
    position: 'absolute',
    top: 15,
    left: 15,
    right: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  activeBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Layout.fullRadius,
  },
  activeBadgeText: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  levelBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Layout.fullRadius,
    borderWidth: 1,
  },
  levelBadgeText: {
    fontSize: 9,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  bottomInfo: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.white,
    marginBottom: 8,
    fontStyle: 'italic',
    textTransform: 'uppercase',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Layout.fullRadius,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  statIcon: {
    fontFamily: 'Material Icons Round',
    fontSize: 12,
    color: Colors.white,
    marginRight: 4,
  },
  statText: {
    fontSize: 9,
    fontWeight: '900',
    color: Colors.white,
    textTransform: 'uppercase',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
  },
  equipmentInfo: {
    flex: 1,
  },
  label: {
    fontSize: 9,
    fontWeight: '900',
    color: Colors.textLightGray,
    textTransform: 'uppercase',
    marginBottom: 2,
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  startButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: Layout.fullRadius,
  },
  startButtonText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
    marginRight: 5,
  },
  playIcon: {
    fontFamily: 'Material Icons Round',
    fontSize: 18,
    color: Colors.white,
  },
  expandedContent: {
    paddingHorizontal: 15,
    paddingBottom: 25,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.separator,
    marginBottom: 15,
  },
  description: {
    fontSize: 12,
    color: Colors.textPrimary,
    lineHeight: 18,
    marginBottom: 15,
  },
  tagCloud: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: Colors.background,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Layout.radius10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tagText: {
    fontSize: 8,
    fontWeight: '900',
    color: Colors.textLightGray,
    textTransform: 'uppercase',
  },
});

export default ProgramCard;
