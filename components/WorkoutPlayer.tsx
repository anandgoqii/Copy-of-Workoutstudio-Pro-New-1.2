
import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  Modal, 
  Dimensions,
  SafeAreaView
} from 'react-native';
import { Exercise } from '../types';
import WorkoutLogger from './WorkoutLogger';
import { Colors, Typography, Layout } from '../goqiiDesignSystem';

interface WorkoutPlayerProps {
  content: any; 
  onClose: () => void;
  onComplete?: (id: string) => void;
}

interface SetRecord {
  id: number;
  reps: number;
  weight: string;
  isCompleted: boolean;
}

const { width, height } = Dimensions.get('window');

const WorkoutPlayer: React.FC<WorkoutPlayerProps> = ({ content, onClose, onComplete }) => {
  const [showOverview, setShowOverview] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [timeLeft, setTimeLeft] = useState(2684); 
  const [isFinished, setIsFinished] = useState(false);
  const [showLogger, setShowLogger] = useState(false);
  const [cueIndex, setCueIndex] = useState(0);
  
  const getExercisesFromContent = (): Exercise[] => {
    if (content.programWorkouts && content.programWorkouts.length > 0) {
      return content.programWorkouts.map((w: any, idx: number) => ({
        id: w.id || `w-${idx}`,
        name: w.title || 'Movement',
        category: w.target || 'Strength',
        target: w.target || 'General',
        level: w.level || content.level || 'Intermediate',
        image: w.image || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400',
        video: w.video_url || '',
        cues: w.cues || ['Focus on form', 'Maintain tension', 'Controlled tempo']
      }));
    }
    return [
      {
        id: content.id || 'fallback-id',
        name: content.title || content.name || 'Active Session',
        category: content.category || 'Focus Session',
        target: content.target || 'General',
        level: content.level || 'Intermediate',
        image: content.imageUrl || content.image_url || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600',
        video: '',
        cues: ['Initialize protocol', 'Maintain intensity', 'Breathe through the effort']
      }
    ];
  };

  const sessionExercises = useRef<Exercise[]>(getExercisesFromContent()).current;
  const isRestDay = sessionExercises[0]?.id === 'rest-day';
  const activeExercise = sessionExercises[currentIndex];

  const [sets, setSets] = useState<SetRecord[]>([
    { id: 1, reps: 12, weight: 'BW', isCompleted: false },
    { id: 2, reps: 12, weight: 'BW', isCompleted: false },
    { id: 3, reps: 12, weight: 'BW', isCompleted: false },
  ]);

  useEffect(() => {
    let interval: any;
    if (!showOverview && isActive && timeLeft > 0 && !isRestDay) {
      interval = setInterval(() => setTimeLeft(p => p - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, showOverview, isRestDay]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (showLogger) {
    return <WorkoutLogger 
      workoutTitle={content.title || content.name} 
      onSave={() => onComplete?.(content.id)} 
      onCancel={() => setShowLogger(false)} 
    />;
  }

  return (
    <Modal visible={true} animationType="slide" presentationStyle="fullScreen">
      <SafeAreaView style={styles.container}>
        {showOverview ? (
          <View style={styles.overview}>
            <Image source={{ uri: content.imageUrl || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200' }} style={styles.heroImage} />
            <TouchableOpacity style={styles.backBtn} onPress={onClose}>
              <Text style={styles.icon}>arrow_back</Text>
            </TouchableOpacity>
            
            <View style={styles.overviewCard}>
              <Text style={styles.overviewTitle}>{content.title || content.name}</Text>
              <Text style={styles.overviewDesc}>{content.description || 'Initialize your elite performance protocol.'}</Text>
              
              <TouchableOpacity style={styles.primaryBtn} onPress={() => setShowOverview(false)}>
                <Text style={styles.primaryBtnText}>Start Workout</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : isFinished ? (
          <View style={styles.centered}>
             <View style={styles.successIcon}><Text style={styles.iconWhite}>check</Text></View>
             <Text style={Typography.h2}>Goal Reached!</Text>
             <TouchableOpacity style={styles.primaryBtn} onPress={() => setShowLogger(true)}>
                <Text style={styles.primaryBtnText}>Log Session</Text>
             </TouchableOpacity>
          </View>
        ) : (
          <ScrollView style={styles.playerScroll}>
            <View style={styles.playerHeader}>
              <TouchableOpacity onPress={() => setShowOverview(true)}><Text style={styles.icon}>info</Text></TouchableOpacity>
              <Text style={styles.playerTitle}>Step {currentIndex + 1} of {sessionExercises.length}</Text>
              <TouchableOpacity onPress={onClose}><Text style={styles.icon}>close</Text></TouchableOpacity>
            </View>

            <View style={styles.timerContainer}>
               <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
               <Text style={styles.timerLabel}>Session Timer</Text>
            </View>

            <View style={styles.exerciseCard}>
              <Image source={{ uri: activeExercise.image }} style={styles.exerciseImage} />
              <Text style={styles.exerciseName}>{activeExercise.name}</Text>
              
              <View style={styles.setsList}>
                {sets.map(set => (
                  <TouchableOpacity 
                    key={set.id} 
                    style={[styles.setRow, set.isCompleted && styles.setRowActive]}
                    onPress={() => setSets(prev => prev.map(s => s.id === set.id ? { ...s, isCompleted: !s.isCompleted } : s))}
                  >
                    <Text style={styles.setText}>Set {set.id}: {set.reps} Reps</Text>
                    <Text style={styles.iconPrimary}>{set.isCompleted ? 'check_circle' : 'radio_button_unchecked'}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <TouchableOpacity 
              style={styles.nextBtn} 
              onPress={() => {
                if (currentIndex < sessionExercises.length - 1) setCurrentIndex(p => p + 1);
                else setIsFinished(true);
              }}
            >
              <Text style={styles.primaryBtnText}>
                {currentIndex === sessionExercises.length - 1 ? 'Finish' : 'Next Movement'}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        )}
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  overview: { flex: 1 },
  heroImage: { width: '100%', height: '40%' },
  backBtn: { position: 'absolute', top: 50, left: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.3)', alignItems: 'center', justifyContent: 'center' },
  icon: { fontFamily: 'Material Icons Round', fontSize: 24, color: Colors.textPrimary },
  iconWhite: { fontFamily: 'Material Icons Round', fontSize: 32, color: Colors.white },
  iconPrimary: { fontFamily: 'Material Icons Round', fontSize: 24, color: Colors.primary },
  overviewCard: { flex: 1, padding: 30, backgroundColor: Colors.white, borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -30 },
  overviewTitle: { fontSize: 28, fontWeight: '900', color: Colors.textPrimary, fontStyle: 'italic', marginBottom: 15 },
  overviewDesc: { fontSize: 14, color: Colors.textLightGray, lineHeight: 22, marginBottom: 30 },
  primaryBtn: { backgroundColor: Colors.primary, paddingVertical: 20, borderRadius: Layout.fullRadius, alignItems: 'center', justifyContent: 'center' },
  primaryBtnText: { color: Colors.white, fontSize: 14, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5 },
  playerScroll: { flex: 1, padding: 20 },
  playerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  playerTitle: { fontSize: 12, fontWeight: '900', color: Colors.primary, textTransform: 'uppercase' },
  timerContainer: { alignItems: 'center', marginVertical: 20 },
  timerText: { fontSize: 48, fontWeight: '900', fontStyle: 'italic', color: Colors.textPrimary },
  timerLabel: { fontSize: 10, fontWeight: '900', color: Colors.textLightGray, textTransform: 'uppercase' },
  exerciseCard: { backgroundColor: Colors.background, borderRadius: Layout.radius, overflow: 'hidden', marginBottom: 20 },
  exerciseImage: { width: '100%', height: 200 },
  exerciseName: { fontSize: 18, fontWeight: '900', color: Colors.textPrimary, padding: 15, textTransform: 'uppercase' },
  setsList: { padding: 15, gap: 10 },
  setRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: Colors.white, padding: 15, borderRadius: Layout.radius10, borderWidth: 1, borderColor: Colors.border },
  setRowActive: { borderColor: Colors.primary, backgroundColor: Colors.primary + '05' },
  setText: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  nextBtn: { backgroundColor: Colors.textPrimary, paddingVertical: 20, borderRadius: Layout.fullRadius, alignItems: 'center', marginBottom: 40 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  successIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: 20 }
});

export default WorkoutPlayer;
