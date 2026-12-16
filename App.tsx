import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import './App.css';

type Template = {
  id: string;
  name: string;
  category: string;
  theme: string;
  symbol: string;
  eyebrow: string;
  heading: string;
  message: string;
};

const templates: Template[] = [
  {
    id: 'floral',
    name: 'Watercolor Bloom',
    category: 'Thank You',
    theme: 'floral',
    symbol: '🌸',
    eyebrow: 'A LITTLE NOTE FOR YOU',
    heading: 'Thank You',
    message: 'Your kindness means more than words can express. Sending you love and appreciation.'
  },
  {
    id: 'royal',
    name: 'Royal Midnight',
    category: 'Birthday',
    theme: 'royal',
    symbol: '✦',
    eyebrow: 'A MOMENT TO CELEBRATE',
    heading: 'You Are Special',
    message: 'May your days be filled with beautiful moments, happiness and endless blessings.'
  },
  {
    id: 'cute',
    name: 'Cute Confetti',
    category: 'Birthday',
    theme: 'cute',
    symbol: '🎈',
    eyebrow: 'HIP HIP HOORAY!',
    heading: 'Happy Birthday',
    message: 'Wishing you laughter, sweet surprises and a day full of wonderful memories!'
  },
  {
    id: 'minimal',
    name: 'Minimal Elegance',
    category: 'Thank You',
    theme: 'minimal',
    symbol: '♡',
    eyebrow: 'A SIMPLE MESSAGE',
    heading: 'With Love',
    message: 'Some feelings are best expressed with a simple thank you and a warm smile.'
  },
  {
    id: 'sunshine',
    name: 'Golden Sunshine',
    category: 'Birthday',
    theme: 'sunshine',
    symbol: '☀',
    eyebrow: 'SHINE BRIGHT',
    heading: 'Happy Birthday',
    message: 'May your life always shine with happiness, success and beautiful memories.'
  },
  {
    id: 'friendship',
    name: 'Forever Friends',
    category: 'Friendship',
    theme: 'friendship',
    symbol: '🦋',
    eyebrow: 'TO MY DEAREST FRIEND',
    heading: 'Lucky to Have You',
    message: 'A true friend makes ordinary moments extraordinary. Thank you for being you.'
  },
  {
    id: 'anniversary',
    name: 'Romantic Rose',
    category: 'Anniversary',
    theme: 'anniversary',
    symbol: '♥',
    eyebrow: 'CELEBRATING LOVE',
    heading: 'Happy Anniversary',
    message: 'May your love grow stronger and your journey together become more beautiful.'
  },
  {
    id: 'traditional',
    name: 'Traditional Blessings',
    category: 'Festival',
    theme: 'traditional',
    symbol: '🪔',
    eyebrow: 'WITH LOVE AND BLESSINGS',
    heading: 'Festival Wishes',
    message: 'May your home be filled with peace, prosperity, happiness and divine blessings.'
  },
  {
    id: 'watercolor',
    name: 'Dreamy Pastels',
    category: 'Friendship',
    theme: 'watercolor',
    symbol: '🌷',
    eyebrow: 'A LITTLE HAPPINESS',
    heading: 'Stay Wonderful',
    message: 'Keep smiling, keep dreaming and keep spreading your beautiful positive energy.'
  },
  {
    id: 'nature',
    name: 'Nature Love',
    category: 'Thank You',
    theme: 'nature',
    symbol: '🍃',
    eyebrow: 'GROW WITH LOVE',
    heading: 'Thank You',
    message: 'Like a beautiful garden, your kindness makes the world a better place.'
  },
  {
    id: 'celebration',
    name: 'Grand Celebration',
    category: 'Birthday',
    theme: 'celebration',
    symbol: '🎉',
    eyebrow: 'LET THE CELEBRATION BEGIN',
    heading: 'Celebrate Today',
    message: 'Make a wish, embrace happiness and enjoy every beautiful moment!'
  },
  {
    id: 'lavender',
    name: 'Lavender Dreams',
    category: 'Festival',
    theme: 'lavender',
    symbol: '✨',
    eyebrow: 'SENDING WARM WISHES',
    heading: 'Best Wishes',
    message: 'May every new beginning bring you hope, courage and countless reasons to smile.'
  }
];

