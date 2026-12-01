import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppFooter from '../components/layout/AppFooter.jsx';

    function ProductDetailPage({ onAddToCart }) {
      const navigate = useNavigate();
      const [breadStyle, setBreadStyle] = useState('classic');
      const [breadAddon, setBreadAddon] = useState(0);
      const [filling, setFilling] = useState('paneer');
      const [fillingAddon, setFillingAddon] = useState(0);
      const [spiceLevel, setSpiceLevel] = useState('medium');
      const [instructions, setInstructions] = useState('');
      const [quantity, setQuantity] = useState(1);
      const [isAdded, setIsAdded] = useState(false);

      const baseUnitPrice = 179;
      const unitPrice = baseUnitPrice + breadAddon + fillingAddon;
      const totalPrice = unitPrice * quantity;

      const handleBreadChange = (style, addon) => {
        setBreadStyle(style);
        setBreadAddon(addon);
      };

      const handleFillingChange = (fill, addon) => {
        setFilling(fill);
        setFillingAddon(addon);
      };

      const handleAddCart = () => {
        onAddToCart({
          id: `product-twist-${Date.now()}`,
          title: 'Golden Veggie Twist',
          price: unitPrice,
          quantity: quantity,
          detail: `${breadStyle === 'wheat' ? 'Whole Wheat' : 'Classic Crust'} • ${filling} • Spice: ${spiceLevel}`
        });
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 1600);
      };

      return (
        <main className="flex flex-col relative w-full pt-16 pb-safe px-margin">
          <div className="flex flex-col w-full gap-space-md pb-28">
            {/* Top Navigation Row */}
            <div className="flex items-center justify-between py-space-sm mb-space-xs">
              <button
                aria-label="Back to artisan menu"
                className="w-11 h-11 flex items-center justify-center rounded-full bg-surface-container-low text-primary hover:bg-surface-container transition-all active:scale-95 shadow-sm"
                onClick={() => navigate(-1)}
              >
                <span className="material-symbols-outlined text-[22px]">arrow_back</span>
              </button>
              <div className="flex items-center gap-space-xs">
                <span className="font-label-sm text-secondary uppercase tracking-wider bg-secondary-container/60 px-space-sm py-1 rounded-full">
                  Artisan Special
                </span>
                <button
                  aria-label="Share this bake"
                  onClick={() => alert('Link copied to clipboard!')}
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all active:scale-95 shadow-sm"
                >
                  <span className="material-symbols-outlined text-[20px]">share</span>
                </button>
              </div>
            </div>

            {/* Hero Visual Card */}
            <div className="relative w-full rounded-lg overflow-hidden tile-surface">
              <div className="relative w-full h-64 overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  src="/images/asset-28.jpg"
                  alt="Golden Veggie Twist artisan bread"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent"></div>
                
                <div className="absolute top-space-md left-space-md flex items-center gap-1.5 bg-primary-container/95 text-on-primary px-space-md py-1.5 rounded-full shadow-sm backdrop-blur-sm">
                  <span className="material-symbols-outlined text-[16px] text-tertiary-fixed">skillet</span>
                  <span className="font-label-md tracking-tight">Freshly Baked to Order</span>
                </div>

                <div className="absolute top-space-md right-space-md flex items-center justify-center w-8 h-8 rounded-full bg-surface-container-lowest/90 shadow-sm backdrop-blur-sm">
                  <div className="w-4 h-4 rounded-sm border-2 border-primary flex items-center justify-center p-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                </div>

                <div className="absolute bottom-space-md left-space-md right-space-md flex items-center justify-between text-on-primary">
                  <div className="flex items-center gap-1 bg-surface-dim/80 backdrop-blur-md px-space-xs py-1 rounded-full text-on-surface">
                    <span className="material-symbols-outlined text-[16px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="font-label-md">4.9</span>
                    <span className="font-body-sm text-on-surface-variant">(42 reviews)</span>
                  </div>
                  <div className="flex items-center gap-1 bg-primary/80 backdrop-blur-md text-on-primary px-space-sm py-1 rounded-full">
                    <span className="material-symbols-outlined text-[15px] text-tertiary-fixed">schedule</span>
                    <span className="font-label-sm">Needs 4 hrs advance notice</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Info */}
            <div className="bg-surface-container-lowest p-space-md sm:p-space-lg rounded-lg tile-surface">
              <div className="flex items-start justify-between gap-space-sm">
                <div className="flex-1">
                  <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">Golden Veggie Twist</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1 leading-relaxed">
                    Hand-twisted artisan dough rolled with melted mozzarella, aromatic Italian herbs, and your choice of spiced filling. Baked fresh from scratch every single time.
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-label-sm uppercase tracking-wide text-on-surface-variant block">Price</span>
                  <span className="font-display-sm text-display-sm text-primary tracking-tight">₹{unitPrice}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-space-sm mt-space-md pt-space-md bg-surface-container-low p-space-md rounded-DEFAULT">
                <div className="flex items-center gap-space-xs text-secondary">
                  <span className="material-symbols-outlined text-[20px]">eco</span>
                  <span className="font-label-sm text-on-surface">100% Preservative Free</span>
                </div>
                <div className="flex items-center gap-space-xs text-secondary">
                  <span className="material-symbols-outlined text-[20px]">clean_hands</span>
                  <span className="font-label-sm text-on-surface">Hygienic Home Bakery</span>
                </div>
              </div>
            </div>

            {/* Customization Options */}
            <div className="flex flex-col gap-space-md">
              {/* Option 1: Bread Style */}
              <div className="bg-surface-container-lowest p-space-md sm:p-space-lg rounded-lg tile-surface">
                <div className="flex items-center justify-between mb-space-sm">
                  <div>
                    <h3 className="font-headline-md text-headline-md text-primary">Select Bread Style</h3>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">Choose 1 crust preference</span>
                  </div>
                  <span className="font-label-sm bg-secondary-container text-on-secondary-fixed-variant px-space-sm py-0.5 rounded-full">Required</span>
                </div>
                <div className="flex flex-col gap-space-xs">
                  <label
                    onClick={() => handleBreadChange('classic', 0)}
                    className={`relative flex items-center justify-between p-space-md rounded-DEFAULT cursor-pointer transition-all hover:bg-surface-container ${
                      breadStyle === 'classic' ? 'bg-secondary-container/50' : 'bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center gap-space-sm">
                      <input
                        checked={breadStyle === 'classic'}
                        onChange={() => handleBreadChange('classic', 0)}
                        className="w-5 h-5 accent-primary cursor-pointer"
                        name="bread_style"
                        type="radio"
                      />
                      <div>
                        <span className="font-label-lg text-label-lg text-on-surface block">Classic Artisan Dough</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">Fluffy, buttery crumb with herb infusion</span>
                      </div>
                    </div>
                    <span className="font-label-md text-label-md text-primary shrink-0">Included</span>
                  </label>
                  <label
                    onClick={() => handleBreadChange('wheat', 20)}
                    className={`relative flex items-center justify-between p-space-md rounded-DEFAULT cursor-pointer transition-all hover:bg-surface-container ${
                      breadStyle === 'wheat' ? 'bg-secondary-container/50' : 'bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center gap-space-sm">
                      <input
                        checked={breadStyle === 'wheat'}
                        onChange={() => handleBreadChange('wheat', 20)}
                        className="w-5 h-5 accent-primary cursor-pointer"
                        name="bread_style"
                        type="radio"
                      />
                      <div>
                        <div className="flex items-center gap-space-2xs">
                          <span className="font-label-lg text-label-lg text-on-surface">Guilt Free Whole Wheat</span>
                          <span className="material-symbols-outlined text-[16px] text-secondary">spa</span>
                        </div>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">100% stone ground, fiber rich</span>
                      </div>
                    </div>
                    <span className="font-label-md text-label-md text-primary shrink-0">+₹20</span>
                  </label>
                </div>
              </div>

              {/* Option 2: Filling */}
              <div className="bg-surface-container-lowest p-space-md sm:p-space-lg rounded-lg tile-surface">
                <div className="flex items-center justify-between mb-space-sm">
                  <div>
                    <h3 className="font-headline-md text-headline-md text-primary">Select Filling</h3>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">Choose your signature stuffing</span>
                  </div>
                  <span className="font-label-sm bg-secondary-container text-on-secondary-fixed-variant px-space-sm py-0.5 rounded-full">Required</span>
                </div>
                <div className="flex flex-col gap-space-xs">
                  <label
                    onClick={() => handleFillingChange('paneer', 0)}
                    className={`relative flex items-center justify-between p-space-md rounded-DEFAULT cursor-pointer transition-all hover:bg-surface-container ${
                      filling === 'paneer' ? 'bg-secondary-container/50' : 'bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center gap-space-sm">
                      <input
                        checked={filling === 'paneer'}
                        onChange={() => handleFillingChange('paneer', 0)}
                        className="w-5 h-5 accent-primary cursor-pointer"
                        name="filling"
                        type="radio"
                      />
                      <div>
                        <div className="flex items-center gap-space-2xs">
                          <span className="font-label-lg text-label-lg text-on-surface">Tandoori Paneer</span>
                          <span className="font-label-sm bg-tertiary-fixed text-on-tertiary-fixed px-1.5 py-0.2 rounded">Bestseller</span>
                        </div>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">House special tandoor-marinated cottage cheese</span>
                      </div>
                    </div>
                    <span className="font-label-md text-label-md text-primary shrink-0">Included</span>
                  </label>
                  <label
                    onClick={() => handleFillingChange('veggie', 0)}
                    className={`relative flex items-center justify-between p-space-md rounded-DEFAULT cursor-pointer transition-all hover:bg-surface-container ${
                      filling === 'veggie' ? 'bg-secondary-container/50' : 'bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center gap-space-sm">
                      <input
                        checked={filling === 'veggie'}
                        onChange={() => handleFillingChange('veggie', 0)}
                        className="w-5 h-5 accent-primary cursor-pointer"
                        name="filling"
                        type="radio"
                      />
                      <div>
                        <span className="font-label-lg text-label-lg text-on-surface block">Farm Fresh Veggie & Sweet Corn</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">Crisp bell peppers, sweetcorn & cracked pepper</span>
                      </div>
                    </div>
                    <span className="font-label-md text-label-md text-primary shrink-0">Included</span>
                  </label>
                  <label
                    onClick={() => handleFillingChange('cheese_burst', 30)}
                    className={`relative flex items-center justify-between p-space-md rounded-DEFAULT cursor-pointer transition-all hover:bg-surface-container ${
                      filling === 'cheese_burst' ? 'bg-secondary-container/50' : 'bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center gap-space-sm">
                      <input
                        checked={filling === 'cheese_burst'}
                        onChange={() => handleFillingChange('cheese_burst', 30)}
                        className="w-5 h-5 accent-primary cursor-pointer"
                        name="filling"
                        type="radio"
                      />
                      <div>
                        <span className="font-label-lg text-label-lg text-on-surface block">Cheesy Garlic Burst</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">Double mozzarella roll with roasted garlic cream</span>
                      </div>
                    </div>
                    <span className="font-label-md text-label-md text-primary shrink-0">+₹30</span>
                  </label>
                </div>
              </div>

              {/* Option 3: Spice Level */}
              <div className="bg-surface-container-lowest p-space-md sm:p-space-lg rounded-lg tile-surface">
                <div className="mb-space-sm">
                  <h3 className="font-headline-md text-headline-md text-primary">Spice Level</h3>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Tailored freshly for your palate</span>
                </div>
                <div className="grid grid-cols-3 gap-space-xs p-space-2xs bg-surface-container-low rounded-full">
                  {[
                    { key: 'mild', label: 'Mild', sub: 'Kid friendly' },
                    { key: 'medium', label: 'Medium', sub: 'Balanced' },
                    { key: 'spicy', label: 'Spicy', sub: 'Desi kick' }
                  ].map(lvl => (
                    <label
                      key={lvl.key}
                      onClick={() => setSpiceLevel(lvl.key)}
                      className={`flex flex-col items-center justify-center py-space-sm rounded-full cursor-pointer transition-all text-center ${
                        spiceLevel === lvl.key ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container'
                      }`}
                    >
                      <input
                        checked={spiceLevel === lvl.key}
                        onChange={() => setSpiceLevel(lvl.key)}
                        className="sr-only"
                        name="spice_level"
                        type="radio"
                      />
                      <span className="font-label-md text-label-md">{lvl.label}</span>
                      <span className="font-label-sm opacity-80">{lvl.sub}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Option 4: Special Instructions */}
              <div className="bg-surface-container-lowest p-space-md sm:p-space-lg rounded-lg tile-surface">
                <div className="flex items-center gap-space-xs mb-space-sm">
                  <span className="material-symbols-outlined text-secondary text-[20px]">edit_note</span>
                  <h3 className="font-headline-md text-headline-md text-primary">Special Instructions / Allergies</h3>
                </div>
                <div className="relative">
                  <textarea
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    className="w-full bg-surface-container-low text-on-surface placeholder:text-outline font-body-md text-body-md rounded-DEFAULT p-space-md outline-none focus:bg-surface transition-all resize-none shadow-inner"
                    placeholder="e.g., Less spicy, no onions, extra toasted, warm packaging..."
                    rows="2"
                  ></textarea>
                </div>
                <div className="mt-space-xs flex items-center justify-between text-on-surface-variant font-label-sm">
                  <span>Baked in a kitchen handling dairy and gluten.</span>
                  <span>Max 120 chars</span>
                </div>
              </div>

              {/* Reassurance Ribbon */}
              <div className="flex items-center justify-center gap-space-sm py-space-sm px-space-md bg-secondary-container/40 rounded-DEFAULT text-on-secondary-fixed-variant">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span className="font-label-md text-label-md">No Preservatives • Hygienically Hand-Baked Fresh</span>
              </div>
            </div>
          </div>

          {/* Sticky Bottom Action Drawer */}
          <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-xl px-margin py-space-md shadow-[0_-8px_24px_rgba(46,21,1,0.06)]">
            <div className="max-w-[420px] mx-auto flex items-center justify-between gap-space-md">
              <div className="flex items-center bg-surface-container-low rounded-full p-1 shadow-sm shrink-0">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-surface-container text-primary hover:bg-surface-container-high transition-transform active:scale-90"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">remove</span>
                </button>
                <span className="w-8 text-center font-headline-md text-headline-md text-primary">{quantity}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQuantity(prev => Math.min(10, prev + 1))}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-surface-container text-primary hover:bg-surface-container-high transition-transform active:scale-90"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                </button>
              </div>

              <button
                onClick={handleAddCart}
                className={`flex-1 h-12 rounded-full font-label-lg text-label-lg flex items-center justify-between px-space-lg shadow-md active:scale-[0.98] transition-all ${
                  isAdded ? 'bg-secondary text-on-secondary' : 'bg-primary text-on-primary hover:bg-primary-container'
                }`}
                type="button"
              >
                {isAdded ? (
                  <span className="flex items-center gap-2 mx-auto">
                    <span className="material-symbols-outlined text-[20px]">check_circle</span> Added to Basket!
                  </span>
                ) : (
                  <>
                    <span className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
                      <span>Add to Cart</span>
                    </span>
                    <span className="font-headline-md text-headline-md">₹{totalPrice}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </main>
      );
    }

    // SCREEN 5: Cart & Order Review Screen (WhatsApp Checkout)

export default ProductDetailPage;
