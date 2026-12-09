"use client";

import PriceTag from "./PriceTag";
import QtyCapsule from "./QtyCapsule";
import FlourScale from "./FlourScale";
import { MAX_PER_PRODUCT } from "@/lib/cartItems";

interface ProductCardProps {
  id: number;
  name: string;
  description: string;
  price: number;
  discountPrice: number | null;
  weight: string;
  ingredients: string;
  imageUrl: string;
  focalX: number;
  focalY: number;
  imageScale: number;
  flourType?: string;
  stock: number | null;
  hasStock: boolean;
  quantity: number;
  slotSelected: boolean;
  onClick: () => void;
  onQuickAdd: () => void;
  onQuickRemove: () => void;
}

export default function ProductCard({
  name,
  description,
  price,
  discountPrice,
  weight,
  imageUrl,
  focalX,
  focalY,
  imageScale,
  flourType = "",
  stock,
  hasStock,
  quantity,
  slotSelected,
  onClick,
  onQuickAdd,
  onQuickRemove,
}: ProductCardProps) {
  const remaining = stock !== null ? stock - quantity : null;
  const outOfStock = slotSelected && !hasStock && stock !== null && stock <= 0;
  const isDisabled = !slotSelected || outOfStock;
  // BRT-117: además del caso "sin stock para nadie" (outOfStock), el "+" de
  // quick-add tiene que respetar lo que ya hay en el carrito — mismo límite
  // que ya usa el "+" del modal de detalle (ver ProductModal canAdd).
  const stockReached = remaining !== null && remaining <= 0;
  const maxReached = quantity >= MAX_PER_PRODUCT;
  const limitReached = stockReached || maxReached;

  const textColor = outOfStock ? "#4A5463" : "#0E233C";
  const priceColor = outOfStock ? "#4A5463" : "#8A5A0E";

  // v73 · tarjeta (diseño "A · fiel a la referencia"): blanca, redondeada, sobre el fondo
  // gris de la pantalla. Foto 4:3 arriba; escala de harina, nombre + peso y descripción
  // (2 líneas); al pie, precio y "Agregar" o la cápsula − N +. Toda la tarjeta abre la
  // ficha; las acciones de cantidad frenan el click.
  return (
    <div
      onClick={() => { if (!isDisabled) onClick(); }}
      className="brot-card flex h-full flex-col overflow-hidden rounded-[var(--brot-r-card)] bg-white"
      style={{ cursor: isDisabled ? "default" : "pointer" }}
    >
      {/* Foto — la atenuación de "agotado" queda solo en la foto */}
      <div className="relative aspect-[4/3] overflow-hidden" style={{ background: "#ddd6c8" }}>
        {imageUrl ? (
          <div
            className="absolute inset-0 bg-cover"
            style={{
              backgroundImage: `url(${imageUrl})`,
              backgroundPosition: `${focalX}% ${focalY}%`,
              transform: `scale(${imageScale})`,
              transformOrigin: `${focalX}% ${focalY}%`,
              filter: outOfStock ? "grayscale(.9)" : "none",
              opacity: outOfStock ? 0.5 : 1,
            }}
          />
        ) : (
          <div className="absolute inset-0 bg-[#ddd6c8]" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-4 pt-4 pb-[18px]">
        <FlourScale value={flourType} />

        <div className="mt-3 text-[20px] font-medium leading-[1.2]" style={{ letterSpacing: "-.01em", color: textColor }}>
          {/* El nombre es el control accesible por teclado para abrir la ficha (sin "Ver más"
             desde v73). El click sube al div de la tarjeta, que abre la ficha. */}
          {isDisabled ? name : (
            <button
              type="button"
              aria-label={`Ver detalle de ${name}`}
              className="text-left font-[inherit] rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              {name}
            </button>
          )}
          {weight && <span className="ml-2 text-[14px] font-normal text-stone" style={{ letterSpacing: 0 }}>{weight}</span>}
        </div>

        {description && (
          <p
            className="mt-[6px] text-[15px] leading-[1.45] text-stone"
            style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const, overflow: "hidden" }}
          >
            {description}
          </p>
        )}

        {/* Pie: precio y acción. mt-auto lo pega abajo para que las tarjetas de una fila alineen. */}
        <div className="mt-auto flex min-h-[56px] items-center justify-between gap-3 pt-4">
          <PriceTag price={price} discountPrice={discountPrice} size={18} oldSize={14} color={priceColor} stacked={discountPrice != null} />

          {outOfStock && <span className="brot-kick">Sin stock esta fecha</span>}

          {/* Con 0 unidades, "Agregar +" (suma 1 sin abrir la ficha); con >= 1, la cápsula
             − N + (la misma de la ficha y de Tu pedido). Con 1 el − es un tacho. */}
          {!isDisabled && (
            quantity > 0 ? (
              <div className="inline-block flex-none" onClick={(e) => e.stopPropagation()}>
                <QtyCapsule
                  value={quantity}
                  onMinus={onQuickRemove}
                  onPlus={onQuickAdd}
                  minusIsTrash={quantity <= 1}
                  minusLabel={`Quitar uno de ${name}`}
                  plusLabel={`Sumar uno de ${name}`}
                  plusDisabled={limitReached}
                />
              </div>
            ) : (
              <button
                type="button"
                aria-label={`Agregar ${name}`}
                aria-disabled={limitReached}
                disabled={limitReached}
                onClick={(e) => { e.stopPropagation(); if (!limitReached) onQuickAdd(); }}
                className="brot-ghost brot-ghost--sm flex-none"
              >
                Agregar
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 12h14M12 5v14"/>
                </svg>
              </button>
            )
          )}
        </div>
        {!isDisabled && maxReached && !stockReached && (
          <div className="mt-1 text-[13px] text-stone">Máximo {MAX_PER_PRODUCT} por pan</div>
        )}
      </div>
    </div>
  );
}
