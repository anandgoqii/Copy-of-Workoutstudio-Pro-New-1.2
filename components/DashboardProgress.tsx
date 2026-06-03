
import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { Program } from '../types';
import { Colors, Typography, Layout } from '../goqiiDesignSystem';

interface DashboardProgressProps {
  planId: string | null;
  programs: Program[];
  onStartWorkout?: (workout: any) => void;
}

const API_HEADERS = {
  "Content-Type": "application/json",
  "X-API-Key": "cli_vtoUPTailUr1oIP82hP9dUxi",
  "X-API-Secret": "sk_hPgqG1LVqsAigTIGhJ0I5Azx9WpcZJ3PlqV7XItheMbNGRUF"
};

const DashboardProgress: React.FC<DashboardProgressProps> = ({ planId, programs, onStartWorkout }) => {
  const [detailedProgram, setDetailedProgram] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [completedWorkouts, setCompletedWorkouts] = useState<string[]>([]);
  
  const activePlan = useMemo(() => programs.find(p => p.id === planId), [programs, planId]);

  useEffect(() => {
    if (planId && planId !== 'none') {
      const fetchDetails = async () => {
        setIsLoading(true);
        try {
          const response = await fetch(`https://buwjiioqebbiwbvelqsn.supabase.co/functions/v1/api-workout-programs?id=${planId}`, { headers: API_HEADERS });
          if (response.ok) {
            const result = await response.json();
            setDetailedProgram(result.data);
          }
        } catch (error) {
          console.error(error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchDetails();
    }
  }, [planId]);

  if (!planId || planId === 'none') {
    return (
      <View style={styles.emptyContainer}>
         <View style={styles.iconContainer}>
            <Text style={styles.iconLarge}>rocket_launch</Text>
         </View>
         <Text style={styles.emptyTitle}>Deploy Protocol</Text>
         <Text style={styles.emptyDesc}>Initialize an AI-tailored protocol to deploy your wellness journey.</Text>
         <TouchableOpacity 
           style={styles.emptyBtn}
           onPress={() => {
             localStorage.removeItem('onboarding_complete');
             window.location.reload();
           }}
         >
            <Text style={styles.emptyBtnText}>Choose My Plan</Text>
         </TouchableOpacity>
      </View>
    );
  }

  const workouts = detailedProgram?.workouts || [];

  return (
    <View style={styles.container}>
      <View style={styles.activeCard}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.label}>Active Protocol</Text>
            <Text style={styles.programName}>{activePlan?.title || detailedProgram?.name}</Text>
          </View>
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>{activePlan?.level || 'Intermediate'}</Text>
          </View>
        </View>

        <View style={styles.progressSection}>
          <View style={styles.progressLabelRow}>
            <Text style={styles.progressLabel}>Completion</Text>
            <Text style={styles.progressValue}>0%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '0%' }]} />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Protocol Timeline</Text>
        
        {isLoading ? (
          <ActivityIndicator color={Colors.primary} style={{ marginVertical: 30 }} />
        ) : (
          <View style={styles.timeline}>
            {workouts.map((w: any, idx: number) => (
              <TouchableOpacity key={idx} style={styles.workoutRow} onPress={() => onStartWorkout?.(w)}>
                <View style={styles.workoutIndex}>
                  <Text style={styles.workoutIndexText}>{idx + 1}</Text>
                </View>
                <View style={styles.workoutInfo}>
                  <Text style={styles.workoutName}>{w.name}</Text>
                  <Text style={styles.workoutMeta}>{w.duration_minutes}m • {w.target_area}</Text>
                </View>
                <Text style={styles.iconSmall}>play_circle</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  emptyContainer: {
    backgroundColor: Colors.white,
    padding: 30,
    borderRadius: Layout.radius,
    borderWidth: 1,
    borderColor: Colors.primary + '33',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: { width: 60, height: 60, borderRadius: 30, backgroundColor: Colors.primary + '1A', alignItems: 'center', justifyContent: 'center', marginBottom: 15 },
  iconLarge: { fontFamily: 'Material Icons Round', fontSize: 32, color: Colors.primary },
  iconSmall: { fontFamily: 'Material Icons Round', fontSize: 24, color: Colors.primary },
  emptyTitle: { fontSize: 16, fontWeight: '900', color: Colors.textPrimary, textTransform: 'uppercase', marginBottom: 8 },
  emptyDesc: { fontSize: 12, color: Colors.textLightGray, textAlign: 'center', marginBottom: 20, textTransform: 'uppercase', letterSpacing: 0.5 },
  emptyBtn: { backgroundColor: Colors.primary, paddingHorizontal: 25, paddingVertical: 12, borderRadius: Layout.fullRadius },
  emptyBtnText: { color: Colors.white, fontSize: 10, fontWeight: '900', textTransform: 'uppercase' },
  activeCard: { backgroundColor: Colors.white, padding: 20, borderRadius: Layout.radius, borderWidth: 1, borderColor: Colors.separator },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  label: { fontSize: 9, fontWeight: '900', color: Colors.textLightGray, textTransform: 'uppercase', letterSpacing: 1 },
  programName: { fontSize: 16, fontWeight: '900', color: Colors.textPrimary, textTransform: 'uppercase', marginTop: 2 },
  levelBadge: { backgroundColor: Colors.primary + '1A', paddingHorizontal: 10, paddingVertical: 4, borderRadius: Layout.fullRadius },
  levelText: { color: Colors.primary, fontSize: 9, fontWeight: '900', textTransform: 'uppercase' },
  progressSection: { marginBottom: 25 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { fontSize: 10, fontWeight: '900', color: Colors.textPrimary, textTransform: 'uppercase' },
  progressValue: { fontSize: 10, fontWeight: '900', color: Colors.primary },
  progressBar: { height: 6, backgroundColor: Colors.background, borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: Colors.primary },
  sectionTitle: { fontSize: 10, fontWeight: '900', color: Colors.textLightGray, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 15 },
  timeline: { gap: 12 },
  workoutRow: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: Colors.background, borderRadius: Layout.radius10, borderWidth: 1, borderColor: Colors.border },
  workoutIndex: { width: 30, height: 30, borderRadius: 15, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  workoutIndexText: { fontSize: 12, fontWeight: '900', color: Colors.textPrimary },
  workoutInfo: { flex: 1 },
  workoutName: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  workoutMeta: { fontSize: 10, color: Colors.textLightGray, textTransform: 'uppercase' },
});

export default DashboardProgress;
