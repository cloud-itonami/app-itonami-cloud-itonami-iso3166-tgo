import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objTogoBusinessEntity = defineObject({
  apiName: "TogoBusinessEntity",
  displayName: "Togolese Business Entity",
  pluralDisplayName: "Togolese Business Entitys",
  description: "A legal entity registered under OHADA commercial law in Togo, holding RCCM and NIF identifiers issued through the CFE.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rccmNumber: str(),
    nifNumber: str(),
    legalForm: str(),
    registrationDate: ts(),
    isActive: bool(),
    provisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArcopProcurementFile = defineObject({
  apiName: "ArcopProcurementFile",
  displayName: "ARCOP Procurement File",
  pluralDisplayName: "ARCOP Procurement Files",
  description: "A public-sector procurement dossier managed by the Autorité de Régulation de la Commande Publique under Loi n°2021-033.",
  primaryKeyPropertyApiName: "procurementFileId",
  titlePropertyApiName: "procurementFileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procurementFileId: str(),
    procurementType: str(),
    estimatedValue: dbl(),
    publicationDate: ts(),
    isReservedForYouthWomen: bool(),
    status: str(),
    provisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCfeRegistrationProcedure = defineObject({
  apiName: "CfeRegistrationProcedure",
  displayName: "CFE Registration Procedure",
  pluralDisplayName: "CFE Registration Procedures",
  description: "A formal registration procedure executed through the Centre de Formalités des Entreprises (CFE Togo) producing the carte unique de création d'entreprise.",
  primaryKeyPropertyApiName: "procedureId",
  titlePropertyApiName: "procedureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procedureId: str(),
    procedureType: str(),
    submissionDate: ts(),
    processingDays: int(),
    isCompleted: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDnccpAuditRecord = defineObject({
  apiName: "DnccpAuditRecord",
  displayName: "DNCCP Audit Record",
  pluralDisplayName: "DNCCP Audit Records",
  description: "An audit or compliance verification record produced by the Direction Nationale de Contrôle de la Commande Publique.",
  primaryKeyPropertyApiName: "auditRecordId",
  titlePropertyApiName: "auditRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditRecordId: str(),
    auditScope: str(),
    auditDate: ts(),
    findingsCount: int(),
    isCompliant: bool(),
    procurementFileId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOhadaStatuteProvision = defineObject({
  apiName: "OhadaStatuteProvision",
  displayName: "OHADA Statute Provision",
  pluralDisplayName: "OHADA Statute Provisions",
  description: "A specific provision from the OHADA Uniform Act on Commercial Law or related statutes applicable to Togolese market-entry compliance.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    statuteReference: str(),
    articleNumber: str(),
    effectiveDate: ts(),
    isInForce: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the market-entry compliance workflow for a business entity, tracked through the governor contract.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    startedAt: ts(),
    isCurrent: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityRegistrationProcedure = defineLink({
  apiName: "entityRegistrationProcedure",
  one: {
    object: objTogoBusinessEntity,
    metadata: {
      apiName: "registrationProcedures",
      displayName: "registrationProcedures",
      pluralDisplayName: "registrationProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCfeRegistrationProcedure,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementFileAudit = defineLink({
  apiName: "procurementFileAudit",
  one: {
    object: objArcopProcurementFile,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDnccpAuditRecord,
    metadata: {
      apiName: "auditedProcurementFile",
      displayName: "auditedProcurementFile",
      pluralDisplayName: "auditedProcurementFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "procurementFileId",
});

export const linkStatuteGovernsProcurement = defineLink({
  apiName: "statuteGovernsProcurement",
  one: {
    object: objOhadaStatuteProvision,
    metadata: {
      apiName: "governingProvisions",
      displayName: "governingProvisions",
      pluralDisplayName: "governingProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArcopProcurementFile,
    metadata: {
      apiName: "governedProcurementFile",
      displayName: "governedProcurementFile",
      pluralDisplayName: "governedProcurementFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provisionId",
});

export const linkEntityPhaseProgression = defineLink({
  apiName: "entityPhaseProgression",
  one: {
    object: objTogoBusinessEntity,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "currentPhaseEntity",
      displayName: "currentPhaseEntity",
      pluralDisplayName: "currentPhaseEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteGovernsEntity = defineLink({
  apiName: "statuteGovernsEntity",
  one: {
    object: objOhadaStatuteProvision,
    metadata: {
      apiName: "applicableProvisions",
      displayName: "applicableProvisions",
      pluralDisplayName: "applicableProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTogoBusinessEntity,
    metadata: {
      apiName: "governedEntity",
      displayName: "governedEntity",
      pluralDisplayName: "governedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provisionId",
});

export const actionRegisterTogoEntity = defineCreateObjectAction({
  objectType: objTogoBusinessEntity,
  apiName: "register-togo-entity",
  displayName: "Register Togolese Entity",
  description: "Creates a new business entity record with RCCM and NIF identifiers assigned through the CFE Togo.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rccmNumber: reqStr(),
    nifNumber: reqStr(),
    legalForm: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitArcopProcurement = defineCreateObjectAction({
  objectType: objArcopProcurementFile,
  apiName: "submit-arcop-procurement",
  displayName: "Submit ARCOP Procurement",
  description: "Submits a new public-sector procurement dossier to the ARCOP e-procurement platform for publication.",
  status: "active",
  parameterConfiguration: {
    procurementFileId: reqStr(),
    procurementType: reqStr(),
    estimatedValue: reqDbl(),
    publicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateCfeProcedure = defineCreateObjectAction({
  objectType: objCfeRegistrationProcedure,
  apiName: "initiate-cfe-procedure",
  displayName: "Initiate CFE Procedure",
  description: "Opens a new registration procedure at the Centre de Formalités des Entreprises for a business entity.",
  status: "active",
  parameterConfiguration: {
    procedureId: reqStr(),
    procedureType: reqStr(),
    submissionDate: reqTs(),
    processingDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDnccpAudit = defineCreateObjectAction({
  objectType: objDnccpAuditRecord,
  apiName: "record-dnccp-audit",
  displayName: "Record DNCCP Audit",
  description: "Logs a compliance audit finding from the Direction Nationale de Contrôle de la Commande Publique against a procurement file.",
  status: "active",
  parameterConfiguration: {
    auditRecordId: reqStr(),
    auditScope: reqStr(),
    auditDate: reqTs(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a business entity to the next phase in the market-entry compliance workflow.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateStatuteProvision = defineCreateObjectAction({
  objectType: objOhadaStatuteProvision,
  apiName: "validate-statute-provision",
  displayName: "Validate Statute Provision",
  description: "Confirms whether a given OHADA or national statute provision is currently in force and applicable.",
  status: "active",
  parameterConfiguration: {
    provisionId: reqStr(),
    statuteReference: reqStr(),
    articleNumber: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
