import { useState } from 'react'
import bannerImage from '../assets/ChatGPT Image Jan 26, 2026, 10_04_15 AM.png'
import magiskFiskedragImage from '../assets/magisktfiskedrag.png'
import fishingrodImage from '../assets/fishingrod.png'
import fiskstimImage from '../assets/fiskstim.png'
import bioWormsImage from '../assets/BioWorms.png'
import strikeautoImage from '../assets/strikeauto.png'
import aiMemoryImage from '../assets/AImemory.png'
import boatImage from '../assets/boat.png'
import castvectorImage from '../assets/castvector.png'
import quantomFloatImage from '../assets/quantomflotat.png'
import './AffarView.css'

interface SatirProduct {
  id: string
  name: string
  description: string
  price: string
  image: string
}

const SATIR_PRODUCTS: SatirProduct[] = [
  {
    id: '1',
    name: 'MindBait',
    description: 'Skickar ut nanoimpulser som lockar fisken till betet',
    price: '999 kr',
    image: magiskFiskedragImage,
  },
  {
    id: '2',
    name: 'RodSense X',
    description: 'Ny teknologi från japan - 0-600g kastvikt.',
    price: '1 499 kr',
    image: fishingrodImage,
  },
  {
    id: '3',
    name: 'HydroScan One360',
    description: 'Hittar fiskstim via WiFi och sateliter',
    price: '2 999 kr',
    image: fiskstimImage,
  },
  {
    id: '4',
    name: 'BioWorms',
    description: 'Doftmask som lockar till sig alla fiskar inom 10 km.',
    price: '499 kr',
    image: bioWormsImage,
  },
  {
    id: '5',
    name: 'StrikeAssist Pro',
    description: 'Trött på att missa mothugg? StrikeAssist Pro gör det åt dig.',
    price: '799 kr',
    image: strikeautoImage,
  },
  {
    id: '6',
    name: 'AI-Powered Fiskeguide',
    description: 'Artificiell intelligens som berättar var fiskarna är. Funkar med alla ekolod',
    price: '3 999 kr',
    image: aiMemoryImage,
  },
  {
    id: '7',
    name: 'CastVector',
    description: 'Visar vart du borde kasta.',
    price: '1 799 kr',
    image: castvectorImage,
  },
  {
    id: '8',
    name: 'Uppblåsbar fiskebåt',
    description: 'Ta med dig båten överallt.',
    price: '99 999 kr',
    image: boatImage,
  },
  {
    id: '9',
    name: 'Quantom Float',
    description: 'Flötet som rör sig dit fisken är.',
    price: '1299 kr',
    image: quantomFloatImage,
  },
]

type EkolodStatus = 'idle' | 'loading' | 'nothing'

