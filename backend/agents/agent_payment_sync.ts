export async function handlePaymentEvent(event: any) {
  console.log('Received Stripe event:', event.type);
  // TODO: insert into database, call n8n webhook for automation
}
