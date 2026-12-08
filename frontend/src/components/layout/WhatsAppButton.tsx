import { WhatsAppIcon } from '@/components/ui/BrandIcons'
import { getSiteSettings } from '@/lib/content'

export async function WhatsAppButton() {
  const site = await getSiteSettings()
  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-5 bottom-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-110 hover:-rotate-12"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}
