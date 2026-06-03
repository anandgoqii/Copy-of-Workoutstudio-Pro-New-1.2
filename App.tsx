
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity, 
  ActivityIndicator,
  Dimensions,
  StatusBar
} from 'react-native';
import Header from './components/Header';
import CalendarStrip from './components/CalendarStrip';
import SearchBar from './components/SearchBar';
import QuickWorkoutCard from './components/QuickWorkoutCard';
import ProgramCard from './components/ProgramCard';
import FilterBar from './components/FilterBar';
import BottomNav from './components/BottomNav';
import WorkoutPlayer from './components/WorkoutPlayer';
import Onboarding from './components/Onboarding';
import DashboardProgress from './components/DashboardProgress';
import { Colors, Typography, Layout } from './goqiiDesignSystem';
import { Program, Workout } from './types';
import { FILTERS } from './constants';

const { width } = Dimensions.get('window');

const API_HEADERS = {
  "Content-Type": "application/json",
  "X-API-Key": "cli_vtoUPTailUr1oIP82hP9dUxi",
  "X-API-Secret": "sk_hPgqG1LVqsAigTIGhJ0I5Azx9WpcZJ3PlqV7XItheMbNGRUF"
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dash');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isOnboarded, setIsOnboarded] = useState<boolean | null>(null);
  const [activeContent, setActiveContent] = useState<any>(null);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [quickWorkouts, setQuickWorkouts] = useState<Workout[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activePlanId, setActivePlanId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [progRes, workRes] = await Promise.all([
        fetch("https://buwjiioqebbiwbvelqsn.supabase.co/functions/v1/api-workout-programs", { headers: API_HEADERS }),
        fetch("https://buwjiioqebbiwbvelqsn.supabase.co/functions/v1/api-workouts", { headers: API_HEADERS })
      ]);

      const progs = await progRes.json();
      const works = await workRes.json();

      if (progs && progs.data) {
        setPrograms(progs.data.map((p: any) => ({
          id: p.id,
          title: p.name,
          description: p.description,
          level: p.fitness_level,
          durationWeeks: p.duration_weeks,
          sessionsPerWeek: p.sessions_per_week,
          imageUrl: p.image_url,
          equipment: 'Full Gym',
          status: p.status
        })));
      }

      if (works && works.data) {
        setQuickWorkouts(works.data.map((w: any) => ({
          id: w.id,
          title: w.name,
          category: w.target_area || 'Workout',
          duration: `${w.duration_minutes} min`,
          imageUrl: w.image_url,
          target: w.target_area
        })));
      }
    } catch (e) {
      console.error("Data fetch error:", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const onboarded = localStorage.getItem('onboarding_complete') === 'true';
    setIsOnboarded(onboarded);
    const planId = localStorage.getItem('user_selected_plan_id');
    setActivePlanId(planId && planId !== 'none' ? planId : null);
    fetchData();
  }, [fetchData]);

  const handleOnboardingComplete = (goal: string, mode: string, planId: string) => {
    localStorage.setItem('onboarding_complete', 'true');
    localStorage.setItem('user_selected_plan_id', planId);
    setActivePlanId(planId !== 'none' ? planId : null);
    setIsOnboarded(true);
  };

  if (isOnboarded === null) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.white }}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (!isOnboarded) return <Onboarding onComplete={handleOnboardingComplete} programs={programs} />;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.contentWrapper}>
        <Header />
        
        {activeTab === 'dash' ? (
          <ScrollView 
            stickyHeaderIndices={[0]} 
            showsVerticalScrollIndicator={false}
            style={styles.mainScroll}
          >
            <CalendarStrip selectedDate={selectedDate} onSelect={setSelectedDate} />
            
            <View style={styles.dashContent}>
              <DashboardProgress 
                planId={activePlanId} 
                programs={programs} 
                onStartWorkout={setActiveContent} 
              />
              
              <SearchBar />

              <View style={styles.sectionHeader}>
                <Text style={[Typography.h6, Typography.uppercase]}>Fast Burn</Text>
                <TouchableOpacity onPress={() => setActiveTab('plans')}>
                  <Text style={styles.viewAll}>View All</Text>
                </TouchableOpacity>
              </View>

              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false} 
                contentContainerStyle={styles.horizontalScroll}
              >
                {quickWorkouts.map(w => (
                  <QuickWorkoutCard key={w.id} workout={w} onStart={setActiveContent} />
                ))}
              </ScrollView>

              <FilterBar 
                filters={FILTERS} 
                activeFilter={activeFilter} 
                onFilterSelect={setActiveFilter} 
              />
            </View>
          </ScrollView>
        ) : (
          <ScrollView style={styles.mainScroll} showsVerticalScrollIndicator={false}>
            <View style={styles.plansHeader}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Movement Library</Text>
              </View>
              <Text style={styles.plansTitle}>Programs <Text style={{color: Colors.primary}}>Built for You</Text></Text>
              <Text style={Typography.body}>Personalized fitness protocols analyzed by AI.</Text>
            </View>

            <View style={styles.programsList}>
              {programs.map(p => (
                <ProgramCard key={p.id} program={p} onStart={() => setActiveContent(p)} />
              ))}
            </View>
          </ScrollView>
        )}

        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </View>

      {activeContent && (
        <WorkoutPlayer 
          content={activeContent} 
          onClose={() => setActiveContent(null)} 
          onComplete={() => setActiveContent(null)}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentWrapper: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    backgroundColor: Colors.white,
  },
  mainScroll: {
    flex: 1,
  },
  dashContent: {
    padding: 20,
    paddingBottom: 120,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 15,
  },
  viewAll: {
    fontSize: 10,
    fontWeight: '900',
    color: Colors.primary,
    backgroundColor: Colors.primary + '1A',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Layout.radius10,
    textTransform: 'uppercase',
  },
  horizontalScroll: {
    paddingRight: 20,
    gap: 15,
  },
  plansHeader: {
    padding: 40,
    alignItems: 'center',
  },
  badge: {
    backgroundColor: Colors.primary + '1A',
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: Layout.radius10,
    borderWidth: 1,
    borderColor: Colors.primary + '33',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '900',
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  plansTitle: {
    fontSize: 28,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 10,
    fontStyle: 'italic',
    textTransform: 'uppercase',
  },
  programsList: {
    padding: 20,
    paddingBottom: 120,
    gap: 20,
  }
});

export default App;
