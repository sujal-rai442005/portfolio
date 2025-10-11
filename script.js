// Small UI behavior for menu, filters, modal, contact form

document.addEventListener('DOMContentLoaded', () => {
  // header menu toggle (mobile)
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  menuToggle?.addEventListener('click', () => {
    if (nav.style.display === 'flex') nav.style.display = '';
    else nav.style.display = 'flex';
  });

  // filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        if (filter === 'all' || card.dataset.type === filter) {
          card.style.display = '';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // modal logic for "View" buttons
  const modal = document.getElementById('modal');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');
  const modalBg = document.getElementById('modal-bg');

  const listingData = {
    1: {
      title: 'Bright 3-Bed Apartment',
      price: '$1,200,000',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder'
      ],
      meta: 'Downtown — 3 bed • 2 bath • 1,650 sqft',
      desc: 'Beautiful modern apartment, open kitchen, balcony with city view. Excellent location near transit and cafes.'
    },
    2: {
      title: 'Cozy Family House',
      price: '$3,500/mo',
      images: [
        'https://images.unsplash.com/photo-1572120360610-d971b9b6b14f?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder'
      ],
      meta: 'Suburbia — 4 bed • 3 bath • 2,300 sqft',
      desc: 'Spacious family home with private garden and garage. Quiet neighborhood and excellent schools.'
    },
    3: {
      title: 'Seafront Luxury Villa',
      price: '$4,750,000',
      images: [
        'https://images.unsplash.com/photo-1598928506311-447b3b2f5037?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder'
      ],
      meta: 'Coastal Estates — 6 bed • 6 bath • 6,200 sqft',
      desc: 'Exclusive villa with panoramic ocean views, private pool, and premium finishes throughout.'
    }
  };

  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.dataset.id;
      openModalWithListing(id);
    });
  });

  function openModalWithListing(id){
    const data = listingData[id];
    if (!data) return;
    modalContent.innerHTML = `
      <div style="display:flex;gap:1rem;flex-direction:column">
        <div style="display:flex;gap:1rem;flex-wrap:wrap">
          <img src="${data.images[0]}" alt="${data.title}" style="width:100%;max-height:420px;object-fit:cover;border-radius:8px">
        </div>
        <h2 id="modal-title">${data.title}</h2>
        <p style="margin:0.2rem 0;color:#6b7280">${data.meta} • <strong style="color:#111">${data.price}</strong></p>
        <p style="margin-top:0.6rem;color:#111">${data.desc}</p>
        <div style="margin-top:0.8rem;display:flex;gap:0.6rem">
          <a href="#contact" class="btn-primary" style="text-decoration:none">Contact about this property</a>
          <button class="btn-outline" id="modal-save">Save</button>
        </div>
      </div>
    `;
    modal.setAttribute('aria-hidden','false');
    modal.style.display = 'flex';
    setTimeout(()=> modal.style.opacity = '1', 20);
  }

  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    modal.style.opacity = '0';
    setTimeout(()=> modal.style.display = 'none', 200);
    modalContent.innerHTML = '';
  }

  modalClose?.addEventListener('click', closeModal);
  modalBg?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Contact form (simple mock)
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');
  form?.addEventListener('submit', async (e) => {
    // In a real site you'd post to your backend / CRM / email service here
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) {
      note.style.color = 'crimson';
      note.textContent = 'Please fill all fields.';
      return;
    }
    document.getElementById('submit-btn').disabled = true;
    note.style.color = 'green';
    note.textContent = 'Sending…';

    // simulate sending
    setTimeout(() => {
      note.textContent = 'Thanks — I will get back to you within 24 hours.';
      document.getElementById('submit-btn').disabled = false;
      form.reset();
    }, 900);
  });

  // footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Progressive enhancement: lazy images handled via loading="lazy" on img tags
});
