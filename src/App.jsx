import './App.css'

import logo from './assets/kins-frosted-daydreams/logo.jpeg'
import heroImage from './assets/kins-frosted-daydreams/interior.jpeg'
import cupcakesImage from './assets/kins-frosted-daydreams/cupcakes.jpeg'
import browniesImage from './assets/kins-frosted-daydreams/brownies.jpeg'
import cookiesImage from './assets/kins-frosted-daydreams/chocolate-chip-cookie.jpeg'
import drinkImage from './assets/kins-frosted-daydreams/boba-drink.jpeg'
import pinkCupcakesImage from './assets/kins-frosted-daydreams/pink-cupcakes.jpeg'
import blueCookiesImage from './assets/kins-frosted-daydreams/blue-cookies.jpeg'
import lemonCakeImage from './assets/kins-frosted-daydreams/lemon-cake.jpeg'
import cookieSandwichImage from './assets/kins-frosted-daydreams/cookie-sandwich.jpeg'
import strawberriesImage from './assets/kins-frosted-daydreams/chocolate-strawberries.jpeg'
import lunchImage from './assets/kins-frosted-daydreams/quick-lunch.jpeg'
import displayImage from './assets/kins-frosted-daydreams/glass-display.jpeg'
import interiorImage from './assets/kins-frosted-daydreams/interior-2.jpeg'

const facebookUrl = 'https://www.facebook.com/profile.php?id=61579950579036'

const treatCards = [
  {
    title: 'Cupcakes',
    detail: 'Rotating flavors like Little Debbie Butterfly Cake, Lemon Blueberry, and Swiss Roll.',
    image: cupcakesImage,
    alt: 'A box of colorful frosted cupcakes from Kin\'s Frosted Daydreams',
  },
  {
    title: 'Brownies',
    detail: 'Rich case favorites, including Dubai, Turtle, and Cosmic brownie styles.',
    image: browniesImage,
    alt: 'Decorated brownies arranged in a bakery case',
  },
  {
    title: 'Cookies',
    detail: 'Fresh cookies, sandwich cookies, and Brown Butter Chocolate Chip favorites.',
    image: cookiesImage,
    alt: 'Brown butter chocolate chip cookies on a bakery tray',
  },
  {
    title: 'Boba & Drinks',
    detail: 'Bright, sweet sips that pair well with a bakery stop.',
    image: drinkImage,
    alt: 'A boba drink served at the bakery',
  },
  {
    title: 'Quick Lunch Finds',
    detail: 'Simple savory options may appear alongside the sweets. Check updates before visiting.',
    image: lunchImage,
    alt: 'Grab and go lunch items in the bakery cooler',
  },
  {
    title: 'Special Orders',
    detail: 'Cakes and custom bakes may be available by request. Message the shop for availability.',
    image: lemonCakeImage,
    alt: 'A decorated lemon dessert from the bakery',
  },
]

const galleryImages = [
  {
    src: pinkCupcakesImage,
    alt: 'Pink frosted cupcakes with colorful toppings',
    label: 'Blush cupcakes',
  },
  {
    src: blueCookiesImage,
    alt: 'Blue decorated cookies with piped frosting',
    label: 'Dreamy cookies',
  },
  {
    src: lemonCakeImage,
    alt: 'A lemon dessert with bright frosting',
    label: 'Lemon sweets',
  },
  {
    src: cookieSandwichImage,
    alt: 'A filled cookie sandwich dessert',
    label: 'Cookie sandwiches',
  },
  {
    src: strawberriesImage,
    alt: 'Chocolate covered strawberries with drizzle',
    label: 'Chocolate dipped',
  },
  {
    src: lunchImage,
    alt: 'Grab and go lunch items in the bakery cooler',
    label: 'Quick lunch',
  },
]

const reviewCards = [
  'Everything I have tried has been incredible!! Employees have been welcoming and sweet when coming in and really quick service. Love the extra vendors in the shop as well. Will definitely be returning!',
  'Bought one of everything for the entire staff and it was all top notch!!!! Outstanding.',
  'Nicest owner! There are so many options and even gluten free options. My girls love the boba drinks! I have went every week to try new goodies. Amazing!',
  'Everything is amazing. Highly recommend!!',
]

