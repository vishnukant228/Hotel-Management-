/* =============================================
   LUXESTAY — MAIN JAVASCRIPT
   ============================================= */

'use strict';

// ============================================
// NAVBAR — scroll effect + hamburger
// ============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    document.getElementById('backToTop').classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    document.getElementById('backToTop').classList.remove('visible');
  }

  // Active nav link based on scroll position
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ============================================
// HERO SLIDER
// ============================================
const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots   = document.querySelectorAll('.dot');
let currentSlide = 0;
let sliderInterval;

function goToSlide(index) {
  heroSlides[currentSlide].classList.remove('active');
  heroDots[currentSlide].classList.remove('active');
  currentSlide = (index + heroSlides.length) % heroSlides.length;
  heroSlides[currentSlide].classList.add('active');
  heroDots[currentSlide].classList.add('active');
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function startSlider() {
  sliderInterval = setInterval(nextSlide, 6000);
}

heroDots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(sliderInterval);
    goToSlide(parseInt(dot.dataset.index));
    startSlider();
  });
});

startSlider();

// ============================================
// BOOKING SEARCH
// ============================================
function searchRooms() {
  const destination = document.getElementById('destination').value;
  const checkIn     = document.getElementById('checkIn').value;
  const checkOut    = document.getElementById('checkOut').value;
  const guests      = document.getElementById('guests').value;
  const roomType    = document.getElementById('roomType').value;
  const result      = document.getElementById('searchResult');

  if (!destination) {
    showToast('⚠️ Please select a destination');
    return;
  }
  if (!checkIn || !checkOut) {
    showToast('⚠️ Please select check-in and check-out dates');
    return;
  }
  if (new Date(checkOut) <= new Date(checkIn)) {
    showToast('⚠️ Check-out must be after check-in');
    return;
  }

  const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
  const roomsFound = Math.floor(Math.random() * 8) + 3;

  result.classList.remove('hidden');
  result.innerHTML = `
    <strong>✅ Found ${roomsFound} available rooms</strong> at <em>${destination}</em> for ${nights} night${nights > 1 ? 's' : ''} — ${guests} — ${roomType}<br/>
    <small style="color:#555;margin-top:6px;display:block;">Scroll down to browse our featured rooms or <a href="#rooms" style="color:#2E7D32;font-weight:600">view all options</a>.</small>
  `;
  showToast(`🏨 ${roomsFound} rooms found in ${destination.split('—')[0].trim()}`);
}

// ============================================
// FILTER TABS
// ============================================
const filterBtns = document.querySelectorAll('.filter-btn');
const roomCards  = document.querySelectorAll('.room-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    roomCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = '';
        card.style.animation = 'fadeUp 0.4s ease both';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ============================================
// STATS COUNTER ANIMATION
// ============================================
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

function animateStats() {
  if (statsAnimated) return;
  statsAnimated = true;
  statNumbers.forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}

const statsStrip = document.querySelector('.stats-strip');
const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) animateStats();
}, { threshold: 0.3 });
if (statsStrip) statsObserver.observe(statsStrip);

// ============================================
// DESTINATION CARD — Quick fill search
// ============================================
function selectDest(dest) {
  const select = document.getElementById('destination');
  for (let i = 0; i < select.options.length; i++) {
    if (select.options[i].value === dest) {
      select.selectedIndex = i;
      break;
    }
  }
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  showToast(`📍 Destination set: ${dest.split('—')[0].trim()}`);
}

// ============================================
// TESTIMONIALS SLIDER
// ============================================
const testiTrack = document.getElementById('testiTrack');
let testiIndex = 0;
const testiCards = document.querySelectorAll('.testi-card');

