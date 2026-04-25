// src/components/CustomNavBar.tsx
import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Dimensions,
  GestureResponderEvent,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { SvgXml } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function CustomNavBar() {
  const router = useRouter();
  const [svgXml, setSvgXml] = useState<string | null>(null);

  // --- SVG canvas size (from your Nav.svg viewBox) ---
  // Keep these values if your SVG's viewBox is 390 x 109; otherwise update accordingly.
  const SVG_CANVAS_WIDTH = 390;
  const SVG_CANVAS_HEIGHT = 109;

  // --- Five icon centers (in SVG coordinate space) ---
  // These were chosen to align with a typical 5-icon layout across 390px width.
  // If the positions need micro-adjusting, tweak these numbers.
  const ICON_CENTERS = useMemo(() => {
    return [48, 122, 196, 270, 344]; // left -> right, in SVG px
  }, []);

  // calculate scaled height for device width (preserve aspect ratio)
  const scaledHeight = useMemo(() => (SVG_CANVAS_HEIGHT / SVG_CANVAS_WIDTH) * SCREEN_WIDTH, [SVG_CANVAS_WIDTH, SVG_CANVAS_HEIGHT]);

  // size of each tappable hit area (adjustable)
  const HIT_SIZE = Math.round(SCREEN_WIDTH * 0.16); // ~16% of screen width

  // load svg text from bundled asset
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const asset = Asset.fromModule(require('../../assets/nav.svg'));
        await asset.downloadAsync();
        const uri = asset.localUri ?? asset.uri;
        const text = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.UTF8 });
        if (!mounted) return;
        setSvgXml(text);
      } catch (err) {
        console.error('Failed to load nav.svg', err);
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (!svgXml) {
    // reserve the correct area while loading
    return <View style={{ width: SCREEN_WIDTH, height: scaledHeight }} />;
  }

  // convert svg X coordinate to screen X
  const svgToScreenX = (svgX: number) => (svgX / SVG_CANVAS_WIDTH) * SCREEN_WIDTH;

  // Handlers for 5 icons — change routes to match your app
  const onPressHome = (e?: GestureResponderEvent) => router.push('/(tabs)/index');
  const onPressAppointments = (e?: GestureResponderEvent) => router.push('/(tabs)/appointments');
  const onPressSearch = (e?: GestureResponderEvent) => router.push('/search'); // create /search if not present
  const onPressWallet = (e?: GestureResponderEvent) => router.push('/wallet'); // create /wallet if not present
  const onPressMore = (e?: GestureResponderEvent) => router.push('/(tabs)/profile');

  const handlers = [onPressHome, onPressAppointments, onPressSearch, onPressWallet, onPressMore];

  return (
    <View style={[styles.wrapper, { width: SCREEN_WIDTH, height: scaledHeight }]}>
      {/* Pixel-identical background rendered from your SVG */}
      <SvgXml xml={svgXml} width={SCREEN_WIDTH} height={scaledHeight} />

      {/* Transparent touch hotspots aligned to icon centers */}
      {ICON_CENTERS.map((svgCenterX, idx) => {
        const centerX = svgToScreenX(svgCenterX);
        const left = Math.max(0, centerX - HIT_SIZE / 2);

        return (
          <TouchableOpacity
            key={`nav-hit-${idx}`}
            activeOpacity={0.75}
            onPress={handlers[idx]}
            style={[
              styles.hitArea,
              {
                left,
                width: HIT_SIZE,
                height: scaledHeight,
                top: 0,
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },
  hitArea: {
    position: 'absolute',
    backgroundColor: 'transparent', // set to 'rgba(255,0,0,0.15)' for dev to visualize the zones
    justifyContent: 'center',
    alignItems: 'center',
  },
});
