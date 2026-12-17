import type { ReactNode } from 'react';
import { WindowSheet } from '@/components/Window';

// One sheet stays mounted across windows, so going from one text to another moves nothing but
// the text.
export default function ModalLayout({ children }: { children: ReactNode }) {
    return <WindowSheet>{children}</WindowSheet>;
}
