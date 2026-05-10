````md
# init-napi

Init project for developing nodeJS addon in C using the.

## Usage

```bash
npx init-napi yourname
````

Then:

```bash
cd yourname
npm install
npm run dev
```

## What it creates

```txt
yourname/
  binding.gyp
  index.js
  lib.c
  package.json
```

## Generated scripts

```bash
npm run build  # rebuild native addon
npm run dev    # build and run index.js
```