function getTestiVisible() {
  if (window.innerWidth < 768) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

function slideTestimonials(dir) {
  const visible = getTestiVisible();
  const max = testiCards.length - visible;
  testiIndex = Math.max(0, Math.min(testiIndex + dir, max));
  const cardWidth = testiCards[0].offsetWidth + 28;
  testiTrack.style.transform = `translateX(-${testiIndex * cardWidth}px)`;
}

// Auto slide testimonials
setInterval(() => {
  const visible = getTestiVisible();
  if (testiIndex >= testiCards.length - visible) {
    testiIndex = 0;
    testiTrack.style.transform = 'translateX(0)';
  } else {
    slideTestimonials(1);
  }
}, 5000);

// ============================================
// ROOM MODAL DATA
// ============================================
const roomData = {
  deluxe1: {
    name: 'Ocean View Deluxe',
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    price: '$280',
    rating: '4.9',
    desc: 'Start every morning with a breathtaking ocean panorama from your private balcony. This spacious room features a king-size bed dressed in 600-thread-count Egyptian cotton, a marble en-suite bathroom, and curated minibar. Ocean views stretch as far as the eye can see.',
    features: ['Private Balcony', 'Ocean View', 'King Bed', 'Free WiFi', 'Air Conditioning', 'Room Service', 'Breakfast Included', 'Minibar'],
    size: '48 m²',
    capacity: '2 Guests',
  },
  suite1: {
    name: 'Executive Suite',
    img: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
    price: '$550',
    rating: '5.0',
    desc: 'A haven of refined elegance. The Executive Suite offers a separate living room, a dedicated butler on call 24 hours, a deep-soak Jacuzzi tub, and a dining area for private in-suite meals prepared by our award-winning culinary team.',
    features: ['Private Butler', 'Jacuzzi', 'Living Room', 'City/Sea View', 'In-Room Dining', 'Premium Minibar', 'Walk-in Wardrobe', 'Espresso Machine'],
    size: '96 m²',
    capacity: '2 Guests',
  },
  villa1: {
    name: 'Overwater Villa',
    img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    price: '$1,200',
    rating: '4.8',
    desc: 'Perched above the turquoise lagoon, this private overwater villa is the pinnacle of tropical escape. Step directly from your deck into the crystal-clear waters. Enjoy a private plunge pool, sunset deck, and complimentary snorkelling equipment.',
    features: ['Private Pool', 'Lagoon Access', 'Sunset Deck', 'Snorkelling Kit', 'Spa Bath', 'Beach Access', 'Hammock', 'Welcome Champagne'],
    size: '180 m²',
    capacity: '2 Guests',
  },
  pent1: {
    name: 'Sky Penthouse',
    img: 'https://images.unsplash.com/photo-1619292893771-bf2da8f6c0e2?w=800&q=80',
    price: '$2,500',
    rating: '5.0',
    desc: 'Occupying the entire top floor, the Sky Penthouse is a rooftop residence unlike any other. Panoramic floor-to-ceiling windows reveal the city skyline in every direction. Includes a private rooftop terrace, personal chef service, and complimentary chauffeur.',
    features: ['Panoramic Views', 'Private Terrace', 'Personal Chef', 'Chauffeur', 'Home Cinema', 'Private Gym', 'Valet Parking', 'Concierge'],
    size: '380 m²',
    capacity: '4 Guests',
  },
  deluxe2: {
    name: 'Garden Terrace Room',
    img: 'https://images.unsplash.com/photo-1560185009-5bf9f2849488?w=800&q=80',
    price: '$220',
    rating: '4.7',
    desc: 'Nestled amid lush tropical gardens, this serene room features a private terrace with direct garden access. The calming greenery and birdsong create a tranquil retreat, perfect for those seeking peace and connection with nature.',
    features: ['Private Terrace', 'Garden View', 'King Bed', 'Free WiFi', 'Air Conditioning', 'Coffee Machine', 'Bathrobes & Slippers', 'Morning Newspaper'],
    size: '42 m²',
    capacity: '2 Guests',
  },
  suite2: {
    name: 'Royal Honeymoon Suite',
    img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    price: '$680',
    rating: '4.9',
    desc: 'Designed exclusively for romance, the Royal Honeymoon Suite dazzles with rose-petal décor, a four-poster king bed draped in silk, a deep copper bathtub, and a private terrace for two. Champagne and chocolate-dipped strawberries await your arrival.',
    features: ['Four-Poster Bed', 'Copper Bathtub', 'Private Terrace', 'Champagne on Arrival', 'Rose Petal Turndown', 'Candlelit Dining', 'Pillow Menu', 'Spa Credits'],
    size: '110 m²',
    capacity: '2 Guests',
  },
};

function openModal(id) {
  const data = roomData[id];
  if (!data) return;
  const featuresHTML = data.features.map(f => `
    <div class="modal-feat-item"><i class="fas fa-check-circle"></i> ${f}</div>
  `).join('');
  document.getElementById('modalContent').innerHTML = `
    <img src="${data.img}" alt="${data.name}" class="modal-room-img"/>
    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;">
      <h2 class="modal-room-name">${data.name}</h2>
      <div style="display:flex;align-items:center;gap:6px;font-size:0.9rem;font-weight:600;">
        <i class="fas fa-star" style="color:#FBBF24"></i> ${data.rating}
      </div>
    </div>
    <p class="modal-room-price">${data.price} <span style="font-family:var(--font-body);font-size:0.78rem;color:var(--text-muted);font-weight:400;">/night</span></p>
    <div style="display:flex;gap:20px;margin-bottom:14px;font-size:0.82rem;color:var(--text-muted);">
      <span><i class="fas fa-ruler-combined" style="color:var(--gold);margin-right:5px;"></i>${data.size}</span>
      <span><i class="fas fa-users" style="color:var(--gold);margin-right:5px;"></i>${data.capacity}</span>
    </div>
    <p class="modal-room-desc">${data.desc}</p>
    <h4 style="font-size:0.82rem;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:12px;color:var(--mid);">Included Features</h4>
    <div class="modal-features-grid">${featuresHTML}</div>
    <button class="modal-book-btn" onclick="bookRoom('${data.name}', ${parseInt(data.price.replace(/[^0-9]/g,''))})">
      <i class="fas fa-concierge-bell" style="margin-right:8px;"></i>Book This Room
    </button>
  `;
  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

// ============================================
// BOOKING MODAL
// ============================================
function bookRoom(name, price) {
  closeModal();
  const checkIn  = document.getElementById('checkIn').value;
  const checkOut = document.getElementById('checkOut').value;
  const guests   = document.getElementById('guests').value;
  let nights = 1;
  if (checkIn && checkOut) {
    nights = Math.max(1, Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)));
  }
  const total = price * nights;

  document.getElementById('bookingModalContent').innerHTML = `
    <div class="booking-confirm-icon"><i class="fas fa-check-circle"></i></div>
    <h2 class="booking-confirm-title">Booking Confirmed!</h2>
    <p class="booking-confirm-sub">Your reservation has been successfully placed. A confirmation email is on its way.</p>
    <div class="booking-confirm-details">
      <p>Room <span>${name}</span></p>
      <p>Check-in <span>${checkIn || 'TBD'}</span></p>
      <p>Check-out <span>${checkOut || 'TBD'}</span></p>
      <p>Duration <span>${nights} night${nights > 1 ? 's' : ''}</span></p>
      <p>Guests <span>${guests}</span></p>
      <p style="border-top:1px solid #DDD;padding-top:12px;margin-top:8px;">
        Total <strong>$${total.toLocaleString()}</strong>
      </p>
    </div>
    <button class="booking-done-btn" onclick="closeBookingModal()">Done</button>
  `;
  setTimeout(() => {
    document.getElementById('bookingModal').classList.add('active');
    document.body.style.overflow = 'hidden';
  }, 200);
}

