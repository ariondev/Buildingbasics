# Building Basics website

The live website for buildingbasics.co.za. It started as a copy of
`ariondev/western-cape-home-check`, which stays linked to Lovable. Lovable
changes do not reach this repository automatically.

## Export for web hosting

```sh
bun install
bun run export
```

Upload everything inside `site/` to the hosting account's web folder.

## Enquiry forms

Both forms post to `public/enquiry.php`, which emails
info@buildingbasics.co.za. The hosting must support PHP and the mailbox must exist.
