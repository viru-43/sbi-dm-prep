/**
 * Reviewed copy of academic/source/mock_blueprints.json `item_schema`, flattened by
 * describeJsonSchema (descriptions dropped). The Zod item schema in item-schema.ts is written
 * to match exactly this. At load time the real item_schema is flattened and compared with this
 * copy: any difference fails the load, so the Zod schema cannot drift silently. If the package
 * schema changes on purpose, update this copy AND the Zod schema together.
 */
export const ITEM_SCHEMA_SPEC = {
  "item_id": {
    "type": "string",
    "pattern": "^IT-[0-9]{5}$"
  },
  "microtopic_id": {
    "type": "string",
    "pattern": "^S[1-4]\\.[A-D]\\.[0-9]+\\.[0-9]{2}$"
  },
  "bullet_id": {
    "type": "string"
  },
  "section_id": {
    "enum": [
      "S1",
      "S2",
      "S3",
      "S4"
    ]
  },
  "stem": {
    "type": "string",
    "minLength": 10
  },
  "options[]": {
    "type": "string"
  },
  "options": {
    "type": "array",
    "minItems": 4,
    "maxItems": 5
  },
  "answer_index": {
    "type": "integer",
    "minimum": 0,
    "maximum": 4
  },
  "drop_if_4": {
    "type": [
      "integer",
      "null"
    ]
  },
  "difficulty": {
    "enum": [
      "D1",
      "D2",
      "D3",
      "D4",
      "D5"
    ]
  },
  "cognitive_level": {
    "enum": [
      "L1",
      "L2",
      "L3",
      "L4",
      "L5"
    ]
  },
  "qbank_tier": {
    "enum": [
      "FOUNDATION",
      "STANDARD",
      "CHALLENGING",
      "STRETCH",
      "PREREQUISITE_PRACTICE"
    ]
  },
  "classification": {
    "enum": [
      "OFFICIAL_EXPLICIT",
      "OFFICIAL_IMPLIED",
      "SUPPORTING",
      "ENRICHMENT",
      "MANAGER_ADJACENT"
    ]
  },
  "banking_context": {
    "type": "boolean"
  },
  "source_basis": {
    "enum": [
      "ORIGINAL",
      "PATTERN_FROM_EXTERNAL"
    ]
  },
  "ext_pattern_record_ids[]": {
    "type": "string",
    "pattern": "^(GATE20(24|25|26)|NIELIT2024|ICERT2023|STQC2021|ISRO2023)-Q[0-9]{3}$|^SAMPLE-0[1-3]$"
  },
  "ext_pattern_record_ids": {
    "type": "array"
  },
  "ext_source_ids[]": {
    "type": "string",
    "pattern": "^SRC-[0-9]{3}$"
  },
  "ext_source_ids": {
    "type": "array"
  },
  "explanation": {
    "type": "string",
    "minLength": 1
  },
  "reference_source_ids[]": {
    "type": "string",
    "pattern": "^SRC-[0-9]{3}$"
  },
  "reference_source_ids": {
    "type": "array",
    "minItems": 1
  },
  "distractor_rationales{^[0-4]$}": {
    "type": "string"
  },
  "distractor_rationales": {
    "type": "object",
    "patternProperties": [
      "^[0-4]$"
    ],
    "additionalProperties": false
  },
  "four_option_variant.options[]": {
    "type": "string"
  },
  "four_option_variant.options": {
    "type": "array",
    "minItems": 4,
    "maxItems": 4,
    "uniqueItems": true
  },
  "four_option_variant.answer_index": {
    "type": "integer",
    "minimum": 0,
    "maximum": 3
  },
  "four_option_variant.derived_from": {
    "type": "string"
  },
  "four_option_variant.shuffle_seed": {
    "type": "string"
  },
  "four_option_variant": {
    "type": "object",
    "required": [
      "options",
      "answer_index",
      "derived_from",
      "shuffle_seed"
    ],
    "additionalProperties": false,
    "properties": [
      "answer_index",
      "derived_from",
      "options",
      "shuffle_seed"
    ]
  },
  "standards_detail_flag": {
    "type": "boolean"
  },
  "standards_detail_note": {
    "type": "string",
    "minLength": 10
  },
  "stage": {
    "type": "string"
  },
  "status": {
    "enum": [
      "DRAFT_FOR_REVIEW",
      "REVISE",
      "APPROVED",
      "RETIRED"
    ]
  },
  "as_of_date": {
    "type": "string",
    "format": "date"
  },
  "author": {
    "type": "string"
  },
  "reviewer": {
    "type": [
      "string",
      "null"
    ]
  },
  "$": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "type": "object",
    "required": [
      "item_id",
      "microtopic_id",
      "bullet_id",
      "section_id",
      "stem",
      "options",
      "answer_index",
      "difficulty",
      "cognitive_level",
      "qbank_tier",
      "classification",
      "source_basis",
      "status",
      "reference_source_ids",
      "explanation"
    ],
    "properties": [
      "answer_index",
      "as_of_date",
      "author",
      "banking_context",
      "bullet_id",
      "classification",
      "cognitive_level",
      "difficulty",
      "distractor_rationales",
      "drop_if_4",
      "explanation",
      "ext_pattern_record_ids",
      "ext_source_ids",
      "four_option_variant",
      "item_id",
      "microtopic_id",
      "options",
      "qbank_tier",
      "reference_source_ids",
      "reviewer",
      "section_id",
      "source_basis",
      "stage",
      "standards_detail_flag",
      "standards_detail_note",
      "status",
      "stem"
    ],
    "allOf": [
      {
        "if": {
          "properties": {
            "source_basis": {
              "const": "PATTERN_FROM_EXTERNAL"
            }
          }
        },
        "then": {
          "required": [
            "ext_pattern_record_ids",
            "ext_source_ids"
          ]
        }
      },
      {
        "if": {
          "properties": {
            "options": {
              "minItems": 5
            }
          }
        },
        "then": {
          "required": [
            "drop_if_4",
            "four_option_variant"
          ]
        }
      },
      {
        "if": {
          "properties": {
            "standards_detail_flag": {
              "const": true
            }
          },
          "required": [
            "standards_detail_flag"
          ]
        },
        "then": {
          "required": [
            "standards_detail_note"
          ]
        }
      },
      {
        "if": {
          "properties": {
            "stage": {
              "const": "BP-DIAG-1"
            }
          },
          "required": [
            "stage"
          ]
        },
        "then": {
          "required": [
            "as_of_date",
            "author",
            "reviewer"
          ]
        }
      }
    ],
    "compatibility_note": "answer_index must be < len(options) and != drop_if_4; validated by the content pipeline. Every blueprint draws only items valid under this schema. This schema includes the diagnostic v1.2-draft overlay (see schema_overlay_diagnostic_v1_2_draft); the underlying academic package version remains 1.1.1.",
    "$id": "urn:sbi-dm:schema:item"
  }
} as const;
