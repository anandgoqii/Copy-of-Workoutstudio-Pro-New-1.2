
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Typography, Layout } from '../goqiiDesignSystem';

const Header: React.FC = () => {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.iconBtn}>
        <Text style={styles.icon}>menu</Text>
      </TouchableOpacity>

      <View style={styles.titleContainer}>
        <Text style={styles.logo}>
          Workout<Text style={{color: Colors.primary}}>Studio</Text>
        </Text>
      </View>

      <TouchableOpacity style={styles.profileBtn}>
        <Text style={[styles.icon, {fontSize: 20, color: Colors.textLightGray}]}>person</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
    zIndex: 100,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontFamily: 'Material Icons Round',
    fontSize: 24,
    color: Colors.textPrimary,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: -0.5,
    color: Colors.textPrimary,
  },
  profileBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  }
});

export default Header;
