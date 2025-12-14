import { useRef, useState } from 'react';
import { Animated, Button, StyleSheet, View } from 'react-native';

const MarioScreen = () => {
  const translateX = useRef(new Animated.Value(0)).current;
  const [horizontalPosition, setHorizontalPosition] = useState(0);

  const translateY = useRef(new Animated.Value(0)).current;
  const [verticalPosition, setVerticalPosition] = useState(0);

  const opacity = useRef(new Animated.Value(1)).current;

  const rotation = useRef(new Animated.Value(0)).current;

  const expandShrink = useRef(new Animated.Value(1)).current;

  const bg = useRef(new Animated.Value(0)).current;

  const [index, setIndex] = useState(0);

  const MOVE_VALUE = 20;

  const animationConfig = {
    duration: 1000,
    useNativeDriver: true,
  };

  const expandMario = () => {
    Animated.timing(expandShrink, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  const shrinkMario = () => {
    Animated.timing(expandShrink, {
      toValue: 0,
      duration: 1300,
      useNativeDriver: true,
    }).start();
  };

  const expandStyle = expandShrink.interpolate({
    inputRange: [0, 1],
    outputRange: [100, 200],
  });

  const bgMario = () => {
    setIndex(index + 1);
    Animated.timing(bg, {
      toValue: index,
      duration: 1300,
      useNativeDriver: true,
    }).start();
  };

  const bgStyle = bg.interpolate({
    inputRange: [0, 1, 2, 3, 4],
    outputRange: ['red', 'blue', 'pink', 'green', 'yellow'],
  });

  const rotateMario = () => {
    Animated.timing(rotation, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start(() => {
      rotation.setValue(0);
    });
  };

  const rotateStyle = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const hideMario = () => {
    Animated.timing(opacity, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  const showMario = () => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  const moveRight = () => {
    const newPos = horizontalPosition + MOVE_VALUE;
    setHorizontalPosition(newPos);
    Animated.timing(translateX, {
      toValue: newPos,
      ...animationConfig,
    }).start();
  };

  const moveLeft = () => {
    const newPos = horizontalPosition - MOVE_VALUE;
    setHorizontalPosition(newPos);
    Animated.timing(translateX, {
      toValue: newPos,
      ...animationConfig,
    }).start();
  };

  const moveUp = () => {
    const newPos = verticalPosition - MOVE_VALUE;
    setVerticalPosition(newPos);
    Animated.timing(translateY, {
      toValue: newPos,
      ...animationConfig,
    }).start();
  };

  const moveDown = () => {
    const newPos = verticalPosition + MOVE_VALUE;
    setVerticalPosition(newPos);
    Animated.timing(translateY, {
      toValue: newPos,
      ...animationConfig,
    }).start();
  };

  const jump = () => {
    Animated.sequence([
      Animated.timing(translateY, {
        toValue: -100,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../assets/mario.png')}
        style={[
          styles.image,
          {
            transform: [
              { translateX: translateX },
              { translateY: translateY },
              { rotate: rotateStyle },
            ],
            height: expandStyle,
            backgroundColor: bgStyle,
          },
          {
            opacity: opacity,
          },
        ]}
      />
      <View style={styles.separator} />
      <Button title="Jump" onPress={jump} />
      <Button title="Move Right" onPress={moveRight} />
      <Button title="Move Left" onPress={moveLeft} />
      <Button title="Move Up" onPress={moveUp} />
      <Button title="Move Down" onPress={moveDown} />
      <Button title="Hide" onPress={hideMario} />
      <Button title="Show" onPress={showMario} />
      <Button title="Rotate" onPress={rotateMario} />
      <Button title="Expand" onPress={expandMario} />
      <Button title="Shrink" onPress={shrinkMario} />
      <Button title="Change Color" onPress={bgMario} />
    </View>
  );
};

export default MarioScreen;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    gap: 2,
  },
  image: {
    height: 90,
    width: 90,
    resizeMode: 'contain',
    backgroundColor: 'white',
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: 'black',
  },
});
