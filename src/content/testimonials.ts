/**
 * Customer reviews. Everything below is a PLACEHOLDER, not a real review.
 *
 * To add a real one: replace `quote`, `name` and `role`, set `sample: false`,
 * and optionally set `avatar` to an image in /public (for example '/avatars/sam.webp').
 * `featured: true` also shows it beside the phone in the hero (up to three).
 * `rating: 1` to `5` (half steps like 4.5 too) shows stars at the top of the card. Use the
 * rating the reviewer actually gave; leave it out and no stars show.
 * Delete every entry and the review sections disappear from the page.
 */
export type Testimonial = {
  id: string
  quote: string
  name: string
  role?: string
  avatar?: string
  featured?: boolean
  /** The reviewer's own star rating, 1 to 5 in half steps (4.5 shows a half star). */
  rating?: 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5
  /** True until this is a real customer review. Shows a "Sample" label. */
  sample: boolean
}

export const testimonials: Testimonial[] = [
  { id: 'r1', featured: true, sample: false, rating :5, name: 'Daniel M.', role: 'Software Developer',
    quote: "No unnecessary features, no complicated dashboards. Just me holding myself accountable. Exactly what I needed." },
  { id: 'r2', featured: true, sample: false, rating :4.5, name: 'Sarah Thompson', role: 'Working Professional',
    quote: 'Some days I used to go to bed feeling like I accomplished nothing. Now even on my worst days, I have something to show for them.' },
  { id: 'r3', featured: true, sample: false, rating :5, name: 'Arjun S.', role: 'University Student',
    quote: 'The streak feature is probably my favourite part. Seeing how consistent I havve been with studying and working out makes me not wanna break the streak lol.' },
  { id: 'r4', sample: false, rating :4.5, name: 'Michael Chen', role: 'Small Business Owner',
    quote: 'I have tried so many productivity apps but always stopped using them after a week. Having just 3 things to focus on every day makes everything feel so much more manageable.' },
  { id: 'r5', sample: false, rating :5, name: 'Jessica R.', role: 'Fitness Enthusiast',
    quote: 'It is such a simple concept but it genuinely makes sense. You dont need to have a perfect day every day. Just give yourself 3 reasons to be proud of it.' },
  { id: 'r6', sample: false, rating :5, name: 'Alex Morgan', role: 'Creative Freelancer',
    quote: 'I used to spend more time planning my day than actually doing anything. 3 Wins kinda changed how I approach productivity. Less planning, more doing' },
]

export const hasSampleTestimonials = testimonials.some((t) => t.sample)
