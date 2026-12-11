# Shopify notification templates

Branded versions of Shopify's customer notifications (Settings → Notifications → Customer notifications). English only for now.

| File | Admin template | Subject (suggested) |
| --- | --- | --- |
| `order-confirmation.liquid` | Order confirmation | `Order {{ order_name }} confirmed` |
| `draft-order-invoice.liquid` | Draft order invoice | `Invoice {{ name }}` |
| `shipping-confirmation.liquid` | Shipping confirmation | `Your MindBites are on the way` |
| `ready-for-pickup.liquid` | Ready for local pickup | `Order {{ order_name }} is ready for pickup` |
| `picked-up.liquid` | Picked up by customer | `Order {{ order_name }} picked up` |
| `out-for-delivery.liquid` | Order out for local delivery | `Your MindBites are out for delivery` |
| `delivered.liquid` | Order locally delivered | `Your MindBites have arrived` |
| `missed-delivery.liquid` | Order missed local delivery | `Sorry we missed you` |
| `store-credit.liquid` | Store credit issued | `You received store credit` |
| `order-invoice.liquid` | Order invoice | `Invoice {{ order_name }}` |
| `order-edited.liquid` | Order edited | `Order {{ order_name }} was updated` |
| `order-canceled.liquid` | Order canceled | `Order {{ order_name }} canceled` |
| `payment-receipt.liquid` | Order payment receipt | `Payment received for order {{ order_name }}` |
| `order-refund.liquid` | Order refund | `Refund for order {{ order_name }}` |
| `order-link.liquid` | Order link | `Your link to order {{ order_name }}` |
| `payment-error.liquid` | Payment error | `Your payment couldn't be processed` |
| `pending-payment-error.liquid` | Pending payment error | `Payment for order {{ order_name }} failed` |
| `pending-payment-success.liquid` | Pending payment success | `Payment received for order {{ order_name }}` |
| `payment-reminder.liquid` | Payment reminder | `Payment reminder for order {{ name }}` |
| `pos-abandoned-checkout.liquid` | POS abandoned checkout | `Complete your purchase` |
| `pos-email-to-customer.liquid` | POS email to customer | `Complete your purchase` |
| `pos-receipt.liquid` | POS and mobile receipt | `Receipt for order {{ order_name }}` |
| `shipping-update.liquid` | Shipping update | `Shipping update for order {{ name }}` |
| `shipment-out-for-delivery.liquid` | Out for delivery (shipping) | `Order {{ name }} is out for delivery` |
| `shipment-delivered.liquid` | Delivered (shipping) | `Order {{ name }} was delivered` |
| `return-created.liquid` | Return created | `Your return for order {{ order.name }}` |
| `return-label.liquid` | Order-level return label created | `Your return label for order {{ order.name }}` |
| `return-approved.liquid` | Return request approved | `Your return was approved` |
| `return-declined.liquid` | Return request declined | `Your return request was declined` |
| `return-requested.liquid` | Request received | `We got your request for order {{ order.name }}` |
| `cancellation-declined.liquid` | Cancellation request declined | `Your cancellation request was declined` |
| `customer-account-invite.liquid` | Customer account invite | `Activate your MindBites account` |
| `customer-account-welcome.liquid` | Customer account welcome | `Welcome to {{ shop.name }}` |
| `customer-password-reset.liquid` | Customer account password reset | `Reset your password` |
| `payment-method-add.liquid` | Customer payment method add request | `Add a payment method for {{ shop.name }}` |
| `payment-method-update.liquid` | Customer payment method update request | `Update your payment method for {{ shop.name }}` |
| `payment-method-restore.liquid` | Customer payment method restore request | `Verify your payment information for {{ shop.name }}` |
| `b2b-access.liquid` | B2B access email | `Welcome to {{ shop_name }}` |
| `b2b-location-payment.liquid` | B2B location update payment method | `Update your payment method for {{ location_name }}` |
| `contact-customer.liquid` | Contact customer | `A message from {{ shop.name }}` |
| `email-changed.liquid` | Customer email address change confirmation | `Your email address has been changed` |

## How to use

1. Open the notification in the admin and click **Edit code**.
2. Replace the whole **Email body (HTML)** with the file's contents and save.
3. Click **Preview** and **Send test email**. Check it in Gmail, Outlook and Apple Mail (phone too).

Shopify's original stays available under **Revert to default**, so there's no need to keep a copy here.

## Conventions

- Same look as the welcome email (`emails/basic_email_marketing_retargeting/welcome.mjml`): background `#050407`, cards `#0c0a12` with border `#1f1a2b`, text `#a29db0` / `#f1eff6`, accent `#a588c9`, silver pill button.
- Tables + inline styles only (Outlook, Gmail). Colours and styles are Liquid variables at the top of each file.
- Logo comes from the Shopify Files CDN (`emails/basic_email_marketing_retargeting/images/urls.json`), not `shop.email_logo_url`.
- All of Shopify's order logic is kept: pending payments, pickup/local delivery, discounts, bundles, refunds, payment terms, and the DE/DK PDF attachments.
- `emails/` is in `.shopifyignore`, so these files never sync to the theme.
