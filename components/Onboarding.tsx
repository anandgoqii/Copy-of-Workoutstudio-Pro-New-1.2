
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView, 
  Image, 
  Dimensions,
  ActivityIndicator
} from 'react-native';
import { Program } from '../types';
import ProgramPreviewModal from './ProgramPreviewModal';
import { Colors, Typography, Layout } from '../goqiiDesignSystem';

const { width } = Dimensions.get('window');

interface OnboardingProps {
  onComplete: (goal: string, trainingMode: string, planId: string) => void;
  programs: Program[];
}

const API_HEADERS = {
  "Content-Type": "application/json",
  "X-API-Key": "cli_vtoUPTailUr1oIP82hP9dUxi",
  "X-API-Secret": "sk_hPgqG1LVqsAigTIGhJ0I5Azx9WpcZJ3PlqV7XItheMbNGRUF"
};

const GOALS = [
  { label: 'Weight Loss', icon: 'trending_down' },
  { label: 'Strength', icon: 'bolt' },
  { label: 'Tone', icon: 'auto_awesome' },
  { label: 'Mobility & Flexibility', icon: 'self_improvement' },
  { label: 'Back/Knee Pain Relief', icon: 'healing' },
  { label: 'Gain Muscles', icon: 'fitness_center' },
  { label: 'Cardio', icon: 'favorite' },
  { label: 'Endurance', icon: 'timer' },
  { label: 'General Fitness', icon: 'directions_run' },
  { label: 'Senior-Friendly Workouts', icon: 'elderly' }
];

