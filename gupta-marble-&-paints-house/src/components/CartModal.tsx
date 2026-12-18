import React, { useState } from 'react';
import { X, Trash2, ShoppingCart, Truck, CheckCircle, MessageSquare } from 'lucide-react';
import { CartItem } from '../types';
import { STORE_INFO } from '../data/mockData';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
  onBookSiteVisit: () => void;
}

export const CartModal: React.FC<CartModalProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBookSiteVisit,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  if (!isOpen) return null;

  const getSizeMultiplier = (size: string) => {
    if (size.includes('20')) return 19;
    if (size.includes('10')) return 9.7;
    if (size.includes('4')) return 3.9;
    if (size.includes('500')) return 0.55;
    return 1;
  };

  const calculateItemPrice = (item: CartItem) => {
    return Math.round(item.product.pricePerLiter * getSizeMultiplier(item.size) * item.quantity);
  };

  const subtotal = items.reduce((sum, item) => sum + calculateItemPrice(item), 0);

  const handleCheckoutViaWhatsApp = () => {
    if (!customerPhone.trim()) {
      alert('Please enter your mobile number for WhatsApp verification.');
      return;
    }

    const itemsSummary = items
      .map((item) => `- ${item.product.name} (${item.size}) x ${item.quantity} = ₹${calculateItemPrice(item)}`)
      .join('\n');

    const message = `Hello Gupta Marble & Paints House,\nI would like to order/request quote for:\n${itemsSummary}\n\nTotal: ₹${subtotal.toLocaleString()}\nCustomer: ${customerName || 'Customer'}\nPhone: ${customerPhone}\nDelivery Address: ${address || 'Muzaffarnagar'}`;

    window.open(`https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
    setOrderSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-xs font-nav animate-in fade-in duration-150">
      <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-200 border-l border-[#c5a059]/40">
        {/* Header in Royal Green */}
        <div className="p-5 bg-[#071e16] text-[#e5c57a] flex items-center justify-between border-b border-[#c5a059]/30">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="w-5 h-5 text-[#d4af37]" />
            <h3 className="font-bold text-lg font-luxury text-[#f3e5ab]">Your Paint Quote Cart</h3>
            <span className="text-xs bg-[#0b2e23] border border-[#c5a059]/40 px-2 py-0.5 rounded-full font-mono text-[#d4af37]">
              {items.length} items
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#f3e5ab] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {items.length === 0 ? (
            <div className="py-16 text-center text-gray-400">
              <ShoppingCart className="w-16 h-16 mx-auto mb-3 text-gray-300" />
              <div className="text-base font-bold text-[#0b2e23] font-luxury">Your cart is empty</div>
              <p className="text-xs text-gray-500 max-w-xs mx-auto mt-1 mb-6">
                Explore our catalog of Asian Paints, Berger, Jotun, and Wembley wood finishes to add items.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-[#0f382c] hover:bg-[#07261c] text-[#f3e5ab] border border-[#c5a059] font-bold text-xs rounded-full shadow-sm cursor-pointer"
              >
                Browse Products
              </button>
            </div>
          ) : orderSubmitted ? (
            <div className="py-12 text-center text-[#0f382c]">
              <div className="w-16 h-16 bg-[#0b2e23] border border-[#c5a059] rounded-full flex items-center justify-center mx-auto mb-3 text-[#d4af37]">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-[#0b2e23] font-luxury">Order Dispatched to WhatsApp!</h4>
              <p className="text-xs text-gray-600 mt-2 max-w-sm mx-auto mb-6">
                Our sales desk in Muzaffarnagar is preparing your tax invoice with maximum retail discount and verifying batch serials.
              </p>
              <button
                onClick={() => {
                  onClearCart();
                  setOrderSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 bg-[#0f382c] hover:bg-[#07261c] text-[#f3e5ab] border border-[#c5a059] font-bold text-xs rounded-full cursor-pointer"
              >
                Start New Order
              </button>
            </div>
          ) : (
            <>
              {/* Free delivery tracker */}
              <div className="bg-[#faf7f2] border border-[#c5a059]/40 rounded-xl p-3 text-xs text-[#0b2e23] flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#c5a059] flex-shrink-0" />
                <span>
                  {subtotal >= 2000
                    ? '✓ You qualify for FREE Same-Day Delivery across Muzaffarnagar!'
                    : `Add ₹${(2000 - subtotal).toLocaleString()} more for free doorstep delivery`}
                </span>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {items.map((item) => {
                  const itemPrice = calculateItemPrice(item);
                  return (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="bg-[#faf7f2] rounded-xl p-3 border border-[#ece4d6] flex items-center gap-3"
                    >
                      <div className="w-12 h-12 bg-white rounded-lg p-1 border border-[#ece4d6] flex-shrink-0 flex items-center justify-center">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = item.product.fallbackImage;
                          }}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h5 className="text-xs font-bold text-[#0b2e23] truncate font-luxury">
                          {item.product.name}
                        </h5>
                        <div className="text-[11px] text-gray-500">
                          {item.product.brand} • <span className="font-semibold text-[#14493a]">{item.size}</span>
                        </div>
                        <div className="text-xs font-mono font-bold text-[#0b2e23] mt-0.5">
                          ₹{itemPrice.toLocaleString()}
                        </div>
                      </div>

                      {/* Qty Stepper */}
                      <div className="flex items-center border border-[#ece4d6] rounded bg-white">
                        <button
                          onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                          className="px-2 py-0.5 text-xs text-gray-600 hover:bg-gray-100 font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2 py-0.5 text-xs font-mono font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                          className="px-2 py-0.5 text-xs text-gray-600 hover:bg-gray-100 font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        className="p-1.5 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Customer Details Form */}
              <div className="bg-[#faf7f2] p-4 rounded-xl border border-[#ece4d6] space-y-2.5 mt-4">
                <div className="text-xs font-bold text-[#0b2e23] uppercase tracking-wider font-luxury">
                  Delivery &amp; Contact Details:
                </div>
                <input
                  type="text"
                  placeholder="Your Name *"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#c5a059]/40 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0f382c]"
                />
                <input
                  type="tel"
                  placeholder="Mobile / WhatsApp Number *"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#c5a059]/40 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0f382c]"
                />
                <input
                  type="text"
                  placeholder="Delivery Address / Landmark in Muzaffarnagar"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#c5a059]/40 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0f382c]"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer Totals & Checkout Button */}
        {items.length > 0 && !orderSubmitted && (
          <div className="p-5 bg-[#faf7f2] border-t border-[#ece4d6] space-y-3">
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>Estimated Order Subtotal</span>
              <span className="font-mono font-bold text-[#0b2e23] text-sm">
                ₹{subtotal.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#0f382c] font-semibold">
              <span>GST &amp; Depot Invoicing</span>
              <span>Included</span>
            </div>

            <button
              onClick={handleCheckoutViaWhatsApp}
              className="w-full py-3.5 bg-[#0f382c] hover:bg-[#07261c] border border-[#c5a059] active:scale-98 text-[#f3e5ab] text-xs sm:text-sm font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer uppercase tracking-wider"
            >
              <MessageSquare className="w-4 h-4 text-[#d4af37]" />
              <span>Confirm &amp; Order on WhatsApp</span>
            </button>

            <div className="text-center">
              <button
                onClick={() => {
                  onClose();
                  onBookSiteVisit();
                }}
                className="text-[11px] text-[#0f382c] font-semibold hover:underline cursor-pointer"
              >
                Need professional painters to apply this? Book Free Site Visit &rarr;
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
