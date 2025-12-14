import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  Pressable,
} from 'react-native';
import React, { useRef, useState } from 'react';

interface ExpandableViewProps {
  title: string;
  children: React.ReactNode;
}

const ExpandableView: React.FC<ExpandableViewProps> = ({ title, children }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const rotation = useRef(new Animated.Value(0)).current;

  const rotationArrow = () => {
    Animated.timing(rotation, {
      toValue: isExpanded ? 0 : 1,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setIsExpanded(!isExpanded);
    });
  };

  const rotateStyle = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
    rotationArrow();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={toggleExpand}
        style={styles.header}
        activeOpacity={0.7}
      >
        <Text style={styles.title}>{title}</Text>
        <Animated.Text
          style={[styles.arrow, { transform: [{ rotate: rotateStyle }] }]}
        >
          {' '}
          ▼
        </Animated.Text>
      </TouchableOpacity>
      {isExpanded && <View style={[styles.content]}>{children}</View>}
    </View>
  );
};

const Task3Before = () => {
  return (
    <View style={styles.screen}>
      <ExpandableView title="Click to Expand">
        <Text style={styles.contentText}>
          This is the expanded content. You can put any content here!
          {'\n\n'}
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </Text>
      </ExpandableView>
    </View>
  );
};

export default Task3Before;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  container: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 16,
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#e0e0e0',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  arrow: {
    fontSize: 23,
    color: '#000',
  },
  content: {
    overflow: 'hidden',
  },
  contentText: {
    fontSize: 14,
    color: '#333',
    padding: 16,
  },
});
