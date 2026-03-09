import { useState } from 'react';
import { SkillPopup } from './components/SkillPopup';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [variant, setVariant] = useState<'default' | 'full-bg'>('default');

  const openPopup = (v: 'default' | 'full-bg') => {
    setVariant(v);
    setIsOpen(true);
  };

  const closePopup = () => setIsOpen(false);

  const voucherItems = [
    { id: '1', text: 'Free shipping', amount: '$5.00' },
    { id: '2', text: '$7.50 off', amount: '$7.50' },
    { id: '3', text: '10% cashback bonus', amount: '10%' },
  ];

  return (
    <div className="App">
      <h1>TTS Shoptab Skill Popup</h1>
      <p className="description">
        Demonstration of the Skill Popup component with different design variants.
      </p>
      
      <div className="card-container">
        <div className="card-demo">
          <h2>Paper Design</h2>
          <p>Standard white card with shadow, mimicking physical paper material.</p>
          <button onClick={() => openPopup('default')}>
            Preview Paper Popup
          </button>
        </div>

        <div className="card-demo">
          <h2>Full Background</h2>
          <p>Immersive gradient background for high-impact promotions.</p>
          <button onClick={() => openPopup('full-bg')} className="secondary">
            Preview Full BG Popup
          </button>
        </div>
      </div>

      <SkillPopup
        isOpen={isOpen}
        onClose={closePopup}
        variant={variant}
        title="Surprise vouchers!"
        subtitle="Up to $22.50 off"
        items={voucherItems}
        ctaText={variant === 'full-bg' ? 'Claim All & Shop' : 'Claim All'}
        onCtaClick={() => {
          alert('Claimed!');
          closePopup();
        }}
      />
      
      <p className="read-the-docs">
        Edit <code>src/App.tsx</code> to test different configurations.
      </p>
    </div>
  );
}

export default App;
