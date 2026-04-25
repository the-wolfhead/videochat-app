/*import * as Permissions from 'expo-permissions';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Button, Platform, StyleSheet, Text, View } from 'react-native';
import RtcEngine, { ChannelProfile, ClientRole, RtcSurfaceView, VideoRenderMode } from 'react-native-agora';

const APP_ID = 'YOUR_AGORA_APP_ID'; // Replace with your Agora App ID

export default function VideoCallScreen() {
  const { channel } = useLocalSearchParams();
  const router = useRouter();
  const [engine, setEngine] = useState<RtcEngine | null>(null);
  const [joined, setJoined] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  // 1️⃣ Request camera/mic permissions
  const requestPermissions = async () => {
    if (Platform.OS === 'android' || Platform.OS === 'ios') {
      await Permissions.askAsync(Permissions.CAMERA, Permissions.AUDIO_RECORDING);
    }
  };

  // 2️⃣ Fetch token from your backend
  const fetchToken = async () => {
    try {
      const response = await fetch(`https://your-backend-url.com/agora/token?channel=${channel}`);
      const data = await response.json();
      setToken(data.token);
    } catch (error) {
      console.error('Failed to fetch token:', error);
    }
  };

  // 3️⃣ Initialize Agora
  const initAgora = async () => {
    const rtcEngine = await RtcEngine.create(APP_ID);
    await rtcEngine.setChannelProfile(ChannelProfile.LiveBroadcasting);
    await rtcEngine.setClientRole(ClientRole.Broadcaster);

    rtcEngine.addListener('JoinChannelSuccess', () => {
      console.log('Joined channel successfully');
      setJoined(true);
    });

    rtcEngine.addListener('UserJoined', (uid) => {
      console.log('Remote user joined', uid);
    });

    rtcEngine.addListener('UserOffline', (uid) => {
      console.log('Remote user left', uid);
    });

    setEngine(rtcEngine);
  };

  useEffect(() => {
    (async () => {
      await requestPermissions();
      await fetchToken();
      await initAgora();
    })();

    return () => {
      engine?.leaveChannel();
      engine?.destroy();
    };
  }, []);

  // 4️⃣ Join channel when token is ready
  useEffect(() => {
    if (engine && token) {
      engine.joinChannel(token, channel as string, null, 0);
    }
  }, [engine, token]);

  return (
    <View style={styles.container}>
      {joined ? (
        <>
          <RtcSurfaceView style={styles.video} canvas={{ uid: 0, renderMode: VideoRenderMode.Hidden }} />
          <Text style={styles.channel}>Channel: {channel}</Text>
          <Button title="Leave Call" onPress={() => router.replace('/')} />
        </>
      ) : (
        <Text style={styles.joining}>Joining channel...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black', justifyContent: 'center', alignItems: 'center' },
  video: { flex: 1, width: '100%' },
  channel: { color: 'white', margin: 10 },
  joining: { color: 'white', fontSize: 18 },
});
*/