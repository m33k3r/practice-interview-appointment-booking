# Fix conflicting reservations

On May 10 Oak is booked at 10:00. The studio can reserve Oak at 10:15 but cannot reserve Ash at 10:00.

- Prevent overlapping 30-minute bookings in the same room on the same date. Check overlaps in both directions. Back-to-back appointments are valid.
- Allow identical times in different rooms or on different days. Cancellation frees a slot.
- Return 422 for conflicts and show a helpful message that identifies the room and requested time. Keep the form usable for a retry.
- Keep current opening hours. Time zones, concurrent writes and recurring bookings are out of scope.

## Timebox

Allow 60 minutes after setup. Spend about 10 minutes exploring, 35 implementing,
10 testing and 5 walking through your changes. Add focused automated coverage,
demonstrate the user flow and explain one tradeoff or remaining risk.
Keep unrelated functionality intact. No deployment or authentication work is needed.
