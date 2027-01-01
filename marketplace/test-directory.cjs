// Synthetic fixtures only. Run: node marketplace/test-directory.cjs
const fs=require("node:fs");const assert=require("node:assert/strict");const path=require("node:path");
const html=fs.readFileSync(path.join(__dirname,"index.html"),"utf8");
const code=html.split("function selectPublic(")[1].split("\nconst t=document")[0];
const select=Function("return function selectPublic("+code)();
const checks=[
  [
    [],
    "",
    "",
    0
  ],
  [
    [
      {
        "publicId": "synthetic-test-only",
        "displayName": "Sample test",
        "categories": [
          "Creator"
        ],
        "description": "Ceramics",
        "links": [
          {
            "label": "Portfolio",
            "url": "https://example.org/portfolio"
          }
        ],
        "publication": "approved-public"
      }
    ],
    "",
    "",
    1
  ],
  [
    [
      {
        "publicId": "synthetic-test-only",
        "displayName": "Sample test",
        "categories": [
          "Creator"
        ],
        "description": "Ceramics",
        "links": [
          {
            "label": "Portfolio",
            "url": "https://example.org/portfolio"
          }
        ],
        "publication": "pending"
      }
    ],
    "",
    "",
    0
  ],
  [
    [
      {
        "publicId": "synthetic-test-only",
        "displayName": "Sample test",
        "categories": [
          "Creator"
        ],
        "description": "Ceramics",
        "links": [
          {
            "label": "Portfolio",
            "url": "https://example.org/portfolio"
          }
        ]
      }
    ],
    "",
    "",
    0
  ],
  [
    [
      {
        "publicId": "synthetic-test-only",
        "displayName": "Sample test",
        "categories": [
          "Creator"
        ],
        "description": "Ceramics",
        "links": [
          {
            "label": "Portfolio",
            "url": "https://example.org/portfolio"
          }
        ],
        "publication": "approved-public",
        "sessionId": "test"
      }
    ],
    "",
    "",
    0
  ],
  [
    [
      {
        "publicId": "synthetic-test-only",
        "displayName": "Sample test",
        "categories": [
          "Creator"
        ],
        "description": "Ceramics",
        "links": [
          {
            "label": "Portfolio",
            "url": "https://example.org/portfolio"
          }
        ],
        "publication": "approved-public"
      }
    ],
    "CERAMICS",
    "",
    1
  ],
  [
    [
      {
        "publicId": "synthetic-test-only",
        "displayName": "Sample test",
        "categories": [
          "Creator"
        ],
        "description": "Ceramics",
        "links": [
          {
            "label": "Portfolio",
            "url": "https://example.org/portfolio"
          }
        ],
        "publication": "approved-public"
      }
    ],
    "",
    "Collaborator",
    0
  ],
  [
    [
      {
        "publicId": "synthetic-test-only",
        "displayName": "Sample test",
        "categories": [
          "Creator"
        ],
        "description": "Ceramics",
        "links": [
          {
            "label": "test",
            "url": "javascript:alert(1)"
          }
        ],
        "publication": "approved-public"
      }
    ],
    "",
    "",
    0
  ],
  [
    [
      {
        "publicId": "synthetic-test-only",
        "displayName": "Sample test",
        "categories": [
          "Creator"
        ],
        "description": "Ceramics",
        "links": [
          {
            "label": "test",
            "url": "https://user@example.org/"
          }
        ],
        "publication": "approved-public"
      }
    ],
    "",
    "",
    0
  ],
  [
    [
      {
        "publicId": "synthetic-test-only",
        "displayName": "Sample test",
        "categories": [
          "Creator"
        ],
        "description": "Ceramics",
        "links": [
          {
            "label": "test",
            "url": "https://example.org/?token=test"
          }
        ],
        "publication": "approved-public"
      }
    ],
    "",
    "",
    0
  ],
  [
    [
      {
        "publicId": "synthetic-test-only",
        "displayName": "Sample test",
        "categories": [
          "Creator"
        ],
        "description": "Ceramics",
        "links": [
          {
            "label": "Portfolio",
            "url": "https://example.org/portfolio"
          }
        ],
        "publication": "approved-public"
      },
      {
        "publicId": "synthetic-test-only",
        "displayName": "Sample test",
        "categories": [
          "Creator"
        ],
        "description": "Ceramics",
        "links": [
          {
            "label": "Portfolio",
            "url": "https://example.org/portfolio"
          }
        ],
        "publication": "approved-public"
      }
    ],
    "",
    "",
    1
  ],
  [
    [
      {
        "publicId": "synthetic-test-only",
        "displayName": "Sample test",
        "categories": [
          "Unknown"
        ],
        "description": "Ceramics",
        "links": [
          {
            "label": "Portfolio",
            "url": "https://example.org/portfolio"
          }
        ],
        "publication": "approved-public"
      }
    ],
    "",
    "",
    0
  ]
];
for(const [entries,query,category,expected] of checks)assert.equal(select(entries,query,category).length,expected);
assert.deepEqual(JSON.parse(html.match(/id="public-directory-data">([^<]*)</)[1]),[],"prototype snapshot must remain empty until source publication gate is qualified");
assert.ok(!html.includes("synthetic-test-only"));
console.log("12 selection controls + empty snapshot + no fixture leakage passed");