const TRAINING_MODES = [
  { label: 'Bodyweight only', icon: 'accessibility_new' },
  { label: 'Dumbbells', icon: 'fitness_center' },
  { label: 'Basic equipment', icon: 'home' },
  { label: 'Cable machine only', icon: 'reorder' },
  { label: 'Full Gym', icon: 'apartment' }
];

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, programs }) => {
  const [step, setStep] = useState(1);
  const [selectedGoal, setSelectedGoal] = useState('');
  const [selectedTrainingMode, setSelectedTrainingMode] = useState('');
  const [generationProgress, setGenerationProgress] = useState(0);
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [previewProgram, setPreviewProgram] = useState<any>(null);
  const [loadingMsg, setLoadingMsg] = useState('Analyzing biometric intent...');

  useEffect(() => {
    if (step === 4) {
      const interval = setInterval(() => {
        setGenerationProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep(5), 500);
            return 100;
          }
          return prev + 2;
        });
      }, 50);

      const msgInterval = setInterval(() => {
        const msgs = [
          'Scanning movement patterns...',
          'Optimizing load progression...',
          'Selecting equipment blocks...',
          'Calibrating intensity spikes...',
          'Finalizing your elite protocol...'
        ];
        setLoadingMsg(msgs[Math.floor(Math.random() * msgs.length)]);
      }, 800);

      return () => {
        clearInterval(interval);
        clearInterval(msgInterval);
      };
    }
  }, [step]);

  const fetchProgramDetails = async (id: string) => {
    try {
      const response = await fetch(
        `https://buwjiioqebbiwbvelqsn.supabase.co/functions/v1/api-workout-programs?id=${id}`,
        { method: "GET", headers: API_HEADERS }
      );
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);
      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error("Program Details API Error:", error);
      return null;
    }
  };

  const handleGoalSelect = (goal: string) => {
    setSelectedGoal(goal);
    setTimeout(() => setStep(3), 300);
  };

  const handleTrainingModeSelect = (mode: string) => {
    setSelectedTrainingMode(mode);
    setTimeout(() => setStep(4), 300);
  };

  const selectAndComplete = (planId: string) => {
    setSelectedPlanId(planId);
    setTimeout(() => {
      onComplete(selectedGoal, selectedTrainingMode, planId);
    }, 300);
  };

  const handleViewDetails = async (planId: string) => {
    const details = await fetchProgramDetails(planId);
    if (details) {
      setPreviewProgram(details);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {step === 1 && (
          <View style={styles.stepContainer}>
            <View style={styles.centerContent}>
              <View style={styles.iconCircle}>
                <Text style={styles.iconLarge}>auto_awesome</Text>
              </View>
              <Text style={styles.welcomeTitle}>
                Let's <Text style={{color: Colors.primary}}>Personalise</Text> Your Workout Experience
              </Text>
              <Text style={styles.welcomeSubtitle}>
                Elite performance starts with a plan tailored to your body's specific needs and goals.
              </Text>
            </View>
            <TouchableOpacity style={styles.mainBtn} onPress={() => setStep(2)}>
              <Text style={styles.mainBtnText}>Get Started</Text>
              <Text style={styles.iconSmall}>east</Text>
            </TouchableOpacity>
          </View>
        )}

        {(step === 2 || step === 3) && (
          <View style={styles.stepContainer}>
            <View style={styles.header}>
              <TouchableOpacity onPress={() => setStep(step - 1)}>
                <Text style={styles.iconNav}>arrow_back</Text>
              </TouchableOpacity>
              <View style={styles.headerTextWrapper}>
                <Text style={styles.stepTitle}>
                  {step === 2 ? "What's your main " : "How would you primarily "}
                  <Text style={{color: Colors.primary}}>{step === 2 ? "fitness Goal?" : "Train?"}</Text>
                </Text>
                <Text style={styles.stepSubtitle}>
                  {step === 2 ? "Select one focus area" : "Select your equipment preference"}
                </Text>
              </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollList}>
              {(step === 2 ? GOALS : TRAINING_MODES).map((item) => {
                const isSelected = step === 2 ? selectedGoal === item.label : selectedTrainingMode === item.label;
                return (
                  <TouchableOpacity
                    key={item.label}
                    onPress={() => step === 2 ? handleGoalSelect(item.label) : handleTrainingModeSelect(item.label)}
                    style={[styles.optionCard, isSelected && styles.optionCardSelected]}
                  >
                    <View style={styles.optionLeft}>
                      <Text style={[styles.iconOption, isSelected && {color: Colors.primary}]}>{item.icon}</Text>
                      <Text style={[styles.optionLabel, isSelected && {color: Colors.primary}]}>{item.label}</Text>
                    </View>
                    <View style={[styles.radio, isSelected && styles.radioSelected]}>
                      {isSelected && <Text style={styles.iconCheck}>check</Text>}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        )}

        {step === 4 && (
          <View style={[styles.stepContainer, styles.centerEverything]}>
            <View style={styles.aiCircle}>
              <ActivityIndicator size="large" color={Colors.primary} />
              <View style={styles.aiInner}>
                <Text style={styles.iconAi}>psychology</Text>
              </View>
            </View>
            <Text style={styles.aiTitle}>Crafting Your <Text style={{color: Colors.primary}}>Elite Plan</Text></Text>
            <Text style={styles.aiMsg}>{loadingMsg}</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${generationProgress}%` }]} />
            </View>
            <Text style={styles.progressPercent}>{generationProgress}%</Text>
          </View>
        )}

        {step === 5 && (
          <ScrollView style={styles.stepContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.planHeader}>
              <View style={styles.successBadge}>
                <Text style={styles.successBadgeText}>AI Generation Complete</Text>
              </View>
              <Text style={styles.planTitle}>Programs <Text style={{color: Colors.primary}}>Built for You</Text></Text>
            </View>

            <View style={styles.planList}>
              {programs.slice(0, 5).map((plan) => (
                <View key={plan.id} style={[styles.planCard, selectedPlanId === plan.id && styles.planCardSelected]}>
                  <TouchableOpacity activeOpacity={0.9} style={styles.planImageWrapper} onPress={() => handleViewDetails(plan.id)}>
                    <Image source={{ uri: plan.imageUrl }} style={styles.planImage} />
                    <View style={styles.planOverlay} />
                    {plan.status === 'active' && (
                      <View style={styles.aiBadge}>
                        <Text style={styles.iconAiSmall}>auto_awesome</Text>
                        <Text style={styles.aiBadgeText}>AI Recommended</Text>
                      </View>
                    )}
                    <View style={styles.planTextInfo}>
                      <Text style={styles.planCardTitle}>{plan.title}</Text>
                      <View style={styles.planCardMeta}>
                        <Text style={styles.planCardMetaText}>{plan.durationWeeks} Weeks</Text>
                        <View style={styles.dot} />
                        <Text style={styles.planCardMetaText}>{plan.level}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                  <View style={styles.planCardFooter}>
                    <Text style={styles.planDesc}>{plan.description}</Text>
                    <TouchableOpacity style={styles.startPlanBtn} onPress={() => selectAndComplete(plan.id)}>
                      <Text style={styles.startPlanBtnText}>Start The Program</Text>
                      <Text style={styles.iconWhiteSmall}>east</Text>
                    </TouchableOpacity>
                    <View style={styles.planCardLinks}>
                      <TouchableOpacity onPress={() => handleViewDetails(plan.id)}>
                        <Text style={styles.linkText}>View Details</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => setStep(2)}>
                        <Text style={styles.linkText}>Change Goal</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}
            </View>

            <TouchableOpacity style={styles.skipContainer} onPress={() => onComplete('General', 'Bodyweight', 'none')}>
              <Text style={styles.skipTitle}>I'll choose later</Text>
              <Text style={styles.skipSubtitle}>Explore workouts at your own pace. You can start a program anytime.</Text>
            </TouchableOpacity>
          </ScrollView>
        )}
      </View>

      {previewProgram && (
        <ProgramPreviewModal 
          program={previewProgram} 
          onClose={() => setPreviewProgram(null)} 
          onStart={(p) => {
            setPreviewProgram(null);
            selectAndComplete(p.id);
          }}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.white },
  container: { flex: 1, maxWidth: 430, alignSelf: 'center', width: '100%' },
  stepContainer: { flex: 1, padding: 30 },
  centerContent: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  centerEverything: { alignItems: 'center', justifyContent: 'center' },
  iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary + '1A', alignItems: 'center', justifyContent: 'center', marginBottom: 40, borderWidth: 1, borderColor: Colors.primary + '33' },
  iconLarge: { fontFamily: 'Material Icons Round', fontSize: 40, color: Colors.primary },
  iconAi: { fontFamily: 'Material Icons Round', fontSize: 32, color: Colors.primary },
  iconAiSmall: { fontFamily: 'Material Icons Round', fontSize: 12, color: Colors.white },
  iconCheck: { fontFamily: 'Material Icons Round', fontSize: 14, color: Colors.white },
  iconSmall: { fontFamily: 'Material Icons Round', fontSize: 18, color: Colors.white },
  iconWhiteSmall: { fontFamily: 'Material Icons Round', fontSize: 14, color: Colors.white },
  iconNav: { fontFamily: 'Material Icons Round', fontSize: 24, color: Colors.textLightGray },
  iconOption: { fontFamily: 'Material Icons Round', fontSize: 20, color: Colors.textLightGray },
  welcomeTitle: { fontSize: 28, fontWeight: '900', color: Colors.textPrimary, textAlign: 'center', fontStyle: 'italic', textTransform: 'uppercase', lineHeight: 32, marginBottom: 20 },
  welcomeSubtitle: { fontSize: 13, color: Colors.textLightGray, textAlign: 'center', lineHeight: 20 },
  mainBtn: { backgroundColor: Colors.primary, paddingVertical: 20, borderRadius: Layout.fullRadius, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 20 },
  mainBtnText: { color: Colors.white, fontSize: 14, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5 },
  header: { flexDirection: 'row', gap: 15, paddingTop: 20, marginBottom: 30 },
  headerTextWrapper: { flex: 1 },
  stepTitle: { fontSize: 24, fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', lineHeight: 26, color: Colors.textPrimary, marginBottom: 10 },
  stepSubtitle: { fontSize: 10, fontWeight: '900', color: Colors.textLightGray, textTransform: 'uppercase', letterSpacing: 1 },
  scrollList: { gap: 12, paddingBottom: 50 },
  optionCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderRadius: Layout.radius, borderWidth: 1, borderColor: Colors.separator, backgroundColor: Colors.background },
  optionCardSelected: { borderColor: Colors.primary, backgroundColor: Colors.primary + '0D' },
  optionLeft: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  optionLabel: { fontSize: 14, fontWeight: '700', fontStyle: 'italic', color: Colors.textPrimary },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  radioSelected: { borderColor: Colors.primary, backgroundColor: Colors.primary },
  aiCircle: { width: 120, height: 120, borderRadius: 60, borderWidth: 4, borderColor: Colors.primary + '33', alignItems: 'center', justifyContent: 'center', marginBottom: 40 },
  aiInner: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  aiTitle: { fontSize: 24, fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', color: Colors.textPrimary, marginBottom: 15 },
  aiMsg: { fontSize: 12, color: Colors.textLightGray, textTransform: 'uppercase', marginBottom: 40 },
  progressTrack: { width: '80%', height: 8, backgroundColor: Colors.background, borderRadius: 4, overflow: 'hidden', borderWidth: 1, borderColor: Colors.separator },
  progressFill: { height: '100%', backgroundColor: Colors.primary },
  progressPercent: { fontSize: 12, fontWeight: '900', color: Colors.primary, marginTop: 15 },
  planHeader: { alignItems: 'center', marginBottom: 30, paddingTop: 20 },
  successBadge: { backgroundColor: Colors.primary + '1A', paddingHorizontal: 15, paddingVertical: 6, borderRadius: Layout.fullRadius, borderWidth: 1, borderColor: Colors.primary + '33' },
  successBadgeText: { fontSize: 9, fontWeight: '900', color: Colors.primary, textTransform: 'uppercase', letterSpacing: 1 },
  planTitle: { fontSize: 28, fontWeight: '900', fontStyle: 'italic', textTransform: 'uppercase', color: Colors.textPrimary, marginTop: 15 },
  planList: { gap: 25 },
  planCard: { borderRadius: Layout.radius, overflow: 'hidden', borderWidth: 1, borderColor: Colors.separator, backgroundColor: Colors.white },
  planCardSelected: { borderColor: Colors.primary },
  planImageWrapper: { height: 180, width: '100%' },
  planImage: { width: '100%', height: '100%' },
  planOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)' },
  aiBadge: { position: 'absolute', top: 15, left: 15, backgroundColor: Colors.primary, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Layout.fullRadius, flexDirection: 'row', alignItems: 'center', gap: 6 },
  aiBadgeText: { color: Colors.white, fontSize: 8, fontWeight: '900', textTransform: 'uppercase' },
  planTextInfo: { position: 'absolute', bottom: 20, left: 20, right: 20 },
  planCardTitle: { fontSize: 18, fontWeight: '900', color: Colors.white, fontStyle: 'italic', textTransform: 'uppercase' },
  planCardMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 5 },
  planCardMetaText: { fontSize: 10, color: Colors.white, fontWeight: '700', textTransform: 'uppercase' },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.4)' },
  planCardFooter: { padding: 20 },
  planDesc: { fontSize: 12, color: Colors.textLightGray, lineHeight: 18, marginBottom: 20 },
  startPlanBtn: { backgroundColor: Colors.primary, paddingVertical: 15, borderRadius: Layout.fullRadius, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 15 },
  startPlanBtnText: { color: Colors.white, fontSize: 12, fontWeight: '900', textTransform: 'uppercase' },
  planCardLinks: { flexDirection: 'row', justifyContent: 'space-between' },
  linkText: { fontSize: 10, fontWeight: '900', color: Colors.textLightGray, textTransform: 'uppercase' },
  skipContainer: { paddingVertical: 40, alignItems: 'center' },
  skipTitle: { fontSize: 16, fontWeight: '900', fontStyle: 'italic', color: Colors.textPrimary, textTransform: 'uppercase', marginBottom: 10 },
  skipSubtitle: { fontSize: 10, color: Colors.textLightGray, textAlign: 'center', textTransform: 'uppercase', maxWidth: 220, lineHeight: 16 }
});

export default Onboarding;
