import type { Metadata } from 'next'
import { PlaygroundView } from '@/components/playground/PlaygroundView'

export const metadata: Metadata = {
  title: 'Playground',
  description:
    'Experiments, prototypes, hardware sketches, and code snippets by Amayu Kaba.',
}

export default function PlaygroundPage() {
  return <PlaygroundView />
}