function App() {
  return (
    <div className="site-shell">
      <header className="topbar" aria-label="Primary navigation">
        <a className="brand-mark" href="#home" aria-label="Kin's Frosted Daydreams home">
          <img src={logo} alt="Kin's Frosted Daydreams logo" />
        </a>
        <nav className="nav-links">
          <a href="#treats">Treats</a>
          <a href="#about">About</a>
          <a href="#visit">Visit</a>
          <a href={facebookUrl} target="_blank" rel="noreferrer">
            Facebook
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Bakery in Waverly, Ohio</p>
            <h1>Sweet bakes, happy sips, and little daydreams.</h1>
            <p className="hero-text">
              Kin's Frosted Daydreams is a small bakery in Waverly serving cupcakes,
              brownies, cookies, boba drinks, and rotating treats in a bright,
              welcoming shop.
            </p>
            <div className="hero-actions" aria-label="Primary actions">
              <a className="button button-primary" href={facebookUrl} target="_blank" rel="noreferrer">
                View Facebook Updates
              </a>
              <a className="button button-secondary" href={facebookUrl} target="_blank" rel="noreferrer">
                Message for Availability
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <img src={heroImage} alt="Inside Kin's Frosted Daydreams bakery in Waverly" />
          </div>
        </section>

        <section className="section treats-section" id="treats" aria-labelledby="treats-title">
          <div className="section-heading">
            <p className="eyebrow">Bakes, sips & sweet finds</p>
            <div>
              <h2 id="treats-title">Something fun to discover.</h2>
              <p>
                From cupcakes and brownies to cookies, boba drinks, and quick lunch
                finds, Kin's keeps the case changing with something fun to discover.
              </p>
            </div>
          </div>
          <div className="treat-grid">
            {treatCards.map((treat) => (
              <article className="treat-card" key={treat.title}>
                <img src={treat.image} alt={treat.alt} />
                <div>
                  <h3>{treat.title}</h3>
                  <p>{treat.detail}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="fresh-note">
            Check Facebook for current hours, fresh batches, and shop updates.
          </p>
        </section>

        <section className="section gallery-section" aria-labelledby="gallery-title">
          <div className="section-heading centered">
            <p className="eyebrow">Sweet moments</p>
            <h2 id="gallery-title">Pretty bakes without the fuss.</h2>
          </div>
          <div className="photo-grid">
            {galleryImages.map((image) => (
              <figure className="photo-card" key={image.label}>
                <img src={image.src} alt={image.alt} />
                <figcaption>{image.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="about-images" aria-hidden="true">
            <img className="about-main" src={displayImage} alt="" />
            <img className="about-small" src={interiorImage} alt="" />
          </div>
          <div className="about-copy">
            <p className="eyebrow">Made for Pike County</p>
            <h2 id="about-title">A local bakery with a soft spot for fresh, fun treats.</h2>
            <p>
              Kin's Frosted Daydreams brings a welcoming bakery stop to Clough Street
              in Waverly. The case changes with fresh sweets, cupcakes, brownies,
              cookies, cakes, boba drinks, and occasional gluten-free options.
            </p>
            <p>
              Customers recommend the shop for friendly visits, quick service, and
              sweets that feel right for birthdays, errands, and everyday cravings.
            </p>
          </div>
        </section>

        <section className="section love-section" aria-labelledby="love-title">
          <div className="section-heading centered">
            <p className="eyebrow">Kind words</p>
            <h2 id="love-title">What customers are saying.</h2>
          </div>
          <div className="review-grid">
            {reviewCards.map((review) => (
              <article className="review-card" key={review}>
                <blockquote>{review}</blockquote>
              </article>
            ))}
          </div>
        </section>

        <section className="visit-section" id="visit" aria-labelledby="visit-title">
          <div className="visit-card">
            <p className="eyebrow">Visit the bakery</p>
            <h2 id="visit-title">Find Kin's Frosted Daydreams in Waverly.</h2>
            <div className="visit-details">
              <p>
                <strong>Address</strong>
                <span>102 Clough St, Waverly, OH 45690</span>
              </p>
              <p>
                <strong>Email</strong>
                <a href="mailto:kinsfrosteddaydreams@gmail.com">
                  kinsfrosteddaydreams@gmail.com
                </a>
              </p>
              <p id="facebook">
                <strong>Facebook</strong>
                <a href={facebookUrl} target="_blank" rel="noreferrer">
                  Kin's Frosted Daydreams
                </a>
              </p>
              <p>
                <strong>TikTok / Contact Handle</strong>
                <span>kinsfrosteddaydre</span>
              </p>
            </div>
          </div>
          <aside className="hours-card" aria-label="Hours note">
            <h3>Before you go</h3>
            <p>Check Facebook for current hours, fresh batches, and shop updates.</p>
            <p className="recent-hours">A recent post listed 11-5 for that day.</p>
            <a className="button button-primary" href={facebookUrl} target="_blank" rel="noreferrer">
              Follow for Fresh Updates
            </a>
          </aside>
        </section>
      </main>

      <footer className="footer">
        <img src={logo} alt="" aria-hidden="true" />
        <p>Kin's Frosted Daydreams</p>
        <a href={facebookUrl} target="_blank" rel="noreferrer">
          Follow Facebook for hours, bakes, and shop updates.
        </a>
      </footer>
    </div>
  )
}

export default App
