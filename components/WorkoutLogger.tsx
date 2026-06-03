
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, ScrollView, SafeAreaView, Modal } from 'react-native';
import { Colors, Typography, Layout } from '../goqiiDesignSystem';

interface WorkoutLoggerProps {
  workoutTitle: string;
  onSave: (data: { photo: string | null; notes: string }) => void;
  onCancel: () => void;
}

const WorkoutLogger: React.FC<WorkoutLoggerProps> = ({ workoutTitle, onSave, onCancel }) => {
  const [photo, setPhoto] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  return (
    <Modal visible={true} animationType="slide">
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onCancel} style={styles.headerBtn}>
            <Text style={styles.icon}>close</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Journaling</Text>
          <View style={styles.headerBtn} />
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <Text style={styles.title}>Log Your <Text style={{color: Colors.primary}}>Progress</Text></Text>
          <Text style={styles.subtitle}>Protocol: {workoutTitle}</Text>

          <TouchableOpacity style={styles.photoContainer}>
            {photo ? (
              <Image source={{ uri: photo }} style={styles.photo} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <View style={styles.iconCircle}>
                  <Text style={styles.iconLarge}>photo_camera</Text>
                </View>
                <Text style={styles.photoLabel}>Capture your post-workout state</Text>
                <View style={styles.uploadBtn}>
                  <Text style={styles.uploadBtnText}>Upload Photo</Text>
                </View>
              </View>
            )}
          </TouchableOpacity>

          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Session Reflections</Text>
            <TextInput
              style={styles.input}
              multiline
              placeholder="How was the movement intensity?"
              value={notes}
              onChangeText={setNotes}
              placeholderTextColor={Colors.textLightGray}
            />
          </View>

          <TouchableOpacity 
            style={styles.saveBtn}
            onPress={() => onSave({ photo, notes })}
          >
            <Text style={styles.saveBtnText}>Finalize Log</Text>
            <Text style={styles.iconWhite}>check</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  header: { height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: Colors.separator },
  headerBtn: { width: 40 },
  headerTitle: { fontSize: 10, fontWeight: '900', color: Colors.textPrimary, textTransform: 'uppercase', letterSpacing: 1 },
  icon: { fontFamily: 'Material Icons Round', fontSize: 24, color: Colors.textLightGray },
  iconWhite: { fontFamily: 'Material Icons Round', fontSize: 20, color: Colors.white },
  iconLarge: { fontFamily: 'Material Icons Round', fontSize: 40, color: Colors.primary },
  content: { flex: 1 },
  contentContainer: { padding: 30 },
  title: { fontSize: 28, fontWeight: '900', color: Colors.textPrimary, textAlign: 'center', fontStyle: 'italic', textTransform: 'uppercase', marginBottom: 5 },
  subtitle: { fontSize: 12, color: Colors.textLightGray, textAlign: 'center', marginBottom: 40, textTransform: 'uppercase' },
  photoContainer: { width: '100%', aspectRatio: 4/5, backgroundColor: Colors.background, borderRadius: Layout.radius, borderStyle: 'dashed', borderWidth: 2, borderColor: Colors.border, overflow: 'hidden', marginBottom: 30 },
  photo: { width: '100%', height: '100%' },
  photoPlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary + '1A', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  photoLabel: { fontSize: 14, fontWeight: '700', color: Colors.textLightGray, textAlign: 'center', marginBottom: 20 },
  uploadBtn: { paddingHorizontal: 20, paddingVertical: 12, backgroundColor: Colors.white, borderRadius: Layout.fullRadius, borderWidth: 1, borderColor: Colors.border },
  uploadBtnText: { fontSize: 10, fontWeight: '900', color: Colors.textPrimary, textTransform: 'uppercase' },
  inputSection: { marginBottom: 30 },
  inputLabel: { fontSize: 10, fontWeight: '900', color: Colors.textLightGray, textTransform: 'uppercase', marginBottom: 10, paddingHorizontal: 5 },
  input: { backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.border, borderRadius: Layout.radius, padding: 20, height: 150, fontSize: 14, textAlignVertical: 'top' },
  saveBtn: { backgroundColor: Colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 20, borderRadius: Layout.fullRadius, gap: 10 },
  saveBtnText: { color: Colors.white, fontSize: 12, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5 },
});

export default WorkoutLogger;
