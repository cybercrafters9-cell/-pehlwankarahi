-- Migration 008: Ensure settings.payment_account_title uses 'Pehlwan Karahi' only
UPDATE settings
SET payment_account_title = 'Pehlwan Karahi'
WHERE id = 1 AND payment_account_title LIKE '%DeraGhar%';
