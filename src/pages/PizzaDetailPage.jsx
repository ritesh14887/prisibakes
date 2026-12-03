import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppFooter from '../components/layout/AppFooter.jsx';
import menuPageData from '../data/menuPage.json';

const pizza = menuPageData.products.find(product => product.id === 'menu-5');

function PizzaDetailPage({ onAddToCart }) {
  const navigate = useNavigate();
  const { baseOptions, fixedToppings, extraToppings } = pizza.customization;
  const [baseKey, setBaseKey] = useState(baseOptions[0].key);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const selectedBase = baseOptions.find(base => base.key === baseKey) || baseOptions[0];
  const selectedExtras = extraToppings.filter(topping => selectedToppings.includes(topping.key));
  const unitPrice = selectedBase.price + selectedExtras.reduce((sum, topping) => sum + topping.price, 0);
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    onAddToCart({
      id: `product-${pizza.id}-${baseKey}-${[...selectedToppings].sort().join('-') || 'no-extras'}`,
      title: pizza.name,
      price: unitPrice,
      quantity,
      detail: [
        selectedBase.label,
        `Fixed toppings: ${fixedToppings.join(', ')}`,
        selectedExtras.length > 0
          ? `Extra toppings: ${selectedExtras.map(topping => topping.label).join(', ')}`
          : null
      ].filter(Boolean).join(' • ')
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1600);
  };

  return (
    <main className="flex flex-col relative w-full pt-16 pb-36 px-margin">
      <div className="flex flex-col w-full gap-space-md">
        <button
          aria-label="Back to menu"
          className="w-11 h-11 flex items-center justify-center rounded-full bg-surface-container-low text-primary hover:bg-surface-container transition-all active:scale-95 shadow-sm"
          onClick={() => navigate(-1)}
          type="button"
        >
          <span className="material-symbols-outlined text-[22px]">arrow_back</span>
        </button>

        <section className="relative w-full h-56 rounded-lg overflow-hidden tile-surface">
          <img className="w-full h-full object-cover" src={pizza.img} alt={pizza.name} />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent"></div>
          <span className="absolute bottom-space-md left-space-md font-display-sm text-display-sm text-surface-bright">
            Freshly baked to order
          </span>
        </section>

        <section className="bg-surface-container-lowest p-space-md sm:p-space-lg rounded-lg tile-surface">
          <div className="flex items-start justify-between gap-space-sm">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">{pizza.name}</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                {pizza.desc}
              </p>
            </div>
            <span className="font-display-sm text-display-sm text-primary shrink-0">₹{unitPrice}</span>
          </div>
        </section>

        <section className="bg-surface-container-lowest p-space-md sm:p-space-lg rounded-lg tile-surface flex flex-col gap-space-sm">
          <div>
            <h3 className="font-headline-md text-headline-md text-primary">Choose your base</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Select one pizza base.</p>
          </div>
          <div className="flex flex-col gap-space-xs">
            {baseOptions.map(base => (
              <label
                key={base.key}
                className={`flex items-center justify-between gap-space-sm p-space-md rounded-DEFAULT cursor-pointer ${
                  baseKey === base.key ? 'bg-secondary-container/50' : 'bg-surface-container-low'
                }`}
              >
                <span className="flex items-center gap-space-sm">
                  <input
                    checked={baseKey === base.key}
                    onChange={() => setBaseKey(base.key)}
                    className="w-5 h-5 accent-primary"
                    name="pizza-base"
                    type="radio"
                  />
                  <span className="font-label-lg text-label-lg text-on-surface">{base.label}</span>
                </span>
                <span className="font-label-md text-label-md text-primary">₹{base.price}</span>
              </label>
            ))}
          </div>
        </section>

        <section className="bg-surface-container-lowest p-space-md sm:p-space-lg rounded-lg tile-surface flex flex-col gap-space-sm">
          <div>
            <h3 className="font-headline-md text-headline-md text-primary">Fixed toppings</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Included with your pizza.</p>
          </div>
          <p className="font-body-md text-body-md text-on-surface">{fixedToppings.join(', ')}</p>
        </section>

        <fieldset className="bg-surface-container-lowest p-space-md sm:p-space-lg rounded-lg tile-surface flex flex-col gap-space-sm">
          <legend className="font-headline-md text-headline-md text-primary">Add extra toppings</legend>
          <p className="font-body-sm text-body-sm text-on-surface-variant">Select any extras you would like (+₹20 each).</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-xs">
            {extraToppings.map(topping => (
              <label
                key={topping.key}
                className="flex items-center justify-between gap-space-sm p-space-md rounded-DEFAULT bg-surface-container-low cursor-pointer"
              >
                <span className="flex items-center gap-space-sm">
                  <input
                    checked={selectedToppings.includes(topping.key)}
                    onChange={() => setSelectedToppings(current =>
                      current.includes(topping.key)
                        ? current.filter(key => key !== topping.key)
                        : [...current, topping.key]
                    )}
                    className="w-5 h-5 accent-primary"
                    type="checkbox"
                  />
                  <span className="font-label-md text-label-md text-on-surface">{topping.label}</span>
                </span>
                <span className="font-label-md text-label-md text-primary">+₹{topping.price}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <AppFooter />
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-xl px-margin py-space-md shadow-[0_-8px_24px_rgba(46,21,1,0.06)]">
        <div className="max-w-[420px] mx-auto flex items-center justify-between gap-space-md">
          <div className="flex items-center bg-surface-container-low rounded-full p-1 shadow-sm shrink-0">
            <button
              aria-label="Decrease quantity"
              onClick={() => setQuantity(current => Math.max(1, current - 1))}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-surface-container text-primary"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">remove</span>
            </button>
            <span className="w-8 text-center font-headline-md text-headline-md text-primary">{quantity}</span>
            <button
              aria-label="Increase quantity"
              onClick={() => setQuantity(current => Math.min(10, current + 1))}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-surface-container text-primary"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            className={`flex-1 h-12 rounded-full font-label-lg text-label-lg flex items-center justify-between px-space-lg shadow-md ${
              isAdded ? 'bg-secondary text-on-secondary' : 'bg-primary text-on-primary'
            }`}
            type="button"
          >
            {isAdded ? (
              <span className="mx-auto">Added to Basket!</span>
            ) : (
              <>
                <span>Add to Cart</span>
                <span className="font-headline-md text-headline-md">₹{totalPrice}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </main>
  );
}

export default PizzaDetailPage;
