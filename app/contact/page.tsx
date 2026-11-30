import type { Metadata } from 'next'
import { ContactView } from '@/components/contact/ContactView'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Amayu Kaba for software engineering internships, junior full-stack/mobile roles, and freelance projects.',
}

export default function ContactPage() {
  return <ContactView />
}
