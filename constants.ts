
import { Workout, Exercise } from './types';

export const QUICK_WORKOUTS: Workout[] = [
  {
    id: 'rdl_flow',
    title: 'Romanian Deadlift Flow',
    category: 'Posterior Chain',
    target: 'Hamstrings/Glutes',
    duration: '20 min',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
    description: 'Elite 5-step RDL masterclass covering activation, technique, power, and recovery.'
  },
  {
    id: 'w2',
    title: 'Core Blaster',
    category: 'Strength',
    target: 'Core',
    duration: '15 min',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 'w3',
    title: 'HIIT Express',
    category: 'Cardio',
    target: 'Full Body',
    duration: '12 min',
    imageUrl: 'https://images.unsplash.com/photo-1517838816402-f05bd94e78c0?q=80&w=400&auto=format&fit=crop'
  }
];

export const EXERCISE_LIBRARY: Exercise[] = [
  { id: 'rdl_w1', name: 'Hip Circles', category: '1. Warm-Up Activation', target: 'Hips', level: 'Beginner', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400&auto=format&fit=crop', video: 'https://assets.mixkit.co/videos/preview/mixkit-athlete-doing-stretching-exercises-on-a-yoga-mat-23055-large.mp4', cues: ['30 seconds', 'Rotate slowly', 'Loosen hip capsule'] },
  { id: 'rdl_w2', name: 'Bodyweight Good Mornings', category: '1. Warm-Up Activation', target: 'Hamstrings', level: 'Beginner', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=400&auto=format&fit=crop', video: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-stretching-exercises-on-a-yoga-mat-23054-large.mp4', cues: ['12 reps', 'Hands behind head', 'Hinge at hips'] },
  { id: 'rdl_w3', name: 'Glute Bridges', category: '1. Warm-Up Activation', target: 'Glutes', level: 'Beginner', image: 'https://images.unsplash.com/photo-1434682881908-b43d0467b798?q=80&w=400&auto=format&fit=crop', video: 'https://assets.mixkit.co/videos/preview/mixkit-athlete-doing-stretching-exercises-on-a-yoga-mat-23055-large.mp4', cues: ['15 reps', 'Squeeze glutes', 'Hold at top'] },
  { id: 'rdl_w4', name: 'Dynamic Hamstring Stretch', category: '1. Warm-Up Activation', target: 'Hamstrings', level: 'Beginner', image: 'https://images.unsplash.com/photo-1552196564-972d3493b64e?q=80&w=400&auto=format&fit=crop', video: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-stretching-exercises-on-a-yoga-mat-23054-large.mp4', cues: ['10 reps per leg', 'Keep back flat', 'Active movement'] },
  { id: 'rdl_t1', name: 'Dowel / Stick Hip Hinge', category: '2. Technique Prep', target: 'Mechanics', level: 'Beginner', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400&auto=format&fit=crop', video: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-stretching-exercises-on-a-yoga-mat-23054-large.mp4', cues: ['10 slow reps', 'Push hips back', 'Spine neutral'] },
  { id: 'rdl_m1', name: 'Elite Romanian Deadlift', category: '3. Main Lift', target: 'Hamstrings/Glutes', level: 'Intermediate', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400&auto=format&fit=crop', video: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-stretching-exercises-on-a-yoga-mat-23054-large.mp4', cues: ['8-10 reps', '3s Lower', '1s Pause', '1s Lift'] },
  { id: 'rdl_a1', name: 'Single-Leg RDL', category: '4. Accessory Burn', target: 'Hamstrings', level: 'Advanced', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400&auto=format&fit=crop', video: 'https://assets.mixkit.co/videos/preview/mixkit-athlete-doing-stretching-exercises-on-a-yoga-mat-23055-large.mp4', cues: ['8 reps each leg', 'Control balance', 'Hinge deep'] },
  { id: 'rdl_a2', name: 'Kettlebell Swings', category: '4. Accessory Burn', target: 'Glutes/Power', level: 'Intermediate', image: 'https://images.unsplash.com/photo-1517838816402-f05bd94e78c0?q=80&w=400&auto=format&fit=crop', video: 'https://assets.mixkit.co/videos/preview/mixkit-young-man-doing-pushups-in-the-gym-23051-large.mp4', cues: ['15 reps', 'Explosive hip snap', 'Core tight'] },
  { id: 'rdl_c1', name: 'Seated Hamstring Stretch', category: '5. Cooldown Stretch', target: 'Hamstrings', level: 'Beginner', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400&auto=format&fit=crop', video: 'https://assets.mixkit.co/videos/preview/mixkit-athlete-doing-stretching-exercises-on-a-yoga-mat-23055-large.mp4', cues: ['30s each side', 'Breathe deep', 'Reach for toes'] },
  { id: 'rdl_c2', name: 'Standing Forward Fold', category: '5. Cooldown Stretch', target: 'Posterior', level: 'Beginner', image: 'https://images.unsplash.com/photo-1552196564-972d3493b64e?q=80&w=400&auto=format&fit=crop', video: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-stretching-exercises-on-a-yoga-mat-23054-large.mp4', cues: ['30s hold', 'Let head hang', 'Decompress spine'] },
  { id: 'rdl_c3', name: 'Hip Flexor Stretch', category: '5. Cooldown Stretch', target: 'Hips', level: 'Beginner', image: 'https://images.unsplash.com/photo-1552196564-972d3493b64e?q=80&w=400&auto=format&fit=crop', video: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-stretching-exercises-on-a-yoga-mat-23054-large.mp4', cues: ['30s each side', 'Push hips forward', 'Tall torso'] },
  { id: 'rdl_c4', name: 'Deep Breathing', category: '5. Cooldown Stretch', target: 'Mind/Body', level: 'Beginner', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400&auto=format&fit=crop', video: 'https://assets.mixkit.co/videos/preview/mixkit-athlete-doing-stretching-exercises-on-a-yoga-mat-23055-large.mp4', cues: ['1 minute', 'Nasal breathing', 'Calm CNS'] },
  { 
    id: 'e1', 
    name: 'Barbell Back Squat', 
    category: 'Strength', 
    target: 'Quads', 
    level: 'Intermediate', 
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400&auto=format&fit=crop',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-athlete-doing-stretching-exercises-on-a-yoga-mat-23055-large.mp4',
    cues: ['Keep chest up', 'Weight on heels', 'Hips back first']
  },
  { 
    id: 'e3', 
    name: 'Diamond Pushups', 
    category: 'Strength', 
    target: 'Triceps', 
    level: 'Beginner', 
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=400&auto=format&fit=crop',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-young-man-doing-pushups-in-the-gym-23051-large.mp4',
    cues: ['Tuck elbows', 'Core tight', 'Full range']
  }
];

export const FILTERS = ['All', 'Cardio', 'Abs', 'Arms', '5-10 mins', '10-20 mins'];
