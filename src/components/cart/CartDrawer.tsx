'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal } = useCart();
  const WHATSAPP_NUMBER = "+34636363611";

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    if (cart.length === 0) return;

    let message = "👋 ¡Hola! Me gustaría hacer el siguiente pedido para Click & Collect:\n\n";
    cart.forEach(item => {
      message += `- ${item.quantity}x ${item.nombre} (€${item.precio.toFixed(2)})\n`;
    });
    message += `\n*Total: €${cartTotal.toFixed(2)}*\n\n`;
    message += "¿Me confirmáis cuándo puedo pasar a recogerlo? ¡Gracias!";

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g,'')}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />
      
      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[100] shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-brand-navy">Mi Cesta</h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center text-gray-500 mt-20">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-xl font-medium">Tu cesta está vacía</p>
              <p className="mt-2">Añade productos del catálogo para hacer tu pedido.</p>
            </div>
          ) : (
            cart.map((item, index) => {
              const imageSrc = item.imagen.startsWith('http') || item.imagen.startsWith('/') 
                ? item.imagen 
                : `/${item.imagen}`;

              return (
                <div key={`${item.nombre}-${index}`} className="flex gap-4 bg-gray-50 p-3 rounded-2xl">
                  <div className="w-20 h-20 relative bg-white rounded-xl overflow-hidden shrink-0 border border-gray-100">
                    {item.imagen ? (
                      <Image src={imageSrc} alt={item.nombre} fill className="object-contain p-1" unoptimized />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">💊</div>
                    )}
                  </div>
                  
                  <div className="flex flex-col justify-between flex-grow">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-bold text-brand-navy text-sm leading-tight">{item.nombre}</h3>
                      <button 
                        onClick={() => removeFromCart(item.nombre)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                    
                    <div className="flex justify-between items-center mt-2">
                      <span className="font-bold text-brand-primary">€{item.precio.toFixed(2)}</span>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-full px-3 py-1">
                        <button 
                          onClick={() => updateQuantity(item.nombre, item.quantity - 1)}
                          className="text-gray-500 hover:text-brand-primary font-medium"
                        >-</button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.nombre, item.quantity + 1)}
                          className="text-gray-500 hover:text-brand-primary font-medium"
                        >+</button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-gray-100 p-6 bg-gray-50/50">
            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-medium text-gray-600">Total a pagar:</span>
              <span className="text-2xl font-black text-brand-navy">€{cartTotal.toFixed(2)}</span>
            </div>
            
            <button 
              onClick={handleCheckout}
              className="w-full bg-[#25D366] text-white py-4 rounded-full font-bold text-lg hover:bg-[#128C7E] transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="w-6 h-6">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
              </svg>
              Pedir por WhatsApp
            </button>
            <p className="text-center text-sm text-gray-500 mt-4">
              Prepararemos tu pedido para que pases a recogerlo.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
