import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f4f7fb" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Image
            source={require('./assets/profile.png')}
            style={styles.profileImage}
            accessibilityLabel="Profile picture"
          />
          <View style={styles.headerText}>
            <Text style={styles.name}>Roy Louie D. Malaki</Text>
            <Text style={styles.course}>BSIT</Text>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator
        >
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.bio}>
            I am an Information Technology student who enjoys learning how
            mobile applications work. I am building my skills in JavaScript,
            React Native, and user interface design. I like solving problems,
            trying new tools, and turning ideas into useful projects. Outside
            of class, I make time for music, games, and learning something new.
          </Text>

          <Image
            source={{ uri: 'https://picsum.photos/400/300' }}
            style={styles.onlineImage}
            accessibilityLabel="Online sample image"
          />

          <Text style={styles.sectionTitle}>My Hobbies</Text>
          <View style={styles.hobbyList}>
            <Text style={styles.hobby}>• Coding and building small projects</Text>
            <Text style={styles.hobby}>• Reading about new technology</Text>
            <Text style={styles.hobby}>• Listening to music</Text>
            <Text style={styles.hobby}>• Watching movies and series</Text>
            <Text style={styles.hobby}>• Playing video games</Text>
            <Text style={styles.hobby}>• Exploring useful apps</Text>
            <Text style={styles.hobby}>• Taking photos</Text>
            <Text style={styles.hobby}>• Drawing and sketching</Text>
            <Text style={styles.hobby}>• Walking outdoors</Text>
            <Text style={styles.hobby}>• Learning new skills</Text>
            <Text style={styles.hobby}>• Spending time with friends</Text>
            <Text style={styles.hobby}>• Discovering new places</Text>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.footerText}>My Profile</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f7fb',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
  },
  profileImage: {
    width: 84,
    height: 84,
    borderRadius: 42,
  },
  headerText: {
    flex: 1,
    marginLeft: 16,
  },
  name: {
    color: '#172b4d',
    fontSize: 22,
    fontWeight: 'bold',
    flexShrink: 1,
  },
  course: {
    color: '#52647d',
    fontSize: 17,
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    padding: 18,
    paddingBottom: 28,
    backgroundColor: '#ffffff',
    borderRadius: 20,
  },
  sectionTitle: {
    alignSelf: 'flex-start',
    color: '#172b4d',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bio: {
    alignSelf: 'stretch',
    color: '#384860',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  onlineImage: {
    width: 220,
    height: 165,
    borderRadius: 14,
    marginBottom: 20,
  },
  hobbyList: {
    alignSelf: 'stretch',
  },
  hobby: {
    color: '#384860',
    fontSize: 16,
    lineHeight: 28,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 12,
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#d8e0eb',
  },
  footerText: {
    color: '#52647d',
    fontSize: 15,
    fontWeight: '600',
  },
});
