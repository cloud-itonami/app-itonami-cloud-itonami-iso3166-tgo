export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-tgo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.togomarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Tgo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Togolese Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Togolese public-sector market-entry compliance covering RCCM/NIF registration, ARCOP procurement oversight, and OHADA commercial-law obligations for the Republic of Togo (TGO)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/togo-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TogoBusinessEntity": "entityId",
  "ArcopProcurementFile": "procurementFileId",
  "CfeRegistrationProcedure": "procedureId",
  "DnccpAuditRecord": "auditRecordId",
  "OhadaStatuteProvision": "provisionId",
  "MarketEntryPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "register-togo-entity": {
    "objectType": "TogoBusinessEntity",
    "primaryKey": "entityId"
  },
  "submit-arcop-procurement": {
    "objectType": "ArcopProcurementFile",
    "primaryKey": "procurementFileId"
  },
  "initiate-cfe-procedure": {
    "objectType": "CfeRegistrationProcedure",
    "primaryKey": "procedureId"
  },
  "record-dnccp-audit": {
    "objectType": "DnccpAuditRecord",
    "primaryKey": "auditRecordId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "validate-statute-provision": {
    "objectType": "OhadaStatuteProvision",
    "primaryKey": "provisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