function closeBookingModal() {
  document.getElementById('bookingModal').classList.remove('active');
  document.body.style.overflow = '';
}

// ============================================
// GALLERY LIGHTBOX
// ============================================
function openLightbox(src) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

// ============================================
// NEWSLETTER
// ============================================
function subscribeNewsletter() {
  const email = document.getElementById('newsletterEmail').value.trim();
  if (!email || !email.includes('@')) {
    showToast('⚠️ Please enter a valid email address');
    return;
  }
  showToast('🎉 Subscribed! Exclusive offers coming your way.');
  document.getElementById('newsletterEmail').value = '';
}

// ============================================
// CONTACT FORM
// ============================================
function submitContact(e) {
  e.preventDefault();
  showToast('✉️ Message sent! We\'ll respond within 24 hours.');
  e.target.reset();
}

// ============================================
// TOAST NOTIFICATION
// ============================================
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3200);
}

// ============================================
// BACK TO TOP
// ============================================
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// SCROLL REVEAL (Intersection Observer)
// ============================================
const revealEls = document.querySelectorAll(
  '.room-card, .stat-item, .amenity-item, .dest-card, .testi-card, .gallery-item, .contact-item'
);

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, 80 * (Array.from(revealEls).indexOf(entry.target) % 4));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  revealObserver.observe(el);
});

// ============================================
// SET MIN DATE FOR BOOKING INPUTS
// ============================================
(function setMinDates() {
  const today = new Date().toISOString().split('T')[0];
  const checkInEl  = document.getElementById('checkIn');
  const checkOutEl = document.getElementById('checkOut');
  checkInEl.min = today;
  checkOutEl.min = today;

  checkInEl.addEventListener('change', () => {
    const nextDay = new Date(checkInEl.value);
    nextDay.setDate(nextDay.getDate() + 1);
    checkOutEl.min = nextDay.toISOString().split('T')[0];
    if (checkOutEl.value && checkOutEl.value <= checkInEl.value) {
      checkOutEl.value = nextDay.toISOString().split('T')[0];
    }
  });
})();

// ============================================
// KEYBOARD ESC — close modals / lightbox
// ============================================
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeBookingModal();
    closeLightbox();
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

// ============================================
// SMOOTH SCROLL for anchor links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});