import React, { useEffect, useState } from 'react';
import styles from './SkillPopup.module.css';
import { injectGlobalStyles } from '../../styles/tokens';

export interface VoucherItem {
  id: string;
  text: string;
  amount?: string;
  threshold?: string;
  validity?: string;
  icon?: React.ReactNode;
  theme?: 'promo' | 'cyan' | 'gold' | 'green';
  isNew?: boolean;
  count?: number;
  size?: 'small' | 'big';
  leftDecoration?: string;
  rightDecoration?: string;
}

export interface SkillPopupProps {
  isOpen: boolean;
  onClose: () => void;
  variant?: 'default' | 'customizable' | 'full-bg';
  theme?: 'promo' | 'cyan' | 'gold' | 'green';
  title?: string;
  subtitle?: string;
  items?: VoucherItem[];
  ctaText?: string;
  onCtaClick?: () => void;
  helperText?: string;
  autoClose?: number;
  showTimer?: boolean;
  timerSeconds?: number;
  showCloseInfo?: boolean;
  showCouponValue?: boolean;
  couponValueAmount?: string;
  couponBundleLabel?: string;
  backdropImage?: string;
}

// const DefaultIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
//     <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
//   </svg>
// );

const InfoIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

export const SkillPopup: React.FC<SkillPopupProps> = ({
  isOpen,
  onClose,
  variant = 'default',
  theme = 'green',
  title = 'Surprise vouchers!',
  // subtitle, // Unused
  items = [],
  ctaText = 'Claim all',
  onCtaClick,
  helperText = 'Terms apply',
  autoClose,
  showTimer = true,
  timerSeconds = 45944,
  showCloseInfo = false,
  showCouponValue = true,
  couponValueAmount = '$22.50',
  couponBundleLabel = 'Coupon bundle',
  backdropImage,
}) => {
  const [visible, setVisible] = useState(isOpen);
  const [timerDisplay, setTimerDisplay] = useState('12:27:44');

  useEffect(() => {
    injectGlobalStyles();
  }, []);

  useEffect(() => {
    setVisible(isOpen);
    if (isOpen && autoClose) {
      const timer = setTimeout(onClose, autoClose);
      return () => clearTimeout(timer);
    }
  }, [isOpen, autoClose, onClose]);

  useEffect(() => {
    if (isOpen && showTimer) {
      const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      };
      setTimerDisplay(formatTime(timerSeconds));
    }
  }, [isOpen, showTimer, timerSeconds]);

  if (!visible) return null;

  const handleCtaClick = () => {
    if (onCtaClick) {
      onCtaClick();
    } else {
      onClose();
    }
  };

  // const getThemeColors = () => {
  //   switch (theme) {
  //     case 'cyan':
  //       return {
  //         banner: 'var(--color-cyanBanner, #f0fbfb)',
  //         text: 'var(--color-cyanText, #007b7b)',
  //         tag: 'var(--color-cyanTag, #00b8b91f)',
  //         main: 'var(--color-cyanMain, #00b8b9)',
  //         textOnTag: 'var(--color-cyanTextOnTag, #007b7b)',
  //       };
  //     case 'gold':
  //       return {
  //         banner: 'var(--color-goldBanner, #fdf6e7)',
  //         text: 'var(--color-goldText, #b67a06)',
  //         tag: 'var(--color-goldTag, #ffc12233)',
  //         main: 'var(--color-goldMain, #ffc122)',
  //         textOnTag: 'var(--color-goldTextOnTag, #b67a06)',
  //       };
  //     case 'green':
  //       return {
  //         banner: 'var(--color-greenBanner, #e8f5e9)',
  //         text: 'var(--color-greenText, #2E7D32)',
  //         tag: 'var(--color-greenTag, #4CAF501f)',
  //         main: 'var(--color-greenMain, #4CAF50)',
  //         textOnTag: 'var(--color-greenTextOnTag, #2E7D32)',
  //       };
  //     default:
  //       return {
  //         banner: 'var(--color-promoBanner, #fff2f5)',
  //         text: 'var(--color-promoText, #e10543)',
  //         tag: 'var(--color-promoTag, #fe2c551f)',
  //         main: 'var(--color-tiktokRed, #fe2c55)',
  //         textOnTag: 'var(--color-promoTextOnTag, #e10543)',
  //       };
  //   }
  // };

  // const themeColors = getThemeColors();
  const popupGradient = theme === 'gold' 
    ? 'var(--color-popupGoldGradient, linear-gradient(180deg, #ffea82 0.13%, #ffe45d 30.32%, #fff7c8 82.76%))'
    : theme === 'green'
    ? 'var(--color-popupGreenGradient, linear-gradient(180deg, #4CAF50 0.13%, #e8f5e9 82.76%))'
    : 'var(--color-popupGradient, linear-gradient(180deg, #ff2557 0.13%, #ffe9ed 82.76%))';

  const containerClass = `${styles.container} ${
    variant === 'customizable' ? styles.variantCustomizable : styles.variantDefault
  }`;

  const getUpToTextColor = () => {
    if (theme === 'gold') return '#000000';
    if (theme === 'green') return '#ffffff';
    return '#ffffff';
  };

  const getAmountTextColor = () => {
    if (theme === 'gold') return '#ff4e19';
    if (theme === 'green') return '#ffe897';
    return '#ffe897';
  };

  const getCouponBundleColor = () => {
    if (theme === 'gold') return '#0000007a';
    if (theme === 'green') return '#ffffffbf';
    return '#ffffffbf';
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      {variant === 'default' && (
        <div className={styles.externalTitle}>
          <h2 
            className={styles.title}
            style={{
              background: theme === 'green'
                ? 'var(--color-titleGreenGradient, linear-gradient(90deg, #c8e6c9 2.05%, #ffffff 102.39%))'
                : 'var(--color-titleGradient, linear-gradient(90deg, #ffcad4 2.05%, #ffffff 102.39%))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {title}
          </h2>
        </div>
      )}
      
      <div 
        className={containerClass} 
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundImage: popupGradient,
        }}
      >
        {backdropImage && (
          <div className={styles.backdrop}>
            <img src={backdropImage} className={styles.backdropImage} alt="" />
          </div>
        )}

        <div className={styles.lights}>
          <div className={styles.ellipse2914}></div>
          <div className={styles.autoWrapper}>
            <div className={styles.ellipse2913}></div>
            <div className={styles.ellipse2915}></div>
          </div>
        </div>

        <div className={styles.content}>
          {variant === 'customizable' && (
            <div className={styles.customizableHeader}>
              <div className={styles.customizableFrame}>
                <div className={styles.tiktokLogo}>TikTok Shop</div>
                <div className={styles.vector}></div>
                <div className={styles.forYou}>For You</div>
              </div>
            </div>
          )}

          {showCouponValue && (
            <div className={styles.couponValue}>
              <div className={styles.couponValueFrame}>
                <span className={styles.upTo} style={{ color: getUpToTextColor() }}>Up to&nbsp;&nbsp;</span>
                <span className={styles.amount} style={{ color: getAmountTextColor() }}>{couponValueAmount}</span>
                <span className={styles.upTo} style={{ color: getUpToTextColor() }}>off</span>
              </div>
              <span className={styles.couponBundle} style={{ color: getCouponBundleColor() }}>{couponBundleLabel}</span>
            </div>
          )}

          <div className={styles.voucherList}>
            {items.map((item) => {
              const itemTheme = item.theme || theme;
              const itemThemeColors = itemTheme === 'cyan' 
                ? { banner: 'var(--color-cyanBanner, #f0fbfb)', text: 'var(--color-cyanText, #007b7b)', tag: 'var(--color-cyanTag, #00b8b91f)', main: 'var(--color-cyanMain, #00b8b9)', textOnTag: 'var(--color-cyanTextOnTag, #007b7b)' }
                : itemTheme === 'gold'
                ? { banner: 'var(--color-goldBanner, #fdf6e7)', text: 'var(--color-goldText, #b67a06)', tag: 'var(--color-goldTag, #ffc12233)', main: 'var(--color-goldMain, #ffc122)', textOnTag: 'var(--color-goldTextOnTag, #b67a06)' }
                : itemTheme === 'green'
                ? { banner: 'var(--color-greenBanner, #e8f5e9)', text: 'var(--color-greenText, #2E7D32)', tag: 'var(--color-greenTag, #4CAF501f)', main: 'var(--color-greenMain, #4CAF50)', textOnTag: 'var(--color-greenTextOnTag, #2E7D32)' }
                : { banner: 'var(--color-promoBanner, #fff2f5)', text: 'var(--color-promoText, #e10543)', tag: 'var(--color-promoTag, #fe2c551f)', main: 'var(--color-tiktokRed, #fe2c55)', textOnTag: 'var(--color-promoTextOnTag, #e10543)' };

              const isBig = item.size === 'big';

              return (
                <div 
                  key={item.id} 
                  className={`${styles.voucherItem} ${isBig ? styles.voucherItemBig : ''}`}
                  style={{
                    boxShadow: 'var(--shadow-subtle, 0px 2px 10px 0px rgba(0, 0, 0, 0.07))',
                  }}
                >
                  {(item.isNew || item.count) && (
                    <div 
                      className={styles.cornerBadge}
                      style={{
                        background: itemThemeColors.tag,
                      }}
                    >
                      <div 
                        className={styles.cornerBadgeMain}
                        style={{
                          background: itemThemeColors.main,
                        }}
                      >
                        {item.count && <span className={styles.countLabel}>x{item.count}</span>}
                      </div>
                      {item.isNew && (
                        <span 
                          className={styles.newLabel}
                          style={{
                            color: itemThemeColors.textOnTag,
                          }}
                        >
                          New
                        </span>
                      )}
                    </div>
                  )}

                  {item.leftDecoration && (
                    <div className={styles.leftDecoration}></div>
                  )}

                  <div 
                    className={`${styles.voucherContent} ${isBig ? styles.voucherContentBig : ''} ${styles.voucherContent12pxRadius}`}
                    style={{
                      background: itemThemeColors.banner,
                    }}
                  >
                    <div className={`${styles.voucherTextWrapper} ${isBig ? styles.voucherTextWrapperBig : ''}`}>
                      <span 
                        className={`${styles.voucherText} ${isBig ? styles.voucherTextBig : ''}`}
                        style={{
                          color: itemThemeColors.text,
                        }}
                      >
                        {item.amount || item.text}
                      </span>
                      {item.threshold && (
                        <div className={styles.thresholdWrapper}>
                          <span 
                            className={`${styles.thresholdText} ${isBig ? styles.thresholdTextBig : ''}`}
                          >
                            {item.threshold}
                          </span>
                          <div className={styles.infoIcon}>
                            <InfoIcon />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {item.rightDecoration && (
                    <div className={styles.rightDecoration}></div>
                  )}

                  {isBig && item.validity && (
                    <>
                      <div className={styles.divider}></div>
                      <div 
                        className={styles.trailing}
                        style={{
                          background: itemThemeColors.banner,
                        }}
                      >
                        <span className={styles.validity}>{item.validity}</span>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className={styles.footer}>
            {showTimer && (
              <div className={styles.timer}>
                <span className={styles.endsIn}>Ends in</span>
                <div className={styles.countdown}>
                  <div className={styles.timeUnit}>
                    <span className={styles.timeValue}>{timerDisplay.split(':')[0]}</span>
                  </div>
                  <div className={styles.separator}>
                    <div className={styles.dot}></div>
                    <div className={styles.dot}></div>
                  </div>
                  <div className={styles.timeUnit}>
                    <span className={styles.timeValue}>{timerDisplay.split(':')[1]}</span>
                  </div>
                  <div className={styles.separator}>
                    <div className={styles.dot}></div>
                    <div className={styles.dot}></div>
                  </div>
                  <div className={styles.timeUnit}>
                    <span className={styles.timeValue}>{timerDisplay.split(':')[2]}</span>
                  </div>
                </div>
              </div>
            )}

            <button 
              className={styles.ctaButton}
              onClick={handleCtaClick}
              style={{
                background: theme === 'gold' 
                  ? 'linear-gradient(90deg, #ffc122 0%, #e1a800 100%)'
                  : theme === 'green'
                  ? 'linear-gradient(90deg, #4CAF50 0%, #2E7D32 100%)'
                  : 'linear-gradient(90deg, #fe2c55 0%, #ff2557 100%)',
              }}
            >
              {ctaText}
            </button>
          </div>
        </div>
      </div>

      {showCloseInfo && (
        <div className={styles.closeInfo}>
          <span className={styles.tC}>{helperText}</span>
          <button className={styles.closeButton} onClick={onClose}>
            <div className={styles.closeBackground}></div>
            <svg className={styles.closeIcon} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};
