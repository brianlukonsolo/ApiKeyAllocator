<p align="center"><img src="docs/site/logo.svg" alt="API Key Allocator logo" width="88"></p>

<p align="center">🌐 <strong><a href="https://brianlukonsolo.github.io/ApiKeyAllocator/">Open the project page →</a></strong></p>

<p align="center">🎬 <img src="docs/site/preview.gif" alt="API Key Allocator: browser explorer preview, not a running backend" width="760"></p>

## 🌐 Project page

The [project page](https://brianlukonsolo.github.io/ApiKeyAllocator/) explains the implementation and includes a browser-only explorer. It does not connect to a running backend. GitHub Pages publishes the `docs/` folder from `main`, without a build step.

---

# API Key Allocator

An early Java experiment in allocating generated values to named placeholders. Read the small pieces: placeholder generation, digest encoding, and a JSON result.

## 🧩 In the source

- **Name the slot.** ApiKeyPlaceHolderGenerator builds timestamp-prefixed names with an alphanumeric suffix.
- **Encode the digest.** ApiKeyGenerator hashes input through Java MessageDigest, then encodes the digest bytes with Base64.
- **Collect the result.** ApiKeyAllocator assigns values to one placeholder or to names loaded from a text file.

## 🛠️ Local starting point

```sh
mvn test
```

This is a utility project, not a running key service. Maven tests are the entry point; the historical file-path test uses Windows separators.

## 🔎 Scope

An educational allocation experiment, not a production credential issuer. The allocator uses Random and Math.random for input generation; hashing that input does not make its entropy cryptographically secure. The browser below hashes an explicit demo seed instead of generating credentials.
