# Silicon Carbide Imperative Library

![Silicon Carbide Imperative Library](assets/library_01.jpg)

> **A browsable index of written research published by Silicon Carbide Imperative.**

[![Status: Index published](https://img.shields.io/badge/Status-Index_published-lightgrey)](https://scimperative.com/?view=library)

Part of [Silicon Carbide Imperative](https://scimperative.com), alongside the [Sandbox](https://github.com/scimperative/sandbox) and [Workshop](https://github.com/scimperative/workshop).

## Overview

The Library is an index of articles published on the [Silicon Carbide Imperative Substack](https://scimperative.substack.com). Each entry links to its original article; this repository does not republish article text.

The website imports the entry list from `src/entries.ts` and renders it using the site's shared design. Add or update an entry in that file when a post is published.

## Development

The Library is included as a submodule in the website repository. To make changes, clone the site with its submodules:

```bash
git clone --recurse-submodules https://github.com/scimperative/scimperative.com.git
cd scimperative.com
```

Commit and push Library changes from this repository, then advance the `library` submodule pin in the website repository.

## Links

- Website Library view: [scimperative.com/?view=library](https://scimperative.com/?view=library)
- Substack: [scimperative.substack.com](https://scimperative.substack.com)
- Organisation: [github.com/scimperative](https://github.com/scimperative)
