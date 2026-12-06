# Lake Pomme de Terre Eats

A guide to the places to eat around Lake Pomme de Terre in southwest
Missouri, from the lakeside towns to the marinas, live at
[pommedeterreeats.com](https://pommedeterreeats.com/).

The main site explains what the guide is and invites owners to add or update
their entry. Its listing holds every eating place, with a search, town and
kind filters, and sorting by name, town, or distance. Distance is measured by
road from any town around the lake, or in a straight line from the visitor's
own location, which the browser asks for only when it's chosen and which
never leaves the device. A Privacy page says what the guide does with that
location and anything else a visitor shares.

Each eating place also has a page of its own, styled like the business
itself, with its menu, hours, a map, and its own link preview card for when
its address is shared.

## Development

Built with React, React Router, TypeScript, and Vite.

```sh
npm install
npm run dev
```

- `npm run build` type checks and builds the site into `dist/`.
- `npm run lint` lints the whole project.
- `npm test` runs the tests a branch's changes can reach, in Chromium,
  Firefox, and WebKit, `npm run test:full` runs every suite, and `npm run
  test:<suite>` runs one (`accessibility`, `interaction`, `rendering`,
  `responsive`, `security`, or `seo`).

The site's content is built by scripts, each rerun when what it reads
changes:

- `npm run photos` renders the home page's and each place's photos from
  their originals.
- `npm run drives` works out the road distance from each town to each place.
- `npm run icons` renders the favicon and home screen icons from the mark.
- `npm run og-image` renders the guide's link preview card.
- `npm run previews` renders each place's link preview card, or only the
  places named after it.
- `npm run listing-check` writes the checklist for the monthly check of every
  listing against its sources.

## Support

If this project is useful to you, you can support its development with a tip
on Ko-fi. It's never required, and always appreciated.

[![Support me on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/techgeekdev)

## License

Source available under the [PolyForm Noncommercial License 1.0.0](LICENSE.md):
free to use, copy, and change for any noncommercial purpose. The written
content, images, and Lake Pomme de Terre Eats name and marks aren't covered,
and remain all rights reserved. All rights to the images in each place's
entry, such as its photos and logo, belong exclusively to that place.
