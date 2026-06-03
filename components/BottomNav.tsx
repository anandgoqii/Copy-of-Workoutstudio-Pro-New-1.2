
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Colors, Layout } from '../goqiiDesignSystem';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.nav}>
        <TouchableOpacity style={styles.item} onPress={() => onTabChange('dash')}>
          <Text style={[styles.icon, activeTab === 'dash' && styles.activeIcon]}>grid_view</Text>
          <Text style={[styles.label, activeTab === 'dash' && styles.activeLabel]}>Dash</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={() => onTabChange('plans')}>
          <Text style={[styles.icon, activeTab === 'plans' && styles.activeIcon]}>assignment_turned_in</Text>
          <Text style={[styles.label, activeTab === 'plans' && styles.activeLabel]}>Plans</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.centerBtn}>
          <Text style={styles.centerIcon}>add</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.icon}>insights</Text>
          <Text style={styles.label}>Stats</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.icon}>forum</Text>
          <Text style={styles.label}>Arena</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  nav: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 400,
    height: 70,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 40,
    borderWidth: 1,
    borderColor: Colors.separator,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 15,
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontFamily: 'Material Icons Round',
    fontSize: 24,
    color: Colors.textLightGray,
  },
  activeIcon: {
    color: Colors.primary,
  },
  label: {
    fontSize: 8,
    fontWeight: '900',
    color: Colors.textLightGray,
    textTransform: 'uppercase',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  activeLabel: {
    color: Colors.primary,
  },
  centerBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -40,
    borderWidth: 6,
    borderColor: Colors.background,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  centerIcon: {
    fontFamily: 'Material Icons Round',
    fontSize: 32,
    color: Colors.white,
  }
});

export default BottomNav;
