import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, NativeModules } from 'react-native';
import { colors, radii, spacing } from '../../theme';
import { GOOGLE_MAPS_API_KEY } from '../../config';

export default function LiveMapScreen() {
  const [satellite, setSatellite] = useState(false);

  const html = useMemo(() => `<!DOCTYPE html>
  <html>
    <head>
      <meta name="viewport" content="initial-scale=1, maximum-scale=1, user-scalable=no" />
      <style>
        html,body,#map{ height:100%; margin:0; padding:0; }
        #controls{position:absolute; top:10px; right:10px; z-index:2; display:flex; flex-direction:column; gap:8px}
        .btn{ background:#fff; border-radius:8px; padding:8px 10px; box-shadow:0 1px 3px rgba(0,0,0,0.2); font-family:system-ui,-apple-system,Segoe UI,Roboto; }
        #search{ position:absolute; left:10px; right:10px; top:10px; z-index:2; }
        #search input{ width:100%; border-radius:12px; padding:12px; border:1px solid #e5e7eb; }
      </style>
      <script src="https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places"></script>
    </head>
    <body>
      <div id="search"><input id="searchBox" placeholder="Search locations..."/></div>
      <div id="map"></div>
      <div id="controls">
        <button id="zoomIn" class="btn">+</button>
        <button id="zoomOut" class="btn">-</button>
        <button id="add" class="btn">Add</button>
      </div>
      <script>
        let map; let marker;
        function init(center){
          map = new google.maps.Map(document.getElementById('map'), {
            center: center || {lat:28.6139, lng:77.2090},
            zoom: 12,
            mapTypeId: '${satellite ? 'satellite' : 'roadmap'}'
          });
          const input = document.getElementById('searchBox');
          const searchBox = new google.maps.places.SearchBox(input);
          map.addListener('bounds_changed', () => { searchBox.setBounds(map.getBounds()); });
          searchBox.addListener('places_changed', () => {
            const places = searchBox.getPlaces();
            if (!places || places.length === 0) return;
            const place = places[0];
            if (!place.geometry || !place.geometry.location) return;
            map.panTo(place.geometry.location);
            map.setZoom(14);
            if (marker) marker.setMap(null);
            marker = new google.maps.Marker({ map, position: place.geometry.location });
          });
          document.getElementById('zoomIn').onclick = () => map.setZoom(map.getZoom()+1);
          document.getElementById('zoomOut').onclick = () => map.setZoom(map.getZoom()-1);
          document.getElementById('add').onclick = () => {
            const c = map.getCenter();
            marker = new google.maps.Marker({ map, position: c });
          };
          if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos)=>{
              const p = {lat: pos.coords.latitude, lng: pos.coords.longitude};
              map.setCenter(p);
            });
          }
        }
        window.onload = () => init();
      </script>
    </body>
  </html>`, [satellite]);

  // NOTE: Temporarily render a placeholder if WebView is not installed yet,
  // to avoid bundler "Unable to resolve module react-native-webview" errors.
  let WebViewComp: any = null;
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    WebViewComp = require('react-native-webview').WebView;
  } catch (e) {
    WebViewComp = null;
  }
  const hasNative = !!(NativeModules && (NativeModules as any).RNCWebView); // avoid TurboModule crash if not installed

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Live Map</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity style={styles.badge} onPress={() => setSatellite(s => !s)}>
            <Text style={{ fontWeight: '700' }}>{satellite ? 'Roadmap' : 'Satellite'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.badge, { width: 36, alignItems: 'center' }]}>
            <Text style={{ fontSize: 18 }}>＋</Text>
          </TouchableOpacity>
        </View>
      </View>
      {WebViewComp && hasNative ? (
        <WebViewComp originWhitelist={["*"]} source={{ html }} style={{ flex: 1 }} geolocationEnabled />
      ) : (
        <View style={styles.placeholder}> 
          <Text style={{ textAlign: 'center' }}>
            Map requires react-native-webview. Please run:\n
            1) npm install\n
            2) npx pod-install ios (iOS)\n
            Then rebuild the app.
          </Text>
        </View>
      )}
      <View style={styles.nearbyHeader}><Text style={{ fontWeight: '700' }}>Nearby Locations</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.tab,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { color: '#fff', fontSize: 22, fontWeight: '800' },
  badge: { backgroundColor: '#EAF6F3', paddingVertical: 6, paddingHorizontal: 10, borderRadius: radii.pill },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
  nearbyHeader: { padding: spacing.lg },
});
