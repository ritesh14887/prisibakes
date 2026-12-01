import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AppFooter from '../components/layout/AppFooter.jsx';

    function HomePage({ onAddToCart }) {
      const [buttonStatus, setButtonStatus] = useState({});

      const handleAdd = (id, name, price) => {
        onAddToCart({ id, title: name, price, quantity: 1, detail: 'Artisanal Fresh Bake' });
        setButtonStatus(prev => ({ ...prev, [id]: true }));
        setTimeout(() => {
          setButtonStatus(prev => ({ ...prev, [id]: false }));
        }, 1200);
      };

      const bestSellers = [
        {
          id: 'garlic-1',
          name: 'Regular Garlic Bread',
          desc: 'Herbed garlic butter with dip',
          price: 149,
          badge: 'Classic',
          badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
          img: '/images/asset-04.jpg'
        },
        {
          id: 'garlic-2',
          name: 'Stuffed Garlic Bread',
          desc: 'Loaded with cheese & sweet corn',
          price: 189,
          badge: 'Bestseller',
          badgeClass: 'bg-primary text-on-primary',
          img: '/images/asset-05.jpg'
        },
        {
          id: 'garlic-3',
          name: 'Braided Garlic Bread',
          desc: 'Soft plaited dough & herb butter',
          price: 199,
          badge: 'New',
          badgeClass: 'bg-secondary-container text-on-secondary-fixed',
          img: '/images/asset-06.jpg'
        },
        {
          id: 'twist-1',
          name: 'Golden Veggie Twist',
          desc: 'Tandoori paneer & secret spices',
          price: 169,
          badge: 'Paneer',
          badgeClass: 'bg-surface-variant text-on-surface-variant',
          img: '/images/asset-07.jpg'
        },
        {
          id: 'pizza-1',
          name: 'Homemade Pizza',
          desc: 'Custom toppings & homemade sauce',
          price: 249,
          badge: 'Scratch Crust',
          badgeClass: 'bg-secondary-container text-on-secondary-fixed',
          img: '/images/asset-08.jpg'
        },
        {
          id: 'sweet-1',
          name: 'Twisted Choco Fill',
          desc: 'Soft twist stuffed with rich chocolate',
          price: 179,
          badge: 'Indulgent',
          badgeClass: 'bg-tertiary-container text-on-tertiary',
          img: '/images/asset-09.jpg'
        }
      ];

      return (
        <main className="flex flex-col relative w-full pt-28 pb-36 bg-surface px-margin">
          <div className="sr-only">Home</div>
          <div className="flex flex-col w-full gap-y-space-xl">
            {/* Hero Section */}
            <section className="relative rounded-lg overflow-hidden bg-surface-container-low shadow-[0_8px_24px_-4px_rgba(121,84,56,0.12)]">
              <div className="relative w-full h-56 overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  src="/images/asset-10.jpg"
                  alt="Freshly baked artisan items"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-background/85 via-on-background/35 to-transparent"></div>
                <div className="absolute top-space-md left-space-md bg-secondary-container/90 backdrop-blur-md px-space-sm py-space-2xs rounded-full flex items-center gap-space-2xs">
                  <span className="material-symbols-outlined text-primary text-[14px]">eco</span>
                  <span className="font-label-sm text-label-sm text-on-secondary-fixed">100% Eggless & Homemade</span>
                </div>
                <div className="absolute bottom-space-md left-space-md right-space-md text-surface-bright">
                  <span className="font-label-md text-label-md text-tertiary-fixed tracking-wider uppercase">Artisanal Home Bakery</span>
                  <h1 className="font-display-sm text-display-sm text-surface-bright leading-tight mt-space-2xs">
                    Freshly Baked Happiness, <span className="italic font-normal text-secondary-fixed-dim">Made Just for You!</span>
                  </h1>
                </div>
              </div>
              <div className="p-space-md flex flex-col gap-space-md bg-surface-container-low">
                <p className="font-body-md text-body-md text-on-surface-variant">
                  From aromatic garlic breads to gooey cookies, every bite is crafted with genuine love. Everything made from scratch, every single time.
                </p>
                <div className="flex items-center gap-space-sm">
                  <Link
                    to="/menu"
                    className="flex-1 bg-primary text-on-primary py-space-sm px-space-md rounded-full font-label-lg text-label-lg flex items-center justify-center gap-space-2xs shadow-[0_4px_16px_rgba(23,77,50,0.25)] active:scale-95 transition-transform"
                  >
                    <span>Explore Menu</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </Link>
                  <a
                    className="bg-surface-container text-primary font-label-lg text-label-lg py-space-sm px-space-md rounded-full flex items-center justify-center gap-space-2xs hover:bg-surface-variant transition-colors active:scale-95"
                    href="https://wa.me/919711636718"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="material-symbols-outlined text-[#25D366] text-[20px]">chat</span>
                    <span>Order</span>
                  </a>
                </div>
              </div>
            </section>

            {/* Specialties Quick Cards */}
            <section className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-md text-headline-md text-primary">Our Specialties</h2>
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">Handcrafted</span>
              </div>
              <div className="grid grid-cols-3 gap-space-xs">
                <Link to="/menu" className="flex flex-col items-center text-center p-space-sm bg-surface-container-lowest rounded-DEFAULT shadow-[0_4px_16px_-2px_rgba(121,84,56,0.06)] hover:bg-surface-container-low transition-colors">
                  <div className="w-12 h-12 rounded-full bg-secondary-container/60 flex items-center justify-center text-primary mb-space-xs">
                    <span className="material-symbols-outlined text-[24px]">bakery_dining</span>
                  </div>
                  <p className="font-label-md text-label-md text-on-surface">Fresh Breads</p>
                  <p className="font-body-sm text-[10px] text-on-surface-variant mt-space-2xs">Braided & Stuffed</p>
                </Link>
                <Link to="/menu" className="flex flex-col items-center text-center p-space-sm bg-surface-container-lowest rounded-DEFAULT shadow-[0_4px_16px_-2px_rgba(121,84,56,0.06)] hover:bg-surface-container-low transition-colors">
                  <div className="w-12 h-12 rounded-full bg-surface-variant/80 flex items-center justify-center text-tertiary mb-space-xs">
                    <span className="material-symbols-outlined text-[24px]">cookie</span>
                  </div>
                  <p className="font-label-md text-label-md text-on-surface">Pure Cookies</p>
                  <p className="font-body-sm text-[10px] text-on-surface-variant mt-space-2xs">Gooey & Crunchy</p>
                </Link>
                <Link to="/combos" className="flex flex-col items-center text-center p-space-sm bg-surface-container-lowest rounded-DEFAULT shadow-[0_4px_16px_-2px_rgba(121,84,56,0.06)] hover:bg-surface-container-low transition-colors">
                  <div className="w-12 h-12 rounded-full bg-tertiary-fixed/60 flex items-center justify-center text-tertiary mb-space-xs">
                    <span className="material-symbols-outlined text-[24px]">celebration</span>
                  </div>
                  <p className="font-label-md text-label-md text-on-surface">Party Boxes</p>
                  <p className="font-body-sm text-[10px] text-on-surface-variant mt-space-2xs">Custom Combos</p>
                </Link>
              </div>
            </section>

            {/* Best Sellers Grid */}
            <section className="flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-headline-md text-headline-md text-primary">Warm Best Sellers</h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Made fresh upon every single order</p>
                </div>
                <Link to="/menu" className="font-label-md text-label-md text-primary flex items-center gap-space-2xs">
                  See All <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-gutter">
                {bestSellers.map((item) => (
                  <div key={item.id} className="flex flex-col bg-surface-container-lowest rounded-DEFAULT overflow-hidden shadow-[0_4px_16px_-2px_rgba(121,84,56,0.08)]">
                    <div className="relative w-full h-32">
                      <img className="w-full h-full object-cover" src={item.img} alt={item.name} />
                      <div className="absolute top-2 left-2 flex gap-1">
                        <span className={`${item.badgeClass} font-label-sm text-[9px] px-1.5 py-0.5 rounded-full`}>
                          {item.badge}
                        </span>
                      </div>
                    </div>
                    <div className="p-space-sm flex flex-col flex-1 justify-between gap-y-space-xs">
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#138808]"></span>
                          <h3 className="font-headline-md text-[14px] text-on-surface leading-tight">{item.name}</h3>
                        </div>
                        <p className="font-body-sm text-[11px] text-on-surface-variant mt-1">{item.desc}</p>
                      </div>
                      <div className="flex items-center justify-between mt-space-xs pt-space-xs">
                        <span className="font-label-lg text-label-lg text-primary">₹{item.price}</span>
                        <button
                          onClick={() => handleAdd(item.id, item.name, item.price)}
                          className={`${
                            buttonStatus[item.id] ? 'bg-primary' : 'bg-primary-container'
                          } text-surface px-space-sm py-1 rounded-full font-label-sm text-label-sm active:scale-90 transition-transform`}
                        >
                          {buttonStatus[item.id] ? 'Added ✓' : '+ Add'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Birthday & Party Specials Banner */}
            <section className="relative rounded-lg overflow-hidden bg-surface-container-high p-space-md shadow-[0_8px_24px_-4px_rgba(121,84,56,0.14)] flex flex-col gap-space-sm">
              <div className="flex items-start justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-tertiary font-bold tracking-wider flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-primary">cake</span>
                    CELEBRATION READY
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-primary mt-space-2xs leading-tight">
                    Kids Birthday & Party Combos
                  </h3>
                </div>
                <span className="bg-tertiary-fixed text-on-tertiary-fixed px-space-xs py-space-2xs rounded-full font-label-sm text-[10px]">
                  Custom Boxes
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Make little milestones memorable! Freshly prepared mini pizzas, burgers, crispy fries, garlic bread & juice cartons packed in personalized party boxes.
              </p>
              <div className="w-full h-36 rounded-DEFAULT overflow-hidden shadow-inner my-space-2xs">
                <img
                  className="w-full h-full object-cover"
                  src="/images/asset-11.jpg"
                  alt="Party combo food boxes"
                />
              </div>
              <div className="flex items-center justify-between pt-space-2xs">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-secondary">Starting at just</span>
                  <span className="font-headline-md text-headline-md text-primary">₹199 / kid</span>
                </div>
                <Link
                  to="/combos"
                  className="bg-primary text-on-primary font-label-md text-label-md py-space-sm px-space-md rounded-full shadow-[0_4px_12px_rgba(23,77,50,0.2)] active:scale-95 transition-transform flex items-center gap-space-2xs"
                >
                  <span>Explore Combos</span>
                  <span className="material-symbols-outlined text-[16px]">celebration</span>
                </Link>
              </div>
            </section>

            {/* Why Choose PriSi Bakes */}
            <section className="flex flex-col gap-space-md bg-surface-container-lowest rounded-lg p-space-md shadow-[0_4px_16px_-2px_rgba(121,84,56,0.06)]">
              <div>
                <h2 className="font-headline-md text-headline-md text-primary">Why PriSi Bakes?</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">The artisanal home kitchen difference</p>
              </div>
              <div className="grid grid-cols-1 gap-space-sm">
                <div className="flex items-center gap-space-sm p-space-sm rounded-DEFAULT bg-surface-container-low">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">oven_gen</span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-label-lg text-label-lg text-on-surface">Freshly Prepared on Order</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Never pre-stored or stale. Kneaded and baked only after you order.</p>
                  </div>
                </div>
                <div className="flex items-center gap-space-sm p-space-sm rounded-DEFAULT bg-surface-container-low">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">favorite</span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-label-lg text-label-lg text-on-surface">Homemade with Pure Love</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">100% vegetarian, eggless, zero artificial preservatives or improvers.</p>
                  </div>
                </div>
                <div className="flex items-center gap-space-sm p-space-sm rounded-DEFAULT bg-surface-container-low">
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">tune</span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-label-lg text-label-lg text-on-surface">Customizations & Guilt-Free</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Ask for whole-wheat crusts, less cheese, or specific party themes freely.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Testimonials */}
            <section className="flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-md text-headline-md text-primary">Warm Kitchen Love</h2>
                <div className="flex items-center gap-1 text-tertiary">
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="font-label-md text-label-md">4.9 / 5</span>
                </div>
              </div>
              <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-space-xs shadow-[0_4px_16px_-2px_rgba(121,84,56,0.06)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs">
                    <div className="w-8 h-8 rounded-full bg-primary-container text-surface flex items-center justify-center font-label-md text-label-md">
                      RK
                    </div>
                    <div>
                      <p className="font-label-md text-label-md text-on-surface leading-none">Ritu Kapoor</p>
                      <p className="font-body-sm text-[10px] text-secondary mt-1">Birthday Party Order (25 boxes)</p>
                    </div>
                  </div>
                  <div className="flex text-[#E9B83F]">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant italic mt-space-2xs">
                  “The combo boxes were the absolute highlight of my son's 7th birthday! Every kid finished their pizza slice and burger. Fresh, neat, and truly homemade.”
                </p>
              </div>

              <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-space-xs shadow-[0_4px_16px_-2px_rgba(121,84,56,0.06)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs">
                    <div className="w-8 h-8 rounded-full bg-secondary text-surface flex items-center justify-center font-label-md text-label-md">
                      AM
                    </div>
                    <div>
                      <p className="font-label-md text-label-md text-on-surface leading-none">Ananya Mathur</p>
                      <p className="font-body-sm text-[10px] text-secondary mt-1">Weekend Bread Lover</p>
                    </div>
                  </div>
                  <div className="flex text-[#E9B83F]">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant italic mt-space-2xs">
                  “Once you taste PriSi's Stuffed Garlic Bread, you can never go back to commercial chain bakeries. The cheese stretch and herb aroma are divine!”
                </p>
              </div>
            </section>

            {/* Instagram Feed */}
            <section className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-2xs">
                  <span className="material-symbols-outlined text-primary text-[20px]">photo_camera</span>
                  <h2 className="font-headline-md text-headline-md text-primary">From the Kitchen Feed</h2>
                </div>
                <a className="font-label-sm text-label-sm text-secondary hover:text-primary" href="https://instagram.com/PriSi.bakes" target="_blank" rel="noreferrer">
                  @PriSi.bakes
                </a>
              </div>
              <div className="grid grid-cols-3 gap-space-xs rounded-lg overflow-hidden">
                <div className="aspect-square rounded-DEFAULT overflow-hidden">
                  <img className="w-full h-full object-cover" src="/images/asset-12.jpg" alt="Avocado toast" />
                </div>
                <div className="aspect-square rounded-DEFAULT overflow-hidden">
                  <img className="w-full h-full object-cover" src="/images/asset-13.jpg" alt="Baker kneading bread" />
                </div>
                <div className="aspect-square rounded-DEFAULT overflow-hidden">
                  <img className="w-full h-full object-cover" src="/images/asset-14.jpg" alt="Cookies stack" />
                </div>
              </div>
            </section>
          </div>
          <AppFooter />
        </main>
      );
    }

    // SCREEN 2: Menu Page with Filtering and Customization Modal

export default HomePage;
