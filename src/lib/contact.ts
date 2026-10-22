// Shared by the contact form and /api/contact, so the server only accepts subjects the form offers.
export const subjects = [
  "Silent Vipassana Retreat",
  "3-K Kundalini Workshop",
  "Kundalini Teacher Training",
  "Yoga Teacher Training",
  "Kriya Yoga Initiation",
  "Online classes",
  "Spiritual counselling",
  "Something else",
] as const;

/** A person needs at least this long to fill the form; faster submissions are bots. */
export const MIN_FILL_MS = 3000;
