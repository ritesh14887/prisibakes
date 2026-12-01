import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AppFooter from '../components/layout/AppFooter.jsx';

const CATEGORY_KEYS = new Set(['all', 'garlic', 'twists', 'pizzas', 'cookies', 'sweet', 'combos']);

    function MenuPage({ cartCount, cartTotal, onAddToCart }) {
      const navigate = useNavigate();
      const location = useLocation();
      const [currentCategory, setCurrentCategory] = useState(
        () => new URLSearchParams(location.search).get('category') || 'all'
      );
      const [activeModalItem, setActiveModalItem] = useState(null);
      const [modalCrust, setModalCrust] = useState('classic');
      const [modalSpice, setModalSpice] = useState('Medium');
      const [btnAddedMap, setBtnAddedMap] = useState({});
      const [selectedServingMap, setSelectedServingMap] = useState({});

      const categories = [
        { key: 'all', label: 'All Products' },
        { key: 'garlic', label: 'Garlic Breads' },
        { key: 'twists', label: 'Breads & Twists' },
        { key: 'pizzas', label: 'Pizzas & Toast' },
        { key: 'cookies', label: 'Homemade Cookies' },
        { key: 'sweet', label: 'Sweet Treats' },
        { key: 'combos', label: 'Party Combos' }
      ];

      useEffect(() => {
        const requestedCategory = new URLSearchParams(location.search).get('category') || 'all';
        setCurrentCategory(CATEGORY_KEYS.has(requestedCategory) ? requestedCategory : 'all');
      }, [location.search]);

      const products = [
        {
          id: 'menu-1',
          name: 'Regular Garlic Bread',
          category: 'garlic',
          desc: 'Freshly baked garlic bread with aromatic herbs & garlic butter.',
          price: 89,
          servingOptions: [
            { key: 'classic', label: 'Classic', price: 89 },
            { key: 'guiltFree', label: 'Guilt Free', price: 115 }
          ],
          img: '/images/asset-15.jpg',
          canCustomize: false
        },
        {
          id: 'menu-2',
          name: 'Stuffed Garlic Bread',
          category: 'garlic',
          bestseller: true,
          desc: 'Loaded with gooey mozzarella, sweet corn & jalapeño slices.',
          price: 159,
          servingOptions: [
            { key: 'classic', label: 'Classic', price: 159 },
            { key: 'guiltFree', label: 'Guilt Free', price: 185 }
          ],
          img: '/images/asset-16.jpg',
          canCustomize: false
        },
        {
          id: 'menu-3',
          name: 'Braided Garlic Bread',
          category: 'garlic',
          badge1: 'Classic',
          desc: 'Beautifully braided golden loaf brushed generously with herb butter.',
          price: 99,
          img: '/images/asset-17.jpg',
          canCustomize: false
        },
        {
          id: 'menu-4',
          name: 'Golden Veggie Twist',
          category: 'twists',
          badge1: 'Veggie',
          badge2: 'Tandoori Paneer',
          desc: 'Cheesy twist bread prepared with your custom choice of filling.',
          price: 125,
          img: '/images/asset-18.jpg',
          canCustomize: true,
          linkToProductDetail: true
        },
        {
          id: 'menu-5',
          name: 'Homemade Pizza',
          category: 'pizzas',
          badge1: 'Scratch Base',
          isNew: true,
          desc: 'Base made from scratch with fresh paneer, crisp bell peppers & mozzarella.',
          price: 269,
          img: '/images/asset-19.jpg',
          canCustomize: true
        },
        {
          id: 'menu-6',
          name: 'Avocado Toast',
          category: 'pizzas',
          badge1: 'Healthy Choice',
          isNew: true,
          desc: 'Smashed fresh avocado, tomato, crisp onion & coriander on artisan bread.',
          price: 289,
          img: '/images/asset-20.jpg',
          canCustomize: false
        },
        {
          id: 'menu-7',
          name: 'Twisted Choco Fill',
          category: 'sweet',
          badge1: 'Pure Indulgence',
          isNew: true,
          desc: 'Soft twisted sweet bread loaded with warm melted Belgian chocolate.',
          price: 149,
          img: '/images/asset-21.jpg',
          canCustomize: false
        },
        {
          id: 'menu-8',
          name: 'Choco Chunk Cookies',
          category: 'cookies',
          badge1: 'Fresh Batch',
          desc: 'Box of 4. Crispy edges, chewy gooey center with premium cocoa.',
          price: 159,
          img: '/images/asset-22.jpg',
          canCustomize: false
        },
        {
          id: 'menu-9',
          name: 'Artisan Butter Cookies',
          category: 'cookies',
          badge1: 'Pure Butter',
          desc: 'Melt-in-mouth classic bakery style cookies, baked with farm butter.',
          price: 139,
          img: '/images/asset-23.jpg',
          canCustomize: false
        }
      ];

      const filtered = products.filter(p => currentCategory === 'all' || p.category === currentCategory);

      const handleAddClick = (item) => {
        const selectedServing = item.servingOptions?.find(
          option => option.key === selectedServingMap[item.id]
        ) || item.servingOptions?.[0];
        const selectedPrice = selectedServing?.price || item.price;
        const selectedLabel = selectedServing?.label;

        onAddToCart({
          id: selectedServing ? `${item.id}-${selectedServing.key}` : item.id,
          title: item.name,
          price: selectedPrice,
          quantity: 1,
          detail: selectedLabel ? `${selectedLabel} • ${item.desc}` : item.desc
        });
        setBtnAddedMap(prev => ({ ...prev, [item.id]: true }));
        setTimeout(() => {
          setBtnAddedMap(prev => ({ ...prev, [item.id]: false }));
        }, 1200);
      };

      const handleModalConfirm = () => {
        if (!activeModalItem) return;
        const extra = modalCrust === 'wheat' ? 20 : 0;
        const finalPrice = activeModalItem.price + extra;
        onAddToCart({
          id: `${activeModalItem.id}-${Date.now()}`,
          title: activeModalItem.name,
          price: finalPrice,
          quantity: 1,
          detail: `${modalCrust === 'wheat' ? 'Whole Wheat Crust' : 'Classic Crust'} • Spice: ${modalSpice}`
        });
        setActiveModalItem(null);
      };

      return (
        <main className="flex flex-col relative w-full pt-28 pb-36 px-margin">
          <div className="sr-only">Our Menu</div>
          <div className="flex flex-col w-full gap-space-md pb-8">
            {/* Title Badge */}
            <div className="flex flex-col items-center justify-center text-center mb-space-sm">
              <div className="inline-flex items-center gap-space-2xs px-space-md py-space-2xs rounded-full bg-secondary-container/60 text-on-secondary-fixed text-label-sm font-label-sm mb-space-xs tracking-wider uppercase">
                <span className="material-symbols-outlined text-[13px]">outdoor_grill</span>
                Artisanal Kitchen Selection
              </div>
              <h2 className="font-display-sm text-display-sm text-primary tracking-tight">Breads, Bakes & More</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant italic mt-0.5">
                Everything baked fresh from scratch upon order
              </p>
            </div>

            {/* Vegetarian & Freshness Guarantee Banner */}
            <div className="relative overflow-hidden rounded-DEFAULT tile-soft p-space-md">
              <div className="flex items-start gap-space-sm">
                <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined text-[18px]">eco</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-space-xs">
                    <span className="w-3.5 h-3.5 rounded-sm bg-surface-container-lowest flex items-center justify-center shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-[#138808]"></span>
                    </span>
                    <span className="font-label-md text-label-md text-on-surface font-bold">100% Pure Vegetarian</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-2xs leading-snug">
                    Freshly prepared to order. Whole wheat & guilt-free options available for daily baked delights!
                  </p>
                </div>
              </div>
            </div>

            {/* Horizontal Filter Pills */}
            <div className="w-full overflow-x-auto no-scrollbar -mx-margin px-margin mb-space-md">
              <div className="flex items-center gap-space-xs min-w-max py-space-2xs">
                {categories.map(cat => {
                  const isActive = currentCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      onClick={() => setCurrentCategory(cat.key)}
                      type="button"
                      className={`px-space-md py-space-xs rounded-full font-label-md text-label-md transition-all active:scale-95 cursor-pointer flex items-center gap-space-2xs ${
                        isActive
                          ? 'bg-primary text-on-primary shadow-[0_4px_12px_-2px_rgba(0,53,30,0.25)]'
                          : 'bg-surface-container text-on-surface hover:bg-surface-variant'
                      }`}
                    >
                      <span>{cat.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed"></span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product Catalog List */}
            <div className="flex flex-col gap-space-md w-full">
              {filtered.map(item => (
                <article
                  key={item.id}
                  className="flex flex-col bg-surface-container-lowest rounded-DEFAULT overflow-hidden tile-surface"
                >
                  <div className="flex flex-row w-full p-space-sm gap-space-sm items-center">
                    <div className="relative w-28 h-28 shrink-0 rounded-DEFAULT overflow-hidden bg-surface-container">
                      <img className="w-full h-full object-cover" src={item.img} alt={item.name} />
                      <span className="absolute top-1.5 left-1.5 w-4 h-4 rounded-xs bg-surface-container-lowest flex items-center justify-center shadow-xs">
                        <span className="w-2 h-2 rounded-full bg-[#138808]"></span>
                      </span>
                      {item.bestseller && (
                        <span className="absolute bottom-1.5 left-1.5 px-space-xs py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-[9px] font-bold tracking-wide">
                          BESTSELLER
                        </span>
                      )}
                      {item.isNew && (
                        <span className="absolute top-1.5 right-1.5 px-space-xs py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm text-[9px] font-bold">
                          NEW
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col flex-1 min-w-0 justify-between h-full py-0.5">
                      <div>
                        <div className="flex items-center gap-space-xs flex-wrap mb-1">
                          {item.badge1 && (
                            <span className="px-space-xs py-0.5 rounded-full bg-surface-container-high text-tertiary font-label-sm text-label-sm">
                              {item.badge1}
                            </span>
                          )}
                          {item.badge2 && (
                            <span className="px-space-xs py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm flex items-center gap-0.5">
                              <span className="material-symbols-outlined text-[11px]">spa</span>
                              {item.badge2}
                            </span>
                          )}
                        </div>
                        <h3 className="font-headline-md text-headline-md text-on-surface leading-tight">{item.name}</h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-0.5">{item.desc}</p>
                        {item.servingOptions && (
                          <div className="flex items-center gap-1.5 mt-space-sm" role="group" aria-label={`${item.name} serving options`}>
                            {item.servingOptions.map(option => {
                              const selectedOption = selectedServingMap[item.id] || item.servingOptions[0].key;
                              const isSelected = selectedOption === option.key;
                              return (
                                <button
                                  key={option.key}
                                  type="button"
                                  aria-pressed={isSelected}
                                  onClick={() => setSelectedServingMap(prev => ({ ...prev, [item.id]: option.key }))}
                                  className={`min-h-9 px-space-sm py-1.5 rounded-full border font-label-md text-label-md font-semibold transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${
                                    isSelected
                                      ? 'bg-primary text-on-primary border-primary shadow-sm'
                                      : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:bg-surface-variant hover:border-primary'
                                  }`}
                                >
                                  <span className="inline-flex items-center gap-1">
                                    {isSelected && <span className="material-symbols-outlined text-[15px]">check</span>}
                                    <span>{option.label}</span>
                                    <span className={isSelected ? 'text-on-primary/90' : 'text-primary'}>₹{option.price}</span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between pt-space-xs mt-space-2xs">
                        <span className="font-headline-md text-headline-md text-primary font-bold">
                          ₹{item.servingOptions?.find(option => option.key === (selectedServingMap[item.id] || item.servingOptions[0].key))?.price || item.price}
                        </span>
                        {item.canCustomize ? (
                          <div className="flex gap-1.5">
                            {item.linkToProductDetail && (
                              <button
                                onClick={() => navigate('/product/golden-veggie-twist')}
                                className="px-space-xs py-space-xs rounded-full bg-surface-container text-primary font-label-sm text-label-sm hover:bg-surface-variant flex items-center gap-0.5"
                                type="button"
                              >
                                <span>Details</span>
                                <span className="material-symbols-outlined text-[14px]">visibility</span>
                              </button>
                            )}
                            <button
                              onClick={() => {
                                setActiveModalItem(item);
                                setModalCrust('classic');
                                setModalSpice('Medium');
                              }}
                              className="px-space-md py-space-xs rounded-full bg-surface-container-high text-tertiary font-label-md text-label-md hover:bg-surface-variant active:scale-95 transition-transform flex items-center gap-1 cursor-pointer"
                              type="button"
                            >
                              <span>Customise</span>
                              <span className="material-symbols-outlined text-[15px]">chevron_right</span>
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleAddClick(item)}
                            className={`px-space-md py-space-xs rounded-full ${
                              btnAddedMap[item.id] ? 'bg-secondary' : 'bg-primary'
                            } text-on-primary font-label-md text-label-md shadow-sm active:scale-95 transition-all flex items-center gap-1 cursor-pointer`}
                            type="button"
                          >
                            <span>{btnAddedMap[item.id] ? 'Added' : 'Add'}</span>
                            <span className="material-symbols-outlined text-[15px]">
                              {btnAddedMap[item.id] ? 'check' : 'add'}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Special Guilt-Free Callout Card */}
            <div className="mt-space-lg rounded-DEFAULT bg-gradient-to-br from-primary to-primary-container p-space-lg text-on-primary shadow-[0_10px_28px_-16px_rgba(0,53,30,0.7)] relative overflow-hidden">
              <div className="absolute -right-4 -bottom-6 opacity-15 pointer-events-none">
                <span className="material-symbols-outlined text-[120px] text-on-primary">local_florist</span>
              </div>
              <div className="relative z-10 flex flex-col gap-space-2xs">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary-fixed text-[22px]">eco</span>
                  <h4 className="font-headline-lg text-headline-lg text-surface-container-lowest font-bold">Guilt Free Option</h4>
                </div>
                <p className="font-body-md text-body-md text-primary-fixed mt-space-2xs">
                  Available on our Regular & Stuffed Garlic Breads! Just request 100% whole wheat crust when ordering.
                </p>
                <div className="pt-space-xs">
                  <span className="font-display-sm text-display-sm text-tertiary-fixed font-bold tracking-tight italic">Made fresh to order</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Bottom Cart Floating Bar */}
          {cartCount > 0 && (
            <div className="fixed bottom-20 left-0 right-0 z-30 px-margin flex justify-center pointer-events-none">
              <div className="w-full max-w-md pointer-events-auto bg-primary text-on-primary px-space-md py-3 rounded-full shadow-[0_12px_28px_-4px_rgba(0,53,30,0.35)] flex items-center justify-between transition-transform duration-200">
                <div className="flex items-center gap-space-sm">
                  <div className="w-8 h-8 rounded-full bg-surface-container-lowest/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[18px] text-surface-container-lowest">shopping_basket</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md leading-tight text-surface-container-lowest font-bold">
                      {cartCount} Items in Cart
                    </span>
                    <span className="font-label-sm text-label-sm text-primary-fixed leading-tight">
                      Total: ₹{cartTotal}
                    </span>
                  </div>
                </div>
                <Link
                  to="/cart"
                  className="px-space-md py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-md text-label-md font-bold flex items-center gap-1 active:scale-95 transition-transform hover:brightness-105"
                >
                  <span>View Cart</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          )}

          {/* Customization Drawer Modal */}
          {activeModalItem && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end justify-center transition-opacity">
              <div className="w-full max-w-md bg-surface-container-lowest rounded-t-lg p-space-lg shadow-[0_16px_36px_-6px_rgba(23,77,50,0.30)] flex flex-col gap-space-md animate-in slide-in-from-bottom duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">Customize Your Bake</span>
                    <h4 className="font-headline-md text-headline-md text-on-surface">{activeModalItem.name}</h4>
                  </div>
                  <button
                    onClick={() => setActiveModalItem(null)}
                    className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-surface-variant"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>
                <div className="flex flex-col gap-space-sm">
                  <label className="font-label-md text-label-md text-on-surface">Select Crust / Bread Base</label>
                  <div className="grid grid-cols-2 gap-space-xs">
                    <label
                      onClick={() => setModalCrust('classic')}
                      className={`flex items-center gap-space-xs p-space-xs rounded-DEFAULT cursor-pointer ${
                        modalCrust === 'classic' ? 'bg-secondary-container/60 border border-primary/20' : 'bg-surface-container-low'
                      }`}
                    >
                      <input
                        checked={modalCrust === 'classic'}
                        onChange={() => setModalCrust('classic')}
                        className="accent-primary"
                        name="modal-crust"
                        type="radio"
                      />
                      <span className="font-body-sm text-body-sm text-on-surface">Classic Artisanal</span>
                    </label>
                    <label
                      onClick={() => setModalCrust('wheat')}
                      className={`flex items-center gap-space-xs p-space-xs rounded-DEFAULT cursor-pointer ${
                        modalCrust === 'wheat' ? 'bg-secondary-container/60 border border-primary/20' : 'bg-surface-container-low'
                      }`}
                    >
                      <input
                        checked={modalCrust === 'wheat'}
                        onChange={() => setModalCrust('wheat')}
                        className="accent-primary"
                        name="modal-crust"
                        type="radio"
                      />
                      <span className="font-body-sm text-body-sm text-on-surface">Whole Wheat (+₹20)</span>
                    </label>
                  </div>
                </div>
                <div className="flex flex-col gap-space-sm">
                  <label className="font-label-md text-label-md text-on-surface">Spice Level</label>
                  <div className="flex gap-space-xs">
                    {['Mild', 'Medium', 'Spicy 🔥'].map(s => (
                      <button
                        key={s}
                        onClick={() => setModalSpice(s)}
                        className={`flex-1 py-1.5 rounded-full font-label-md text-label-md text-center transition-colors ${
                          modalSpice === s ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface'
                        }`}
                        type="button"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="pt-space-xs">
                  <button
                    onClick={handleModalConfirm}
                    className="w-full py-space-sm rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container active:scale-98 transition-all flex items-center justify-center gap-space-xs"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[18px]">done</span>
                    <span>Apply & Add to Cart (₹{activeModalItem.price + (modalCrust === 'wheat' ? 20 : 0)})</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          <AppFooter />
        </main>
      );
    }

    // SCREEN 3: Party Combos Screen with Interactive Builder

export default MenuPage;
