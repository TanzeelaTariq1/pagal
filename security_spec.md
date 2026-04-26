# Security Spec for Tern Technologies

## 1. Data Invariants
- A User must have a unique `uid` matching their Auth UID.
- A Product must have a positive `price` and `stock`.
- An Order must be linked to a valid `userId` and have at least one item.
- Only Admins can modify products and categories.
- Users can only view and create their own orders.
- Admins can manage all orders (update status).

## 2. The "Dirty Dozen" Payloads

1. **Identity Spoofing**: Attempt to create a user profile with a different UID.
2. **Privilege Escalation**: Attempt to set `role: "admin"` on own user profile creation.
3. **Ghost Field Injection**: Attempt to add `isVerified: true` to a product write.
4. **Invalid Price**: Attempt to set a negative price on a product.
5. **Orphaned Order**: Attempt to create an order without a `userId`.
6. **Price Tampering**: Attempt to create an order with a price lower than the product's actual price (handled by logic, but rules should check schema).
7. **Cross-User Order Access**: Attempt to read another user's order.
8. **Malicious ID**: Attempt to create a product with an extremely long ID (1.5KB).
9. **Status Shortcutting**: Attempt to update an order status from `pending` directly to `delivered` (though rules usually allow admin updates, we'll restrict user updates).
10. **Immutable Field Change**: Attempt to change `createdAt` on a product update.
11. **Massive Array**: Attempt to add 10,000 items to an order.
12. **PII Leak**: Attempt to list all users' phone numbers as a non-admin.

## 3. Test Runner (Draft)
The tests will verify that these malicious payloads are rejected by Firestore Security Rules.
