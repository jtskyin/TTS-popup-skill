# 设计差异分析报告

## 当前实现 vs Figma 设计稿

### 一、整体结构差异

#### Figma 设计稿包含：
1. **多层级设计变体**
   - Default coupon pop-up (默认弹窗)
   - Customizable coupon pop-up (可定制弹窗)
   - Default coupon list (默认优惠券列表)
   - Customizable coupon list (可定制优惠券列表)
   
2. **细粒度组件系统**
   - _Backdrop (背景层)
   - _Small coupon (小优惠券)
   - _Big coupon (大优惠券)
   - _CTA (行动召唤区)
   - _Timer (倒计时)
   - _Close info (关闭信息)
   - _Pop up title (弹窗标题)
   - _Background overlay (背景遮罩)

### 二、样式参数差异

#### 颜色系统
| 元素 | Figma 设计 | 当前实现 | 状态 |
|------|------------|---------|------|
| 主色调渐变 | `linear-gradient(90deg, #ffcad4, #ffffff)` (文字渐变) | `#FF7E5F → #FE3A82` | ❌ 不匹配 |
| 弹窗背景 | 粉紫色渐变、金色渐变等多种变体 | 白色背景 | ❌ 不匹配 |
| 优惠券背景 | 粉色、青色、金色三种 | 灰色背景 | ❌ 不匹配 |
| 按钮渐变 | `#ff2557 → #ffe9ed` | `#FF7E5F → #FE3A82` | ❌ 不匹配 |

#### 字体样式
| 属性 | Figma 设计 | 当前实现 |
|------|------------|---------|
| 标题字体 | "TikTok Display", 28px, 700 | 24px, 700 |
| 优惠券金额 | "TikTok Sans", 20px-24px, 700 | 14px, 500 |
| 次要文本 | "TikTok Text"/"TikTok Sans", 11px-14px | 14px, 400 |

#### 尺寸和间距
| 元素 | Figma 设计 | 当前实现 |
|------|------------|---------|
| 弹窗宽度 | 280px / 256px | 360px |
| 圆角 | 20px 20px 32px 32px | 16px |
| 优惠券高度 | 72px (小) / 136px (大) | 可变 |
| 内边距 | 11px 7px 0px | 24px |

#### 视觉效果
| 效果 | Figma 设计 | 当前实现 |
|------|------------|---------|
| 背景模糊 | `backdrop-filter: blur(30px)` | 无 |
| 光晕效果 | 多层模糊光晕 | 无 |
| 优惠券阴影 | `0px 2px 10px rgba(0,0,0,0.07)` | 无 |
| 边框 | 半透明白色边框 | 无 |

### 三、功能组件差异

#### 缺少的组件：
1. **倒计时组件**
   - 小时:分钟:秒显示
   - 深色和浅色两种变体
   - 支持显示 "Ends in" 前缀

2. **自动关闭提示**
   - "Closing in 5s" 文本
   - "Terms apply" 带下划线链接

3. **优惠券变体系统**
   - 小优惠券 (3种配色方案)
   - 大优惠券 (3种配色方案)
   - 支持 xN 数量标签
   - "New" 标签

4. **背景装饰系统**
   - 装饰性背景图片
   - 发光光晕效果
   - 可定制化标题区

5. **关闭按钮**
   - 半透明黑色圆形背景
   - X 图标

### 四、设计变量提取

#### 新增设计令牌
```typescript
colors: {
  // TikTok 品牌色
  tiktokRed: '#FE2C55',
  tiktokCyan: '#00B8B9',
  tiktokGold: '#FFC122',
  
  // 渐变
  popupGradient: 'linear-gradient(180deg, #ff2557 0.13%, #ffe9ed 82.76%)',
  popupGoldGradient: 'linear-gradient(180deg, #ffea82 0.13%, #ffe45d 30.32%, #fff7c8 82.76%)',
  titleGradient: 'linear-gradient(90deg, #ffcad4 2.05%, #ffffff 102.39%)',
  
  // 优惠券背景
  promoBanner: '#fff2f5',
  cyanBanner: '#f0fbfb',
  goldBanner: '#fdf6e7',
  
  // 文字颜色
  promoText: '#e10543',
  cyanText: '#007b7b',
  goldText: '#b67a06',
}
```

### 五、优化计划

1. **Phase 1: 更新设计令牌**
   - 引入 TikTok 品牌色
   - 添加新的渐变和背景色
   - 更新字体系统

2. **Phase 2: 重构组件架构**
   - 分离 Popup 容器和内容
   - 创建 CouponItem 子组件
   - 添加 Timer 组件
   - 添加 CloseInfo 组件

3. **Phase 3: 实现视觉效果**
   - 添加背景模糊
   - 实现光晕效果
   - 添加阴影和边框

4. **Phase 4: 添加变体系统**
   - 支持多种配色方案
   - 支持小/大优惠券切换
   - 支持可定制化模式
