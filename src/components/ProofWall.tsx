import * as Dialog from "@radix-ui/react-dialog";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

const screenshots = [
  {
    name: "ads-1", height: 255,
    alt: "Google Ads account overview showing 1.12K conversions, 3.66K clicks and Rs 67.5K spent",
    caption: "Google Ads: 1.12K conversions from 3.66K clicks, Rs 67.5K spent",
  },
  {
    name: "ads-2", height: 261,
    alt: "Google Ads account overview showing 9.14K conversions and 62.4K clicks, with currency displayed as pounds",
    caption: "Google Ads: 9.14K conversions from 62.4K clicks (the account shows its currency as £)",
  },
  {
    name: "ads-3", height: 170,
    alt: "Google Ads account overview showing 298 conversions, 638 clicks and Rs 17.6K spent",
    caption: "Google Ads: 298 conversions from 638 clicks, Rs 17.6K spent",
  },
  {
    name: "wa-1", height: 335,
    alt: "WhatsApp community screenshot showing 1,410 members",
    caption: "A WhatsApp community built from Meta ads: 1,410 members",
  },
  {
    name: "chat-2", height: 266,
    alt: "Client's message sharing rough results about a month into monthly service",
    caption: "A monthly client's own message about a month in. His figures are rough estimates; he does not track every call.",
  },
];

export function ProofWall() {
  const motionPreference = useReducedMotion();
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => { setReducedMotion(!!motionPreference); }, [motionPreference]);
  return (
    <section className="wall-section proof-wall" aria-labelledby="proof-wall-title">
      <div className="wrap">
        <h2 id="proof-wall-title" className="proof-wall-title">REAL SCREENSHOTS, REAL NUMBERS</h2>
        <div className="proof-gallery">
          {screenshots.map((screenshot) => (
            <motion.figure
              className="proof-screenshot-card"
              key={screenshot.name}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Dialog.Root>
                <Dialog.Trigger asChild>
                  <Button variant="ghost" className="proof-image-trigger" aria-label={`Enlarge ${screenshot.alt}`}>
                    <img src={`/proof/${screenshot.name}.webp`} alt={screenshot.alt} loading="lazy" decoding="async" width={620} height={screenshot.height} />
                  </Button>
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Overlay className="proof-lightbox-overlay" data-lenis-prevent />
                  <Dialog.Content className="proof-lightbox-content" data-lenis-prevent>
                    <Dialog.Title className="sr-only">{screenshot.alt}</Dialog.Title>
                    <Dialog.Description className="sr-only">{screenshot.caption}</Dialog.Description>
                    <Dialog.Close asChild>
                      <Button variant="ghost" size="icon" className="proof-lightbox-close" aria-label="Close screenshot"><X /></Button>
                    </Dialog.Close>
                    <img src={`/proof/${screenshot.name}.webp`} alt={screenshot.alt} loading="lazy" decoding="async" width={620} height={screenshot.height} />
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
              <figcaption>{screenshot.caption}</figcaption>
            </motion.figure>
          ))}
        </div>
        <p className="proof-honest-line">These are real screenshots. Results differ for every business and are not guaranteed.</p>
      </div>
    </section>
  );
}