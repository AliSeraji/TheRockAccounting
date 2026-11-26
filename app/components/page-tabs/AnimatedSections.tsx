import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { PageTab } from './types';

// mode="wait" plays the exit and then the enter, so a switch takes twice this.
const TRANSITION = { duration: 0.15, ease: [0.4, 0, 0.2, 1] as const };

// The active tab's section. It slides in from the side of the tab that was
// picked: forward when the new tab comes later in `tabs`, back otherwise.
export default function AnimatedSections<Id extends string>({
  tabs,
  activeId,
  sections,
}: {
  tabs: PageTab<Id>[];
  activeId: Id;
  // A tab with no entry shows nothing.
  sections: Partial<Record<Id, () => ReactNode>>;
}): ReactNode {
  const index = tabs.findIndex((tab) => tab.id === activeId);

  // The last index and the direction it was reached in. Kept in state (not a
  // ref read during render) so the React Compiler can optimise this.
  const [last, setLast] = useState({ index, direction: 1 });
  let { direction } = last;
  if (last.index !== index) {
    direction = index >= last.index ? 1 : -1;
    setLast({ index, direction });
  }

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={activeId}
        custom={direction}
        initial={{ opacity: 0, x: direction * 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: direction * -40 }}
        transition={TRANSITION}
      >
        {sections[activeId]?.() ?? null}
      </motion.div>
    </AnimatePresence>
  );
}
