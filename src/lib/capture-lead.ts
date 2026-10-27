/**
 * Hero lead capture — disabled.
 * External CRM integrations (Pabbly / GoHighLevel) have been removed.
 * Submitting a hero form simply opens the booking modal with the email prefilled.
 */
export async function captureLead(_email: string, _source: string): Promise<void> {
  // No-op: forms kept simple and internal without external CRM webhooks.
}