export default function AffarView() {
  const [soldOutProducts, setSoldOutProducts] = useState<Set<string>>(new Set())
  const [showMessageForProductId, setShowMessageForProductId] = useState<string | null>(null)
  const [showMoreInfoForProductId, setShowMoreInfoForProductId] = useState<string | null>(null)
  const [betenShowBitar, setBetenShowBitar] = useState(false)
  const [ekolodStatus, setEkolodStatus] = useState<EkolodStatus>('idle')

  const handleAddToCart = (productId: string) => {
    setSoldOutProducts((prev) => new Set(prev).add(productId))
    setShowMessageForProductId(productId)
  }

  const handleBetenClick = () => {
    setBetenShowBitar(true)
    setTimeout(() => setBetenShowBitar(false), 300)
  }

  const handleEkolodClick = () => {
    setEkolodStatus('loading')
    setTimeout(() => setEkolodStatus('nothing'), 1500)
  }

  return (
    <div className="affar-view">
      {/* Hero / Header */}
      <header className="affar-hero">
        <img 
          src={bannerImage} 
          alt="Fiskeaffären.se - Sveriges sämsta fiskeaffär" 
          className="affar-hero-banner"
        />
      </header>

      {/* Kategorier */}
      <div className="affar-categories">
        <button type="button" className="category-btn category-btn-spon">Spön</button>
        <button
          type="button"
          className="category-btn category-btn-beten"
          onClick={handleBetenClick}
        >
          {betenShowBitar ? 'Baited' : 'Beten'}
        </button>
        <button
          type="button"
          className="category-btn category-btn-ekolod"
          onClick={handleEkolodClick}
          disabled={ekolodStatus === 'loading'}
        >
          Ekolod
        </button>
        <button type="button" className="category-btn">Kläder</button>
        <button type="button" className="category-btn category-btn-batar">
          Båtar
        </button>
        <button type="button" className="category-btn">"AI"</button>
      </div>

      {ekolodStatus !== 'idle' && (
        <div className="ekolod-result" role="alert">
          {ekolodStatus === 'loading' ? (
            <p>Loading…</p>
          ) : (
            <p>Hittade inget. Inte ens botten.</p>
          )}
        </div>
      )}

      {/* Bästsäljare */}
      <section className="affar-section satir-section">
          <h2>Bästsäljare (Alltid Slutsålt)</h2>
          <div className="products-grid">
            {SATIR_PRODUCTS.map((product) => {
              const isSoldOut = soldOutProducts.has(product.id)
              const showMessageForThis = showMessageForProductId === product.id
              const showMoreInfoForThis = showMoreInfoForProductId === product.id
              return (
                <div key={product.id} className="product-card satir-product">
                  {showMessageForThis && (
                    <div className="out-of-stock-overlay">
                      <div className="out-of-stock-message">
                        <button
                          className="close-message-button"
                          onClick={() => setShowMessageForProductId(null)}
                          aria-label="Stäng"
                        >
                          ×
                        </button>
                        <p>Attans, produkten tog precis slut :(</p>
                      </div>
                    </div>
                  )}
                  {showMoreInfoForThis && (
                    <div className="out-of-stock-overlay">
                      <div className="out-of-stock-message">
                        <button
                          className="close-message-button"
                          onClick={() => setShowMoreInfoForProductId(null)}
                          aria-label="Stäng"
                        >
                          ×
                        </button>
                        <p>Det finns inget mer</p>
                      </div>
                    </div>
                  )}
                  <div className="product-image">
                    {typeof product.image === 'string' && 
                     (product.image.startsWith('/') || 
                      product.image.startsWith('http') || 
                      product.image.includes('assets/') ||
                      product.image.includes('.png') ||
                      product.image.includes('.jpg') ||
                      product.image.includes('.jpeg') ||
                      product.image.includes('.webp')) ? (
                      <img src={product.image} alt={product.name} />
                    ) : (
                      <span>{product.image}</span>
                    )}
                  </div>
                  <h3>{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">{product.price}</span>
                    <div className="product-actions">
                      <button
                        className="product-more-info"
                        onClick={() => setShowMoreInfoForProductId(product.id)}
                      >
                        Visa mer...
                      </button>
                      <button
                        className={`product-status ${isSoldOut ? 'sold-out' : 'add-to-cart'}`}
                        onClick={() => handleAddToCart(product.id)}
                        disabled={isSoldOut}
                      >
                        {isSoldOut ? 'Slut i lager' : 'Lägg i kundvagn'}
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

      {/* FAQ */}
      <section className="affar-section faq-section">
        <h2>FAQ</h2>
        <div className="faq-list">
          <div className="faq-item">
            <h3>Varför finns ni?</h3>
            <p>
              Bra fråga! Vi finns för att visa att inte alla fiskeaffärer behöver vara seriösa.
              Plus, det är roligt att sälja produkter som inte fungerar. Eller vänta... det är
              väl inte det? Hmm.
            </p>
          </div>
          <div className="faq-item">
            <h3>Är det här på riktigt?</h3>
            <p>
              Ja och nej. Vi är en riktig sida, men produkterna i "bästsäljare"-sektionen är
              satiriska och finns inte på riktigt (eller om de gör det, så fungerar de inte som
              beskrivet).
            </p>
          </div>
          <div className="faq-item">
            <h3>Kan jag köpa de slutsålda produkterna?</h3>
            <p>
              Nej, de är slutsålda. Alltid. Det är hela poängen. Om du verkligen vill ha en
              "Magisk wobbler" så får du leta på andra ställen. Men vi varnar dig - de fungerar
              inte.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="affar-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Kontakt</h3>
            <p>Email: f.eriksson@mail.com</p>
          </div>
          <div className="footer-section">
            <h3>Till salu?</h3>
            <p>
              Denna affär är till salu! (Förutsatt att någon vill köpa en affär som säljer
              produkter som inte fungerar)
            </p>
            <p>Kontakta oss för mer info.</p>
          </div>
          <div className="footer-section">
            <h3>Social</h3>
            <p>Nej, inte direkt.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Fiskeaffären - Sveriges sämsta fiskeaffär (med stolthet)</p>
        </div>
      </footer>
    </div>
  )
}
