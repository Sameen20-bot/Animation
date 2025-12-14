import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

const Task1 = () => {
  const translateX = useRef(new Animated.Value(-150)).current;

  const moveRight = () => {
    Animated.timing(translateX, {
      toValue: 25,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    moveRight();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../assets/mario.png')}
        style={[styles.image, { transform: [{ translateX: translateX }] }]}
      />
    </View>
  );
};
export default Task1;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  image: {
    height: 90,
    width: 90,
    resizeMode: 'contain',
  },
});
