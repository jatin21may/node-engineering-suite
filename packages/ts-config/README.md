# @nes/ts-config

Shared base TypeScript config for [Node Engineering Suite](../../README.md).

## Overview

`tsconfig.base.json` is intended to be extended by apps and packages. It sets:

- **target:** ES2022  
- **module:** commonjs  
- **strict:** true  
- **declaration**, **sourceMap**, **outDir:** dist  
- **esModuleInterop**, **forceConsistentCasingInFileNames**, **skipLibCheck**  
- **exclude:** node_modules, dist  

## Usage

In an app or package `tsconfig.json`:

```json
{
  "extends": "../ts-config/tsconfig.base.json",
  "compilerOptions": {
    "outDir": "dist"
  },
  "include": ["src"]
}
```

This package has no runtime code; it only provides the shared config.
