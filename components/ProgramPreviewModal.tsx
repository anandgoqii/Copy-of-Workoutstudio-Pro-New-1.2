
import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Image, 
  ScrollView, 
  Modal, 
  SafeAreaView,
  Dimensions
} from 'react-native';
import { Colors, Typography, Layout } from '../goqiiDesignSystem';

const { height } = Dimensions.get('window');

interface ProgramPreviewModalProps {
  program: any;
  onClose: () => void;
  onStart: (program: any) => void;
}

const ProgramPreviewModal: React.FC<ProgramPreviewModalProps> = ({ program, onClose, onStart }) => {
  const workouts = program.workouts || [];

  return (
    <Modal visible={true} transparent animationType="slide">
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.dismissArea} activeOpacity={1} onPress={onClose} />
        <View style={styles.modalContent}>
          <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
            <View style={styles.heroArea}>
              <Image 
                source={{ uri: program.image_url || program.imageUrl || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800' }} 
                style={styles.heroImage} 
              />
              <View style={styles.heroOverlay} />
              <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.iconClose}>close</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.body}>
              <View style={styles.tagRow}>
                <View style={styles.levelTag}>
                  <Text style={styles.tagText}>{program.fitness_level || program.level}</Text>
                </View>
                <View style={styles.goalTag}>
                  <Text style={[styles.tagText, {color: '#2563EB'}]}>{program.goal || 'General Fitness'}</Text>
                </View>
              </View>

              <Text style={styles.title}>{program.name || program.title}</Text>
              <Text style={styles.description}>{program.description}</Text>

              <View style={styles.scheduleHeader}>
                <Text style={styles.scheduleLabel}>Generated Protocol</Text>
                <Text style={styles.scheduleSub}>Week 1 Overview</Text>
              </View>

              <View style={styles.workoutList}>
                {workouts.length > 0 ? workouts.map((workout: any, idx: number) => (
                  <View key={workout.id || idx} style={styles.workoutItem}>
                    <Image 
                      source={{ uri: workout.image_url || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=200' }} 
                      style={styles.workoutThumb} 
                    />
                    <View style={styles.workoutInfo}>
                      <View style={styles.workoutMeta}>
                        <Text style={styles.dayLabel}>Day {idx + 1}</Text>
                        <View style={styles.dot} />
                        <Text style={styles.durationLabel}>{workout.duration_minutes || workout.duration || '20'} Min</Text>
                      </View>
                      <Text style={styles.workoutName}>{workout.name || workout.title}</Text>
                    </View>
                    <Text style={styles.iconChevron}>chevron_right</Text>
                  </View>
                )) : (
                  <View style={styles.emptyState}>
                    <Text style={styles.iconEmpty}>event_busy</Text>
                    <Text style={styles.emptyText}>Rest Cycle Active</Text>
                  </View>
                )}
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity style={styles.primaryBtn} onPress={() => onStart(program)}>
              <Text style={styles.primaryBtnText}>Start Program</Text>
              <Text style={styles.iconSmall}>play_arrow</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn} onPress={onClose}>
              <Text style={styles.secondaryBtnText}>Skip Plan</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  dismissArea: { ...StyleSheet.absoluteFillObject },
  modalContent: { height: '92%', backgroundColor: Colors.white, borderTopLeftRadius: 30, borderTopRightRadius: 30, overflow: 'hidden' },
  heroArea: { height: 200, width: '100%' },
  heroImage: { width: '100%', height: '100%' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.2)' },
  closeBtn: { position: 'absolute', top: 20, right: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  iconClose: { fontFamily: 'Material Icons Round', fontSize: 24, color: Colors.white },
  iconChevron: { fontFamily: 'Material Icons Round', fontSize: 24, color: Colors.border },
  iconSmall: { fontFamily: 'Material Icons Round', fontSize: 18, color: Colors.white },
  iconEmpty: { fontFamily: 'Material Icons Round', fontSize: 32, color: Colors.textLightGray, marginBottom: 8 },
  body: { padding: 30 },
  tagRow: { flexDirection: 'row', gap: 10, marginBottom: 15 },
  levelTag: { backgroundColor: Colors.primary + '1A', paddingHorizontal: 12, paddingVertical: 6, borderRadius: Layout.fullRadius, borderWidth: 1, borderColor: Colors.primary + '33' },
  goalTag: { backgroundColor: '#EFF6FF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: Layout.fullRadius, borderWidth: 1, borderColor: '#DBEAFE' },
  tagText: { fontSize: 10, fontWeight: '900', color: Colors.primary, textTransform: 'uppercase', letterSpacing: 1 },
  title: { fontSize: 26, fontWeight: '900', color: Colors.textPrimary, fontStyle: 'italic', textTransform: 'uppercase', marginBottom: 15 },
  description: { fontSize: 13, color: Colors.textLightGray, lineHeight: 22, marginBottom: 30 },
  scheduleHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', borderBottomWidth: 1, borderBottomColor: Colors.separator, paddingBottom: 10, marginBottom: 20 },
  scheduleLabel: { fontSize: 10, fontWeight: '900', color: Colors.textLightGray, textTransform: 'uppercase' },
  scheduleSub: { fontSize: 10, fontWeight: '900', color: Colors.primary, textTransform: 'uppercase' },
  workoutList: { gap: 12 },
  workoutItem: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: Layout.radius, backgroundColor: Colors.background, borderWidth: 1, borderColor: Colors.separator },
  workoutThumb: { width: 48, height: 48, borderRadius: Layout.radius10, marginRight: 15 },
  workoutInfo: { flex: 1 },
  workoutMeta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 },
  dayLabel: { fontSize: 9, fontWeight: '900', color: Colors.primary, textTransform: 'uppercase' },
  durationLabel: { fontSize: 9, fontWeight: '900', color: Colors.textLightGray, textTransform: 'uppercase' },
  dot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: Colors.border },
  workoutName: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  emptyState: { padding: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.background, borderRadius: Layout.radius, borderStyle: 'dashed', borderWidth: 1, borderColor: Colors.border },
  emptyText: { fontSize: 10, fontWeight: '900', color: Colors.textLightGray, textTransform: 'uppercase' },
  footer: { padding: 30, borderTopWidth: 1, borderTopColor: Colors.separator, gap: 12 },
  primaryBtn: { backgroundColor: Colors.primary, paddingVertical: 18, borderRadius: Layout.fullRadius, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  primaryBtnText: { color: Colors.white, fontSize: 14, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1 },
  secondaryBtn: { backgroundColor: Colors.background, paddingVertical: 18, borderRadius: Layout.fullRadius, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.separator },
  secondaryBtnText: { color: Colors.textLightGray, fontSize: 14, fontWeight: '900', textTransform: 'uppercase' }
});

export default ProgramPreviewModal;
