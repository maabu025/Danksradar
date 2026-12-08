import Link from 'next/link'

/** Short consent line under each form's Send button */
export function PrivacyNote() {
  return (
    <p className="text-xs text-deep/60">
      By sending this form, you agree that Danksradar may use your details to respond to your enquiry, as explained in
      our{' '}
      <Link href="/privacy-policy" className="text-purple underline">
        privacy policy
      </Link>
      .
    </p>
  )
}
