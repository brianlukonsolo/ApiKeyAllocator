window.PROJECT = {
  "repo": "ApiKeyAllocator",
  "name": "API Key Allocator",
  "mark": "key",
  "accent": "#3c5c77",
  "soft": "#e9f0f5",
  "eyebrow": "JAVA / JSON / SHA-256",
  "title": "A name. A digest.",
  "italic": "A mapping.",
  "intro": "An early Java experiment in allocating generated values to named placeholders. Read the small pieces: placeholder generation, digest encoding, and a JSON result.",
  "tags": [
    "Java 8 source",
    "Maven project",
    "Three utility classes"
  ],
  "figure": [
    "PLACEHOLDER",
    "SHA-256 + BASE64",
    "JSON MAPPING"
  ],
  "heroCode": "{\n  \"demo-service\": \"<base64 digest>\"\n}",
  "facts": [
    [
      "3",
      "UTILITY CLASSES"
    ],
    [
      "SHA-256",
      "DIGEST ALGORITHM"
    ],
    [
      "Base64",
      "OUTPUT ENCODING"
    ],
    [
      "JSON",
      "ALLOCATION RESULT"
    ]
  ],
  "features": [
    [
      "Name the slot.",
      "ApiKeyPlaceHolderGenerator builds timestamp-prefixed names with an alphanumeric suffix."
    ],
    [
      "Encode the digest.",
      "ApiKeyGenerator hashes input through Java MessageDigest, then encodes the digest bytes with Base64."
    ],
    [
      "Collect the result.",
      "ApiKeyAllocator assigns values to one placeholder or to names loaded from a text file."
    ]
  ],
  "flow": [
    "Placeholder name or text file",
    "Generated string → SHA-256",
    "Base64 value → JSON object"
  ],
  "code": "MessageDigest digest = MessageDigest.getInstance(\"SHA-256\");\ndigest.update(inputString.getBytes());\nreturn Base64.getEncoder().encodeToString(digest.digest());",
  "codeFile": "src/main/java/ApiKeyGenerator.java",
  "start": "mvn test",
  "startNote": "This is a utility project, not a running key service. Maven tests are the entry point; the historical file-path test uses Windows separators.",
  "scope": "An educational allocation experiment, not a production credential issuer. The allocator uses Random and Math.random for input generation; hashing that input does not make its entropy cryptographically secure. The browser below hashes an explicit demo seed instead of generating credentials.",
  "sources": [
    "src/main/java/ApiKeyAllocator.java",
    "src/main/java/ApiKeyGenerator.java",
    "src/main/java/ApiKeyPlaceHolderGenerator.java",
    "src/test/java/ApiKeyAllocatorTest.java"
  ],
  "demo": "allocate",
  "demoTitle": "Follow the allocation.",
  "demoDescription": "A local SHA-256/Base64 calculation illustrates the generator with an explicit ASCII demo seed. Nothing is sent to a server, and the result is not an issued API credential.",
  "fields": [
    [
      "placeholder",
      "Placeholder name",
      "demo-service"
    ],
    [
      "seed",
      "Demo seed (not a secret)",
      "learning-by-building"
    ]
  ],
  "action": "Calculate demo mapping",
  "test": "\"demo-service\""
};
