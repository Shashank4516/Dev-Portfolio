"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef, type KeyboardEvent, type ReactNode } from "react";

gsap.registerPlugin(useGSAP);

type InfinityCardSwapProps = {
  className?: string;
  images?: readonly string[];
};

const DEFAULT_IMAGES = [
  "/Anime.jpeg",
  "/1069745717743494329.jpeg",
  "/yorrichi 🍃.jpeg",
  "/Mix Wallpaper.jpeg",
] as const;

const CARD_STATES = [
  {
    x: 0,
    y: 10,
    z: 54,
    rotate: 0,
    rotateY: 0,
    scale: 1,
    opacity: 1,
    filter: "blur(0.5px)",
    zIndex: 3,
  },
  {
    x: 22,
    y: 2,
    z: 12,
    rotate: 4,
    rotateY: -10,
    scale: 0.98,
    opacity: 0.82,
    filter: "blur(1.5px)",
    zIndex: 2,
  },
  {
    x: 42,
    y: -7,
    z: -34,
    rotate: 6,
    rotateY: -18,
    scale: 0.96,
    opacity: 0.64,
    filter: "blur(3px)",
    zIndex: 1,
  },
  {
    x: 56,
    y: -14,
    z: -58,
    rotate: 8,
    rotateY: -24,
    scale: 0.94,
    opacity: 0.42,
    filter: "blur(3px)",
    zIndex: 0,
  },
] as const;

function getCardState(index: number): (typeof CARD_STATES)[number] {
  const stateIndex = Math.min(index, CARD_STATES.length - 1);
  return CARD_STATES[stateIndex] ?? CARD_STATES[0];
}

export function InfinityCardSwap({
  className,
  images = [...DEFAULT_IMAGES],
}: InfinityCardSwapProps): ReactNode {
  const rootRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const orderRef = useRef<number[]>([]);
  const animatingRef = useRef(false);

  const { contextSafe } = useGSAP(
    () => {
      const cards = cardsRef.current.filter(
        (card): card is HTMLDivElement => Boolean(card)
      );
      if (cards.length < 2) return;

      orderRef.current = cards.map((_, index) => index);
      animatingRef.current = false;
      cards.forEach((card, index) => {
        gsap.set(card, {
          ...getCardState(index),
          transformPerspective: 800,
          transformOrigin: "50% 50%",
        });
      });
    },
    { scope: rootRef, dependencies: [images] }
  );

  const swapCards = contextSafe(() => {
    if (animatingRef.current) return;

    const cards = cardsRef.current.filter(
      (card): card is HTMLDivElement => Boolean(card)
    );
    if (cards.length < 2) return;

    const [frontIndex, ...remainingOrder] = orderRef.current;
    if (frontIndex === undefined) return;
    const front = cards[frontIndex];
    if (!front) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const nextOrder = [...remainingOrder, frontIndex];
    orderRef.current = nextOrder;

    if (reduceMotion) {
      nextOrder.forEach((cardIndex, position) => {
        const card = cards[cardIndex];
        if (!card) return;
        gsap.set(card, getCardState(position));
      });
      return;
    }

    animatingRef.current = true;

    gsap
      .timeline({
        defaults: { duration: 0.56, ease: "power3.out" },
        onComplete: () => {
          animatingRef.current = false;
        },
      })
      .set(front, { zIndex: 4 })
      .to(
        front,
        {
          opacity: 0,
          duration: 0.18,
          ease: "power2.out",
        },
        0
      )
      .add(() => {
        remainingOrder.forEach((cardIndex, position) => {
          const card = cards[cardIndex];
          if (!card) return;
          gsap.to(card, {
            ...getCardState(position),
            duration: 0.56,
            ease: "power3.out",
          });
        });
      }, 0)
      .set(
        front,
        {
          ...getCardState(nextOrder.length - 1),
          opacity: 0,
          zIndex: 0,
        },
        0.2
      )
      .to(
        front,
        {
          opacity: getCardState(nextOrder.length - 1).opacity,
          duration: 0.24,
          ease: "power2.out",
        },
        0.28
      );
  });

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      swapCards();
    }
  };

  return (
    <div
      ref={rootRef}
      className={[
        "focus-ring relative h-[220px] w-[220px] cursor-pointer perspective-[900px] sm:h-[260px] sm:w-[260px]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      role="button"
      tabIndex={0}
      aria-label="Swap card stack"
      onClick={swapCards}
      onKeyDown={handleKeyDown}
    >
      {images.slice(0, CARD_STATES.length).map((src, index) => (
        <div
          key={src}
          ref={(node) => {
            cardsRef.current[index] = node;
          }}
          className="absolute left-1/2 top-1/2 h-[178px] w-[172px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[26px] bg-[linear-gradient(180deg,#bcbcbc_0%,#424242_100%)] p-[3px] shadow-[0_16px_50px_rgba(10,10,10,0.12)] will-change-transform sm:h-[238px] sm:w-[231px] sm:rounded-[32px] sm:p-1"
        >
          <img
            src={src}
            alt=""
            className="h-full w-full rounded-[23px] object-cover sm:rounded-[28px]"
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}
