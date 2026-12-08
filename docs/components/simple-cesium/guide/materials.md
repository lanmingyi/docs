# 自定义材质

内置多种 Cesium 自定义材质，通过 `registryMaterial()` 自动注册（已在入口 `index.ts` 中调用）。

```typescript
import { registryMaterial } from '@simple/cesium'
registryMaterial()
```

## 材质列表

| 材质 | 文件 | 说明 |
|------|------|------|
| BombRadiationMaterial | `BombRadiationMaterial.ts` | 弹爆辐射扩散效果 |
| SensorWaveMaterial | `SensorWaveMaterial.ts` | 传感器波纹效果 |
| CircleDiffuseMaterial | `CircleDiffuseMaterial.ts` | 圆形扩散效果 |
| CommunicationFlowMaterial | `CommunicationFlowMaterial.ts` | 通信流光效果 |
| PolylineFlowMaterial | `PolylineFlowMaterial.ts` | 线流光效果 |
| PolylineMilitaryMaterial | `PolylineMilitaryMaterial.ts` | 军事线箭头效果 |

### 使用示例

```typescript
import { Color, Material } from 'cesium'

// 在 entity 材质中使用
entity.polyline.material = new Material({
  fabric: {
    type: 'PolylineFlow',
    uniforms: {
      color: Color.RED,
      speed: 10
    }
  }
})

// 或在 polygon 等图形中使用
entity.polygon.material = new Material({
  fabric: {
    type: 'CircleDiffuse',
    uniforms: {
      color: Color.fromCssColorString('#00ff88')
    }
  }
})
```
