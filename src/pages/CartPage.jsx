import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AppFooter from '../components/layout/AppFooter.jsx';

    function CartPage({ cart, onUpdateQty, onRemoveItem }) {
      const [fulfillmentType, setFulfillmentType] = useState('delivery');
      const [name, setName] = useState('Pooja Sharma');
      const [phone, setPhone] = useState('9811223344');
      const [address, setAddress] = useState('Flat 402, Green Valley Apts, Sector 45');
      const [timeSlot, setTimeSlot] = useState('Today, 6:00 PM (4 hrs advance)');
      const [instructions, setInstructions] = useState('Please make garlic bread extra crispy.');
      const [coupon, setCoupon] = useState('');
      const [couponApplied, setCouponApplied] = useState(false);

      const deliveryFee = fulfillmentType === 'delivery' ? 50 : 0;
      const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
      const discount = couponApplied ? 50 : 0;
      const totalPayable = Math.max(0, subtotal + deliveryFee - discount);

      // WhatsApp message generation
      const buildWhatsAppMessage = () => {
        const msgLines = [
          'Hello PriSi Bakes! I would like to place an order:',
          `Customer: ${name} (${phone})`,
          `Type: ${fulfillmentType === 'delivery' ? 'Home Delivery' : 'Self Pickup (Free)'}`
        ];

        if (fulfillmentType === 'delivery') {
          msgLines.push(`Address: ${address}`);
        } else {
          msgLines.push('Address: Bakery Pickup (9711636718)');
        }

        msgLines.push(`Time: ${timeSlot}`);
        msgLines.push('---');
        cart.forEach(item => {
          msgLines.push(`${item.quantity}x ${item.title} - ₹${item.price * item.quantity}`);
        });
        msgLines.push('---');
        msgLines.push(`Total: ₹${totalPayable.toLocaleString('en-IN')}`);
        if (instructions.trim().length > 0) {
          msgLines.push(`Note: ${instructions}`);
        }
        msgLines.push('Please confirm availability!');

        return msgLines.join('\n');
      };

      const waText = buildWhatsAppMessage();
      const waUrl = `https://wa.me/919711636718?text=${encodeURIComponent(waText)}`;

      return (
        <main className="flex flex-col relative w-full pt-28 pb-36 bg-surface px-margin">
          <div className="sr-only">Cart & Order</div>
          <div className="flex flex-col w-full">
            {/* Header / Intro */}
            <div className="flex items-center justify-between mb-space-md">
              <div className="flex items-center gap-space-xs">
                <span className="inline-flex p-space-xs rounded-full bg-secondary-container text-primary">
                  <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                </span>
                <div>
                  <h1 className="font-headline-md text-headline-md text-primary leading-tight">Review Order & WhatsApp Checkout</h1>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {cart.reduce((a, b) => a + b.quantity, 0)} freshly curated items in your oven tray
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-space-2xs px-space-xs py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[13px]">schedule</span>
                4h Prep
              </span>
            </div>

            {/* Direct WhatsApp Fulfillment Notice */}
            <div className="bg-surface-container-low rounded-DEFAULT p-space-sm mb-space-lg flex items-start gap-space-sm shadow-[0_4px_16px_-2px_rgba(121,84,56,0.06)]">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-[18px]">volunteer_activism</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="font-label-md text-label-md text-primary">No Payment Gateway Fee Needed</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  We bake everything warm from scratch! Your order transmits directly to our kitchen chat on WhatsApp where we confirm timing & payment options (UPI/Cash).
                </p>
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex flex-col gap-space-md mb-space-lg">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-md text-headline-md text-primary">Your Fresh Bakes</h2>
                <span className="font-label-sm text-label-sm text-secondary">Step 1 of 3</span>
              </div>

              {cart.length === 0 ? (
                <div className="bg-surface-container-lowest rounded-DEFAULT p-space-lg text-center shadow-sm">
                  <span className="material-symbols-outlined text-[48px] text-outline mb-space-xs">shopping_bag</span>
                  <p className="font-headline-md text-headline-md text-primary">Your cart is empty!</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Explore our scratch bakes and add some joy.</p>
                  <Link
                    to="/menu"
                    className="inline-block mt-space-md px-space-md py-2 rounded-full bg-primary text-on-primary font-label-md text-label-md"
                  >
                    Browse Menu
                  </Link>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="bg-surface-container-lowest rounded-DEFAULT p-space-md shadow-[0_4px_16px_-2px_rgba(121,84,56,0.08)] flex flex-col gap-space-sm transition-all">
                    <div className="flex gap-space-md">
                      <div className="w-20 h-20 rounded-DEFAULT overflow-hidden shrink-0 bg-surface-container-high relative">
                        <img className="w-full h-full object-cover" src={item.image || '/images/asset-02.jpg'} alt={item.title} />
                        <span className="absolute bottom-1 left-1 bg-surface/90 backdrop-blur-sm rounded-full p-0.5 flex items-center">
                          <span className="w-2 h-2 rounded-full bg-[#138808]"></span>
                        </span>
                      </div>
                      <div className="flex flex-col flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-space-xs">
                          <h3 className="font-headline-md text-headline-md text-on-surface truncate">{item.title}</h3>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            aria-label="Remove item"
                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container text-outline hover:text-error transition-colors"
                            type="button"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </div>
                        <p className="font-body-sm text-body-sm text-secondary truncate">{item.detail}</p>
                        <div className="flex items-center gap-space-xs mt-space-2xs">
                          <span className="px-space-xs py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center gap-1">
                            <span className="material-symbols-outlined text-[11px]">eco</span>
                            Guilt Free
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-space-xs">
                      <div className="flex items-baseline gap-space-2xs">
                        <span className="font-headline-md text-headline-md text-primary">₹{item.price * item.quantity}</span>
                        <span className="font-label-sm text-label-sm text-outline">₹{item.price} ea.</span>
                      </div>
                      <div className="inline-flex items-center bg-surface-container rounded-full p-1 shadow-sm">
                        <button
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary font-bold active:scale-95 transition-transform"
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[14px]">remove</span>
                        </button>
                        <span className="w-7 text-center font-label-md text-label-md text-on-surface">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary font-bold active:scale-95 transition-transform"
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[14px]">add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Note / Coupon Field */}
            <div className="bg-surface-container-low rounded-DEFAULT p-space-md mb-space-lg shadow-[0_4px_16px_-2px_rgba(121,84,56,0.06)] flex flex-col gap-space-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-2xs text-primary font-label-md text-label-md">
                  <span className="material-symbols-outlined text-[18px]">loyalty</span>
                  Have a coupon or note?
                </div>
                <span className="font-label-sm text-label-sm text-secondary">Pre-order 4 hrs ahead</span>
              </div>
              <div className="flex items-center gap-space-xs mt-space-2xs">
                <input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="w-full bg-surface-container-lowest text-on-surface px-space-md py-2.5 rounded-full font-body-sm text-body-sm placeholder:text-outline focus:outline-none focus:ring-0 shadow-sm"
                  placeholder="Enter code (try FRESH50) or note"
                  type="text"
                />
                <button
                  onClick={() => {
                    if (coupon.trim().toUpperCase() === 'FRESH50') {
                      setCouponApplied(true);
                      alert('Coupon FRESH50 applied! ₹50 off.');
                    } else if (coupon.trim().length > 0) {
                      alert(`Note recorded: "${coupon}"`);
                    }
                  }}
                  className="shrink-0 px-space-md py-2.5 rounded-full bg-primary-container text-surface font-label-md text-label-md hover:brightness-110 active:scale-95 transition-all"
                  type="button"
                >
                  {couponApplied ? 'Applied ✓' : 'Apply'}
                </button>
              </div>
            </div>

            {/* Delivery & Customer Details */}
            <div className="flex flex-col gap-space-md mb-space-lg">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-md text-headline-md text-primary">Delivery & Contact Details</h2>
                <span className="font-label-sm text-label-sm text-secondary">Step 2 of 3</span>
              </div>
              <div className="bg-surface-container-lowest rounded-DEFAULT p-space-md shadow-[0_4px_16px_-2px_rgba(121,84,56,0.08)] flex flex-col gap-space-md">
                <div className="grid grid-cols-2 gap-space-xs p-1 bg-surface-container rounded-full">
                  <button
                    onClick={() => setFulfillmentType('delivery')}
                    className={`py-2 rounded-full font-label-md text-label-md flex items-center justify-center gap-space-2xs transition-all ${
                      fulfillmentType === 'delivery'
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">moped</span>
                    Home Delivery
                  </button>
                  <button
                    onClick={() => setFulfillmentType('pickup')}
                    className={`py-2 rounded-full font-label-md text-label-md flex items-center justify-center gap-space-2xs transition-all ${
                      fulfillmentType === 'pickup'
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">storefront</span>
                    Self Pickup (Free)
                  </button>
                </div>

                <div className="flex flex-col gap-space-sm">
                  <div>
                    <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Full Name</label>
                    <div className="flex items-center bg-surface-container-low rounded-DEFAULT px-space-md py-2.5">
                      <span className="material-symbols-outlined text-outline text-[18px] mr-space-xs">person</span>
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-transparent font-body-md text-body-md text-on-surface focus:outline-none"
                        type="text"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">WhatsApp Mobile Number</label>
                    <div className="flex items-center bg-surface-container-low rounded-DEFAULT px-space-md py-2.5">
                      <span className="material-symbols-outlined text-outline text-[18px] mr-space-xs">phone_iphone</span>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-transparent font-body-md text-body-md text-on-surface focus:outline-none"
                        type="tel"
                      />
                    </div>
                  </div>

                  {fulfillmentType === 'delivery' && (
                    <div>
                      <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Delivery Address</label>
                      <div className="flex items-start bg-surface-container-low rounded-DEFAULT px-space-md py-2.5">
                        <span className="material-symbols-outlined text-outline text-[18px] mr-space-xs mt-0.5">location_on</span>
                        <textarea
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className="w-full bg-transparent font-body-md text-body-md text-on-surface focus:outline-none resize-none"
                          rows="2"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Preferred Slot (Min 4 hrs notice)</label>
                    <div className="flex items-center bg-surface-container-low rounded-DEFAULT px-space-md py-2.5">
                      <span className="material-symbols-outlined text-outline text-[18px] mr-space-xs">schedule</span>
                      <input
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full bg-transparent font-body-md text-body-md text-on-surface focus:outline-none"
                        type="text"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">Special Kitchen Instructions</label>
                    <div className="flex items-start bg-surface-container-low rounded-DEFAULT px-space-md py-2.5">
                      <span className="material-symbols-outlined text-outline text-[18px] mr-space-xs mt-0.5">stylus_note</span>
                      <textarea
                        value={instructions}
                        onChange={(e) => setInstructions(e.target.value)}
                        className="w-full bg-transparent font-body-md text-body-md text-on-surface focus:outline-none resize-none"
                        rows="2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bill Summary */}
            <div className="bg-surface-container-lowest rounded-DEFAULT p-space-md mb-space-lg shadow-[0_4px_16px_-2px_rgba(121,84,56,0.08)] flex flex-col gap-space-sm">
              <div className="flex items-center justify-between pb-space-2xs">
                <span className="font-headline-md text-headline-md text-primary">Bill Summary</span>
                <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary bg-secondary-container px-2 py-0.5 rounded-full">
                  <span className="material-symbols-outlined text-[12px]">verified</span>
                  Artisanal Scratch Quality
                </span>
              </div>
              <div className="flex justify-between items-center text-on-surface-variant font-body-md text-body-md">
                <span>Items Subtotal</span>
                <span className="font-label-md text-label-md text-on-surface">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center text-on-surface-variant font-body-md text-body-md">
                <span className="flex items-center gap-1">
                  Estimated Delivery / Packing
                  <span className="material-symbols-outlined text-[14px] text-outline" title="Free pickup available at bakery">info</span>
                </span>
                <span className="font-label-md text-label-md text-on-surface">
                  {fulfillmentType === 'delivery' ? `₹${deliveryFee}` : 'FREE'}
                </span>
              </div>
              {couponApplied && (
                <div className="flex justify-between items-center text-secondary font-body-md text-body-md">
                  <span>Coupon Discount</span>
                  <span className="font-label-md text-label-md">-₹50</span>
                </div>
              )}
              <div className="bg-surface-container-high h-[1px] my-space-2xs w-full"></div>
              <div className="flex justify-between items-baseline pt-space-2xs">
                <div>
                  <p className="font-headline-md text-headline-md text-primary">Total Payable</p>
                  <p className="font-label-sm text-label-sm text-secondary">Pay on WhatsApp via UPI or COD</p>
                </div>
                <div className="text-right">
                  <p className="font-display-sm text-display-sm text-primary">₹{totalPayable.toLocaleString('en-IN')}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Preview Card */}
            <div className="bg-surface-container-high rounded-DEFAULT p-space-md mb-space-lg shadow-[0_4px_16px_-2px_rgba(121,84,56,0.06)] flex flex-col gap-space-xs">
              <div className="flex items-center justify-between mb-space-2xs">
                <span className="flex items-center gap-space-2xs font-label-md text-label-md text-primary">
                  <span className="material-symbols-outlined text-[18px] text-[#25D366]">chat</span>
                  Pre-formatted WhatsApp Preview
                </span>
                <span className="font-label-sm text-label-sm text-outline">Sends to 9711636718</span>
              </div>
              <div className="bg-surface-container-lowest rounded-DEFAULT p-space-md shadow-sm">
                <pre className="font-body-sm text-body-sm text-on-surface whitespace-pre-wrap font-sans leading-relaxed select-none">
                  {waText}
                </pre>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant italic mt-space-2xs">
                Instant WhatsApp Order: Clicking below will format your order and open WhatsApp to message PriSi Bakes (9711636718). We will confirm your order and delivery slot directly!
              </p>
            </div>

            {/* Primary Action Button */}
            <div className="flex flex-col gap-space-sm mb-space-xl">
              <a
                className="w-full bg-[#25D366] text-white py-4 px-space-lg rounded-full flex items-center justify-center gap-space-sm shadow-[0_8px_24px_-4px_rgba(23,77,50,0.28)] hover:brightness-105 active:scale-[0.98] transition-all"
                href={waUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="material-symbols-outlined text-[24px]">chat</span>
                <span className="font-label-lg text-label-lg tracking-wide text-white">
                  Place Order on WhatsApp (₹{totalPayable.toLocaleString('en-IN')})
                </span>
              </a>

              <Link
                to="/menu"
                className="w-full py-3 px-space-md rounded-full bg-surface-container-low text-primary font-label-md text-label-md flex items-center justify-center gap-space-2xs hover:bg-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">add_circle</span>
                Add More Bakes to Tray
              </Link>
            </div>

            <div className="flex items-center justify-center gap-space-xs text-center py-space-xs text-secondary mb-space-md">
              <span className="material-symbols-outlined text-[16px] text-primary">favorite</span>
              <span className="font-label-sm text-label-sm">Baked with Love, Shared with Joy • Phone: 9711636718</span>
            </div>
          </div>
          <AppFooter />
        </main>
      );
    }

    // MAIN APP COMPONENT

export default CartPage;
