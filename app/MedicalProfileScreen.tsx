import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAuthStore } from '../src/store/useAuthStore';

export default function MedicalProfileScreen() {
  const router = useRouter();
  const { user } = useAuthStore();

  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.headerWrapper}>
        <View style={styles.statusBar} />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Icon name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerText}>Medical Profile</Text>
        </View>
      </View>

      {/* Scrollable content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Medical history */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Medical history:</Text>
          <View style={styles.sectionContent}>
            {user?.medicalHistory?.length ? (
              user.medicalHistory.map((item, index) => (
                <Text key={index} style={styles.itemText}>{item}</Text>
              ))
            ) : (
              <>
                <Text style={styles.itemText}>Asthma</Text>
                <Text style={styles.itemText}>Diabetes</Text>
                <Text style={styles.itemText}>High blood pressure</Text>
              </>
            )}
          </View>
        </View>

        {/* Blood group */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Blood group</Text>
          <Text style={styles.itemText}>{user?.bloodGroup || 'NA'}</Text>
        </View>

        {/* Genotype */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Genotype</Text>
          <Text style={styles.itemText}>{user?.genotype || 'NA'}</Text>
        </View>

        {/* Allergies */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Allergies:</Text>
          <Text style={styles.itemText}>
            {user?.allergies?.length ? user.allergies.join(', ') : 'None'}
          </Text>
        </View>

        {/* Lifestyle */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Lifestyle:</Text>
          <View style={styles.sectionContent}>
            <View style={styles.row}>
              <Text style={styles.itemText}>Smoker:</Text>
              <Text style={styles.itemText}>{user?.smoker ? 'Yes' : 'No'}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.itemText}>Alcohol use:</Text>
              <Text style={styles.itemText}>{user?.alcoholUse || 'Casual drinker'}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.itemText}>Other recreational drugs:</Text>
              <Text style={styles.itemText}>{user?.drugUse ? 'Yes' : 'No'}</Text>
            </View>
          </View>
        </View>

        {/* Edit button */}
        <TouchableOpacity style={styles.button} onPress={() => router.push('/EditMedicalScreen')}>
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F5FA',
  },
  headerWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    elevation: 4,
  },
  statusBar: {
    height: 47,
    backgroundColor: '#0031AA',
  },
  header: {
    height: 64,
    backgroundColor: '#0031AA',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  backButton: {
    marginRight: 12,
  },
  headerText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Montserrat',
  },
  scroll: {
    flex: 1,
    marginTop: 111, // height of header (47 + 64)
  },
  scrollContent: {
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 48,
  },
  section: {
    width: 358,
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: 'Montserrat',
    fontSize: 12,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 12,
  },
  sectionContent: {
    gap: 8,
  },
  itemText: {
    fontFamily: 'Montserrat',
    fontSize: 12,
    fontWeight: '500',
    color: '#242426',
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    width: 358,
    height: 46,
    backgroundColor: '#0040DD',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontFamily: 'Montserrat',
    fontSize: 14,
    fontWeight: '500',
  },
});
