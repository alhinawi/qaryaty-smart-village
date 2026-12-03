# Real stock photos, 2026-11-06 (current)

The owner asked for real photographs instead of generated ones. Every image in `public/img/people/`
that the site uses is now a real photograph from Pexels. No AI-generated image is used for these slots.

License: Pexels License (https://www.pexels.com/license/). Free for commercial use, attribution not
required, modification allowed. Each photo page was opened on 2026-11-06 and showed "Free".

Checks: every photo was looked at by eye and with a local vision model plus a face detector at the
slot's aspect ratio: real photo (not illustration), any woman shown wears a hijab covering all her
hair, faces not cut by the crop, no logo or watermark. Where no fitting photo with a hijab-compliant
woman was found (nurse, cleaner), a hands-only real photo was used instead.

| Files | Where | Shows | Photo page | Author | License |
| --- | --- | --- | --- | --- | --- |
| delivery-480/960.webp | Home hero | Man delivering eggs on a motorcycle | https://www.pexels.com/photo/street-scene-with-egg-delivery-on-motorcycle-33429258/ | Onground | Pexels License |
| teacher-360/720.webp | Home, teachers tile | Teacher in hijab with small pupils | https://www.pexels.com/photo/teacher-in-hijab-and-pupils-14536291/ | irwan zahuri | Pexels License |
| nurse-360/720.webp | Home, doctors and nursing tile | Hands measuring blood pressure | https://www.pexels.com/photo/a-healthcare-worker-measuring-a-patient-s-blood-pressure-using-a-sphygmomanometer-7659573/ | Thirdman | Pexels License |
| babysitter-360/720.webp | Home, babysitters tile | Woman in hijab reading to a girl on a blanket | https://www.pexels.com/photo/woman-with-child-reading-book-on-blanket-20510956/ | casper somia | Pexels License |
| cleaner-360/720.webp | Home, cleaners tile | Gloved hand wiping a kitchen counter | https://www.pexels.com/photo/a-person-cleaning-a-kitchen-counter-5591908/ | RDNE Stock project | Pexels License |
| village-market-640/1200.webp | About page header | Woman in hijab choosing herbs at a market stall | https://www.pexels.com/photo/woman-is-choosing-herb-at-market-stall-20315645/ | Zeynep Sude Emek | Pexels License |
| shop-owner-480/960.webp | About page, advertise section | Shop owner behind his counter | https://www.pexels.com/photo/smiling-man-standing-behind-the-counter-in-his-shop-16647753/ | khaled damlakhi | Pexels License |
| volunteers-photo-480/960.webp | Donate page header | Volunteers (woman in hijab) preparing donation boxes | https://www.pexels.com/photo/volunteers-preparing-donations-6995212/ | Julia M Cameron | Pexels License |

Everything below is the history of earlier, now replaced versions.

# People category photo update, 2026-11-06

The teacher, nurse, babysitter and cleaner WebP images (360/720 widths) are newly generated generic photoreal scenes, approved by the owner for the people-category cards. They are not photographs of actual providers and not stock photos. No third-party asset was used or purchased. Sources: qaryati-photo-teacher.png, qaryati-photo-nurse.png, qaryati-photo-babysitter.png, qaryati-photo-cleaner.png, generated for this project. They show anonymous adult hands/work objects, no children or recognizable faces. Inspected both sources and rendered mobile cards. WebP quality78.

This release deliberately leaves the hero, services, restaurants, about and donation images unchanged.

## Historical record for original assets (category rows superseded above)

# صور الناس في قريتي

All photos in `public/img/people/` were generated for قريتي with the Sesame Image app on 2026-11-06.
They are not stock photos and do not show real people, so no third-party license or credit applies.

Rules they follow: realistic photo style, Egyptian Delta village setting, Egyptian-looking people,
modest clothes, and every woman wears a hijab that fully covers her hair.

Each image was checked with image analysis (objects, scene, text) for: hijab with hair covered,
no distorted faces or hands, no text or watermarks, fits where it is used. Rejected images were
regenerated or edited (for example, product labels removed from the volunteers photo).

Files are WebP, quality 72, in two widths each (1x and 2x), loaded with `srcset`, lazily except
the first photo on a page.

| File | Where | Shows | Source |
| --- | --- | --- | --- |
| delivery-480/960.webp | Home hero | Delivery rider on a motorbike, village road | Sesame Image, generated |
| teacher-360/720.webp | Home, المدرسين tile | Teacher in hijab with two kids | Sesame Image, generated |
| nurse-360/720.webp | Home, الدكاترة والتمريض tile | Nurse in hijab, elderly man | Sesame Image, generated |
| babysitter-360/720.webp | Home, جليسات الأطفال tile | Babysitter in hijab reading to a girl | Sesame Image, generated |
| cleaner-360/720.webp | Home, عمال وعاملات النظافة tile | Cleaner in hijab wiping a counter | Sesame Image, generated |
| village-market-640/1200.webp | About page header | Woman in hijab buying vegetables | Sesame Image, generated |
| shop-owner-480/960.webp | About page, advertise section | Grocery shop owner | Sesame Image, generated |
| volunteers-480/960.webp | Donate page header | Volunteers packing Ramadan boxes | Sesame Image, generated |

## Donation hero replacement, 2026-11-07

The volunteers hero now uses versioned `volunteers-photo-480.webp` and `volunteers-photo-960.webp`, generated for this project in a photoreal style. Four fictional Egyptian adult volunteers pack unbranded food boxes; both women wear hijabs. This is illustrative imagery, not actual charity personnel. No third-party logos or real people. Source: qaryati-charity-realistic.png. Updated metadata to the real 16:9 ratio. No donation, contact or payment details changed.
