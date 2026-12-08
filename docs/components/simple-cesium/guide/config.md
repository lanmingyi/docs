# 配置

## 默认配置

```typescript
import { defaultConfig } from '@simple/cesium'
```

### defaultConfig 结构

```typescript
{
  DEFAULT_VIEWER_NAME: 'cesium-box',

  // 默认底图 URL
  defaultImageryUrl: {
    url: '/map/globe/{z}/{x}/{y}.jpg',
    tilingScheme: new GeographicTilingScheme(),
    minimumLevel: 0,
    maximumLevel: 19
  },

  // 默认地形 URL
  defaultTerrainUrl: '/map/terrain/',

  // Viewer 默认构造参数
  viewerConfig: {
    infoBox: false,
    animation: false,
    homeButton: false,
    geocoder: false,
    shouldAnimate: false,
    baseLayerPicker: false,
    fullscreenButton: false,
    timeline: false,
    sceneMode: SceneMode.SCENE2D,
    selectionIndicator: true,
    navigationHelpButton: false,
    sceneModePicker: false,
    terrain: false
  },

  // 时间同步配置
  synchronizeConfig: {
    maxTime: 5,
    interval: 1000,
    minSpeed: 0.001,
    cacheSize: 3,
    defaultStopTime: '9999/12/31 23:59:59'
  },

  // 事件配置
  eventConfig: {
    clickAndDbClickInterval: 100,
    defaultLeftClick: true,
    defaultRightClick: false,
    defaultClearClick: false,
    defaultDoubleClick: false,
    defaultMouseMove: false,
    defaultLeftUp: false,
    defaultLeftDown: false
  },

  // 导航控件配置
  navigation: {
    duration: 3,
    enableCompass: true,
    enableDistanceLegend: true,
    enableCompassOuterRing: true,
    enableZoomControls: true
  }
}
```

## Label 默认配置

```typescript
import { labelDefaultConfig } from '@simple/cesium'
// { font: '14px sans-serif', pixelOffset: Cartesian2(18,0), ... }
```

## Billboard 默认配置

```typescript
import { billboardDefaultConfig } from '@simple/cesium'
// { scale: 1 }
```

## Token

```typescript
import { setToken } from '@simple/cesium'

setToken('your-cesium-ion-access-token')
```
