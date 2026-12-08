import { permanentRedirect } from 'next/navigation'

// Radar 360 now lives on the Solutions page (its full details are at /management-platforms/radar-360)
export default function ManagementPlatformsPage() {
  permanentRedirect('/solutions#radar-360')
}