const categories = [
  'All',
  'Birthday',
  'Anniversary',
  'Friendship',
  'Thank You',
  'Festival'
];

function App() {
  const cardRef = useRef<HTMLDivElement>(null);

  const [selectedId, setSelectedId] = useState('floral');
  const [category, setCategory] = useState('All');
  const [recipient, setRecipient] = useState('Someone Special');
  const [sender, setSender] = useState('With love ♡');
  const [heading, setHeading] = useState('Thank You');
  const [message, setMessage] = useState(templates[0].message);
  const [eyebrow, setEyebrow] = useState(templates[0].eyebrow);
  const [loading, setLoading] = useState(false);

  const selectedTemplate =
    templates.find((item) => item.id === selectedId) || templates[0];

  const filteredTemplates =
    category === 'All'
      ? templates
      : templates.filter((item) => item.category === category);

  function chooseTemplate(template: Template) {
    setSelectedId(template.id);
    setHeading(template.heading);
    setMessage(template.message);
    setEyebrow(template.eyebrow);
  }

  async function downloadPNG() {
    if (!cardRef.current) return;

    try {
      setLoading(true);

      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        backgroundColor: null,
        useCORS: true
      });

      const link = document.createElement('a');
      link.download = `Wishcraft-${selectedTemplate.name}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('PNG download error:', error);
      alert('Unable to download PNG. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function downloadPDF() {
    if (!cardRef.current) return;

    try {
      setLoading(true);

      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        backgroundColor: null,
        useCORS: true
      });

      const image = canvas.toDataURL('image/png');

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a5'
      });

      pdf.addImage(image, 'PNG', 0, 0, 210, 148);
      pdf.save(`Wishcraft-${selectedTemplate.name}.pdf`);
    } catch (error) {
      console.error('PDF download error:', error);
      alert('Unable to create PDF. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function resetCard() {
    setSelectedId('floral');
    setCategory('All');
    setRecipient('Someone Special');
    setSender('With love ♡');
    setHeading(templates[0].heading);
    setMessage(templates[0].message);
    setEyebrow(templates[0].eyebrow);
  }

  return (
    <div className="app">

      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">✿</span>
          Wishcraft <span>AI</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#templates">Templates</a>
          <a href="#create">Create a Card</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-label">✦ A LITTLE MAGIC IN EVERY MESSAGE</span>
            <h1>Make Every Wish <span>Feel Special.</span></h1>
            <p>
              Turn your feelings into beautiful greeting cards.
              Personalize your message, choose your favourite design
              and make every moment unforgettable.
            </p>
            <a href="#create" className="primary-btn">
              Create Your Card ✨
            </a>
          </div>
          <div className="hero-art">
            <div className="hero-card">
              <span>🌷</span>
              <h2>A little happiness</h2>
              <p>Made with love, just for you.</p>
              <span>♡</span>
            </div>
            <div className="floating-flower">✿</div>
            <div className="floating-star">✦</div>
          </div>
        </section>

        <section className="creator-section" id="create">
          <div className="section-heading">
            <span>YOUR CREATIVITY STARTS HERE</span>
            <h2>Create Something Beautiful</h2>
            <p>Personalize every little detail of your greeting card.</p>
          </div>

          <div className="creator-layout">

            <div className="editor-panel">
              <h3>✦ Card Details</h3>
              <p className="panel-subtitle">Make your greeting personal.</p>

              <label htmlFor="recipient">Who is this card for?</label>
              <input
                id="recipient"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Enter recipient name"
              />

              <label htmlFor="sender">From</label>
              <input
                id="sender"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder="Enter your name"
              />

              <label htmlFor="heading">Card heading</label>
              <input
                id="heading"
                value={heading}
                onChange={(e) => setHeading(e.target.value)}
                placeholder="Enter card heading"
              />

              <label htmlFor="eyebrow">Small caption</label>
              <input
                id="eyebrow"
                value={eyebrow}
                onChange={(e) => setEyebrow(e.target.value)}
                placeholder="Enter a small caption"
              />

              <label htmlFor="message">Your message</label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                placeholder="Write your beautiful message..."
              />

              <button className="reset-btn" onClick={resetCard}>
                ↻ Reset Details
              </button>
            </div>

            <div className="preview-panel">
              <div className="preview-heading">
                <div>
                  <h3>Live Preview</h3>
                  <p>Your greeting card updates automatically.</p>
                </div>
                <span className="preview-status">● Live</span>
              </div>

              <div
                className={`greeting-card theme-${selectedTemplate.theme}`}
                ref={cardRef}
              >
                <div className="card-decoration decoration-one">
                  {selectedTemplate.symbol}
                </div>
                <div className="card-decoration decoration-two">✦</div>

                <div className="card-content">
                  <div className="card-top-symbol">
                    ✦ <span>{selectedTemplate.symbol}</span> ✦
                  </div>

                  <div className="card-eyebrow">
                    {eyebrow || 'A SPECIAL MESSAGE'}
                  </div>

                  <div className="card-heart">♡</div>

                  <p className="card-recipient">
                    For {recipient || 'Someone Special'}
                  </p>

                  <h2>{heading || 'A Special Wish'}</h2>

                  <div className="card-divider"></div>

                  <p className="card-message">
                    {message || 'Your beautiful message goes here.'}
                  </p>

                  <p className="card-sender">
                    {sender || 'With love ♡'}
                  </p>

                  <div className="card-bottom-symbol">✧ ✦ ✧</div>
                </div>
              </div>

              <div className="download-actions">
                <button
                  className="download-btn"
                  onClick={downloadPNG}
                  disabled={loading}
                >
                  {loading ? 'Preparing...' : '↓ Download PNG'}
                </button>

                <button
                  className="pdf-btn"
                  onClick={downloadPDF}
                  disabled={loading}
                >
                  ↓ Download PDF
                </button>

                <button
                  className="print-btn"
                  onClick={() => window.print()}
                >
                  ♧ Print Card
                </button>
              </div>
              <p className="print-note">
                PDF is formatted for A5 landscape printing.
              </p>
            </div>
          </div>
        </section>

        <section className="templates-section" id="templates">
          <div className="section-heading">
            <span>FIND YOUR PERFECT DESIGN</span>
            <h2>Explore Beautiful Templates</h2>
            <p>Choose a design that expresses your feelings.</p>
          </div>

          <div className="category-list">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? 'category active' : 'category'}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="template-grid">
            {filteredTemplates.map((template) => (
              <button
                key={template.id}
                className={
                  selectedId === template.id
                    ? 'template-item selected'
                    : 'template-item'
                }
                onClick={() => chooseTemplate(template)}
              >
                <div className={`template-thumbnail theme-${template.theme}`}>
                  <span>{template.symbol}</span>
                  <small>{template.eyebrow}</small>
                  <strong>{template.heading}</strong>
                  <i>♡</i>
                </div>

                <div className="template-info">
                  <div>
                    <strong>{template.name}</strong>
                    <small>{template.category}</small>
                  </div>
                  <span>{selectedId === template.id ? '✓' : '+'}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span>WHY WISHCRAFT?</span>
            <h2>Make Your Wishes Memorable</h2>
          </div>

          <div className="feature-grid">
            <div className="feature-box">
              <span>✨</span>
              <h3>Creative Designs</h3>
              <p>Explore unique greeting-card designs for every occasion.</p>
            </div>
            <div className="feature-box">
              <span>♡</span>
              <h3>Personal Touch</h3>
              <p>Add names and messages to make every card special.</p>
            </div>
            <div className="feature-box">
              <span>📄</span>
              <h3>PDF Download</h3>
              <p>Save your beautiful card as a printable PDF.</p>
            </div>
            <div className="feature-box">
              <span>🖨️</span>
              <h3>Easy Printing</h3>
              <p>Print your card and share happiness with loved ones.</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="brand">
          ✿ Wishcraft <span>AI</span>
        </a>
        <p>Made with ♡ to make your moments special.</p>
        <small>© 2026 Wishcraft AI. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;