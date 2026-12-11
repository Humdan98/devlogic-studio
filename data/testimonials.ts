export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

// Verified Upwork reviews used on the service pages.
export const TESTIMONIALS = {
  "dylan": {
    "quote": "I have hired Hamdan for several important jobs, and he has always done a stellar job. He is truly a top-tier developer and makes my life a lot easier when building out websites for clients.",
    "name": "Dylan S.",
    "role": "CEO, Westernmerch"
  },
  "david": {
    "quote": "Well-spoken, thoughtful, and an excellent communicator. Very professional. Highly recommend!",
    "name": "David Novick",
    "role": "CEO, More Repeats"
  },
  "briers": {
    "quote": "Hamdan is definitely driven to complete the task. He provided me with exactly what I wanted. Will use him in the future again.",
    "name": "Briers M",
    "role": "COO, Khaki & Co"
  }
} satisfies Record<string, Testimonial>;

export type TestimonialKey = keyof typeof TESTIMONIALS;
