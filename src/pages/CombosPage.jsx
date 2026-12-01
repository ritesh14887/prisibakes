import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AppFooter from '../components/layout/AppFooter.jsx';

    function CombosPage({ onAddToCart }) {
      const [selectedBase, setSelectedBase] = useState({ name: 'Pizza Slice', cost: 80 });
      const [selectedSide, setSelectedSide] = useState({ name: 'French Fries', cost: 60 });
      const [selectedDrink, setSelectedDrink] = useState({ name: 'Real Fruit Juice', cost: 35 });
      const [guestCount, setGuestCount] = useState(15);
      const [toastMsg, setToastMsg] = useState('');

      const perBox = selectedBase.cost + selectedSide.cost + selectedDrink.cost;
      const totalPartyCost = perBox * guestCount;

      const triggerToast = (msg) => {
        setToastMsg(msg);
        setTimeout(() => setToastMsg(''), 2500);
      };

      const handleAddPresetCombo = (title, pricePerBox, defaultBoxes = 5) => {
        onAddToCart({
          id: `combo-${Date.now()}`,
          title: title,
          price: pricePerBox * defaultBoxes,
          quantity: 1,
          detail: `Box of ${defaultBoxes} (Party Combo Set @ ₹${pricePerBox}/box)`
        });
        triggerToast(`Added ${defaultBoxes} boxes of "${title}" to your tray!`);
      };

      const handleBookViaWhatsApp = () => {
        const msg = encodeURIComponent(
          `Hi PriSi Bakes! I would like to book a custom party order:\n` +
          `- Main: ${selectedBase.name}\n` +
          `- Side: ${selectedSide.name}\n` +
          `- Drink: ${selectedDrink.name}\n` +
          `- Quantity: ${guestCount} boxes\n` +
          `- Estimated Total: ₹${totalPartyCost.toLocaleString('en-IN')}`
        );
        window.open(`https://wa.me/919711636718?text=${msg}`, '_blank');
      };

      const presetCombos = [
        {
          id: 'preset-1',
          name: 'Pizza Slice + Burger + Cold Drink',
          price: 189,
          desc: 'Fresh oven-baked pan pizza slice, handcrafted veggie burger with melting cheddar, and a chilled bubbly beverage.',
          badge: 'Most Popular for Kids',
          badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
          img: '/images/asset-24.jpg'
        },
        {
          id: 'preset-2',
          name: 'Pizza Slice + French Fries + Real Fruit Juice',
          price: 179,
          desc: 'Cheese pizza slice, golden crispy french fries in party carton, and a Real Fruit Power juice pack.',
          badge: 'Party Favorite',
          badgeClass: 'bg-secondary-container text-on-secondary-container',
          img: '/images/asset-25.jpg'
        },
        {
          id: 'preset-3',
          name: 'Sandwich + French Fries + Real Fruit Juice',
          price: 159,
          desc: 'Multi-layer fresh garden vegetable club sandwich with creamy spread, crisp potato fries, and Real Fruit juice.',
          badge: 'Light & Fresh',
          badgeClass: 'bg-surface-variant text-on-surface',
          img: '/images/asset-26.jpg'
        },
        {
          id: 'preset-4',
          name: 'Burger + Garlic Bread + French Fries + Real Juice',
          price: 219,
          desc: 'Veggie cheese burger, herb garlic bread slices, crispy potato fries, and a Real Fruit Power juice pack.',
          badge: 'Grand Feast Box',
          badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
          img: '/images/asset-27.jpg'
        }
      ];

      return (
        <main className="flex flex-col relative w-full pt-28 pb-36 bg-surface px-margin">
          <div className="sr-only">Party Combos</div>
          <div className="flex flex-col w-full">
            {/* Hero */}
            <section className="relative w-full rounded-lg bg-surface-container-high overflow-hidden shadow-sm p-space-md mb-space-lg">
              <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-surface-variant/40 blur-2xl pointer-events-none"></div>
              <div className="absolute -left-6 bottom-0 w-28 h-28 rounded-full bg-secondary-container/40 blur-xl pointer-events-none"></div>
              <div className="relative z-10 flex flex-col gap-space-xs">
                <div className="flex items-center gap-space-xs">
                  <span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm shadow-xs">
                    <span className="material-symbols-outlined text-[14px]">celebration</span>
                    Kids & Family Parties
                  </span>
                  <span className="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[13px]">verified</span>
                    Freshly Prepared
                  </span>
                </div>
                <h1 className="font-display-sm text-display-sm text-primary tracking-tight mt-space-2xs">
                  Kids Birthday Parties & Food Combos
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Celebrate with good food & great mood! Freshly prepared, individually boxed meal combos for school celebrations, birthday bashes & joyful get-togethers.
                </p>
                <div className="mt-space-xs p-space-sm rounded-lg bg-surface-container-lowest shadow-sm flex items-start gap-space-sm">
                  <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary shrink-0 shadow-xs">
                    <span className="material-symbols-outlined text-[20px]">magic_button</span>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-space-2xs">
                      <span className="font-headline-md text-headline-md text-primary">Customisation Available</span>
                      <span className="material-symbols-outlined text-[16px] text-error" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Choose your favourite combinations as per your kids' taste, budget & dietary preferences!
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Value Highlights */}
            <section className="grid grid-cols-3 gap-space-xs mb-space-lg text-center">
              <div className="flex flex-col items-center justify-center p-space-xs rounded-DEFAULT bg-surface-container-low">
                <span className="material-symbols-outlined text-primary text-[22px] mb-space-2xs">lunch_dining</span>
                <span className="font-label-md text-label-md text-primary">Pre-Boxed</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Mess-free for kids</span>
              </div>
              <div className="flex flex-col items-center justify-center p-space-xs rounded-DEFAULT bg-surface-container-low">
                <span className="material-symbols-outlined text-primary text-[22px] mb-space-2xs">nest_eco_leaf</span>
                <span className="font-label-md text-label-md text-primary">100% Pure Veg</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Safe & hygienic</span>
              </div>
              <div className="flex flex-col items-center justify-center p-space-xs rounded-DEFAULT bg-surface-container-low">
                <span className="material-symbols-outlined text-primary text-[22px] mb-space-2xs">schedule</span>
                <span className="font-label-md text-label-md text-primary">On-Time Prep</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Fresh out of oven</span>
              </div>
            </section>

            {/* Featured Boxes Heading */}
            <div className="flex items-center justify-between mb-space-md">
              <div>
                <h2 className="font-headline-lg text-headline-lg text-primary">Featured Signature Boxes</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Individual carton trays with cute cartoon prints & juice packs</p>
              </div>
              <span className="px-space-xs py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">Min 5 Boxes</span>
            </div>

            {/* Preset Combos */}
            <div className="flex flex-col gap-space-lg mb-space-xl">
              {presetCombos.map(combo => (
                <article key={combo.id} className="flex flex-col bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative w-full h-48 bg-surface-container">
                    <img className="w-full h-full object-cover" src={combo.img} alt={combo.name} />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                      <span className={`px-space-xs py-0.5 rounded-full ${combo.badgeClass} font-label-sm text-label-sm shadow-sm font-bold`}>
                        {combo.badge}
                      </span>
                      <span className="px-space-xs py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-primary font-label-sm text-label-sm">
                        Individually Boxed
                      </span>
                    </div>
                  </div>
                  <div className="p-space-md flex flex-col gap-space-xs">
                    <div className="flex items-start justify-between gap-space-sm">
                      <h3 className="font-headline-md text-headline-md text-primary leading-snug">{combo.name}</h3>
                      <div className="text-right shrink-0">
                        <span className="font-headline-lg text-headline-lg text-primary">₹{combo.price}</span>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">per box</p>
                      </div>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{combo.desc}</p>
                    <div className="pt-space-xs mt-space-2xs flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-secondary">Min order: 5 boxes</span>
                      <button
                        onClick={() => handleAddPresetCombo(combo.name, combo.price, 5)}
                        type="button"
                        className="px-space-md py-space-xs rounded-full bg-primary text-on-primary font-label-md text-label-md flex items-center gap-space-2xs hover:bg-primary-container active:scale-95 transition-all shadow-xs"
                      >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                        Add to Party Order
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Custom Party Combo Builder */}
            <section className="flex flex-col bg-surface-container-low rounded-lg p-space-md shadow-sm mb-space-xl">
              <div className="flex items-center gap-space-2xs mb-space-2xs">
                <span className="material-symbols-outlined text-primary text-[22px]">tune</span>
                <h2 className="font-headline-md text-headline-md text-primary">Build Your Custom Party Combo</h2>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                Mix and match items to fit your celebration's theme, age group, and budget.
              </p>

              {/* Base */}
              <div className="flex flex-col gap-space-2xs mb-space-md">
                <span className="font-label-md text-label-md text-on-surface">1. Choose Main Snack</span>
                <div className="grid grid-cols-3 gap-space-xs">
                  {[
                    { name: 'Pizza Slice', cost: 80 },
                    { name: 'Veg Burger', cost: 85 },
                    { name: 'Club Sandwich', cost: 70 }
                  ].map(b => (
                    <button
                      key={b.name}
                      onClick={() => setSelectedBase(b)}
                      type="button"
                      className={`py-space-xs px-space-xs rounded-DEFAULT font-label-md text-label-md text-center transition-colors ${
                        selectedBase.name === b.name ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sides */}
              <div className="flex flex-col gap-space-2xs mb-space-md">
                <span className="font-label-md text-label-md text-on-surface">2. Choose Side Crunchy</span>
                <div className="grid grid-cols-2 gap-space-xs">
                  {[
                    { name: 'French Fries', cost: 60 },
                    { name: 'Garlic Bread (2 pcs)', cost: 55 }
                  ].map(s => (
                    <button
                      key={s.name}
                      onClick={() => setSelectedSide(s)}
                      type="button"
                      className={`py-space-xs px-space-xs rounded-DEFAULT font-label-md text-label-md text-center transition-colors ${
                        selectedSide.name === s.name ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Drink */}
              <div className="flex flex-col gap-space-2xs mb-space-md">
                <span className="font-label-md text-label-md text-on-surface">3. Choose Refreshment</span>
                <div className="grid grid-cols-3 gap-space-xs">
                  {[
                    { name: 'Real Fruit Juice', cost: 35 },
                    { name: 'Cold Drink', cost: 40 },
                    { name: 'Chocolate Shake', cost: 65 }
                  ].map(d => (
                    <button
                      key={d.name}
                      onClick={() => setSelectedDrink(d)}
                      type="button"
                      className={`py-space-xs px-space-xs rounded-DEFAULT font-label-md text-label-md text-center transition-colors ${
                        selectedDrink.name === d.name ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {d.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider */}
              <div className="flex flex-col gap-space-2xs mb-space-md bg-surface-container-lowest p-space-sm rounded-DEFAULT">
                <div className="flex justify-between items-center">
                  <span className="font-label-md text-label-md text-on-surface">Kids / Guests Count</span>
                  <span className="font-headline-md text-headline-md text-primary">{guestCount} Boxes</span>
                </div>
                <input
                  className="w-full accent-primary h-2 bg-surface-container rounded-lg cursor-pointer"
                  max="60"
                  min="5"
                  step="5"
                  type="range"
                  value={guestCount}
                  onChange={(e) => setGuestCount(parseInt(e.target.value, 10))}
                />
                <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant">
                  <span>Min: 5</span>
                  <span>25</span>
                  <span>50+</span>
                </div>
              </div>

              {/* Summary Box */}
              <div className="flex flex-col p-space-sm bg-surface-container rounded-DEFAULT gap-space-xs">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant block">Estimated Price per Box</span>
                    <span className="font-headline-lg text-headline-lg text-primary">₹{perBox}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-label-sm text-label-sm text-on-surface-variant block">Total for Party</span>
                    <span className="font-headline-lg text-headline-lg text-primary">₹{totalPartyCost.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <button
                  onClick={handleBookViaWhatsApp}
                  className="w-full mt-space-xs py-space-xs rounded-full bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center gap-space-2xs shadow-xs hover:bg-primary-container active:scale-95 transition-all"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">send_to_mobile</span>
                  Book Custom Box via WhatsApp
                </button>
              </div>
            </section>

            {/* Dedicated WhatsApp Consultation */}
            <section className="flex flex-col rounded-lg bg-surface-container-high p-space-md shadow-sm relative overflow-hidden">
              <div className="flex items-center gap-space-2xs mb-space-2xs">
                <span className="material-symbols-outlined text-[#25D366] text-[26px]">chat</span>
                <h2 className="font-headline-md text-headline-md text-primary">Need Custom Menu Curation?</h2>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mb-space-md leading-relaxed">
                Planning a large school gathering, society picnic, or baby shower? PriSi Bakes curates customized packaging, themes, and personalized sweet notes.
              </p>
              <div className="flex flex-col gap-space-xs">
                <a
                  className="w-full py-space-sm px-space-md rounded-full bg-[#25D366] text-white font-label-lg text-label-lg flex items-center justify-center gap-space-xs shadow-md hover:brightness-105 active:scale-95 transition-all text-center"
                  href="https://wa.me/919711636718?text=Hi%20PriSi%20Bakes!%20I%20would%20like%20to%20customise%20a%20party%20food%20combo%20menu%20for%20an%20event."
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                  Customise Party Menu on WhatsApp
                </a>
                <span className="text-center font-label-sm text-label-sm text-secondary">
                  Direct helpline: 9711636718 (Call / WhatsApp)
                </span>
              </div>
            </section>
          </div>

          {/* Toast Notification */}
          <div
            className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-primary text-on-primary px-space-md py-space-xs rounded-full shadow-lg font-label-md text-label-md flex items-center gap-space-2xs pointer-events-none transition-opacity duration-300 ${
              toastMsg ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="material-symbols-outlined text-[16px] text-tertiary-fixed">celebration</span>
            <span>{toastMsg}</span>
          </div>

          <AppFooter />
        </main>
      );
    }

    // SCREEN 4: Product Details Screen (Golden Veggie Twist)

export default CombosPage;
