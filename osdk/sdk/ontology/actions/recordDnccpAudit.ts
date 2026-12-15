import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDnccpAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditDate: {
      displayName: 'AuditDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    auditRecordId: {
      displayName: 'AuditRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditScope: {
      displayName: 'AuditScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingsCount: {
      displayName: 'FindingsCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    procurementFileId: {
      displayName: 'ProcurementFileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Logs a compliance audit finding from the Direction Nationale de Contrôle de la Commande Publique against a procurement file.
   */
  export interface Params {
    readonly auditDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly auditRecordId: ActionParam.PrimitiveType<'string'>;

    readonly auditScope: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly procurementFileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a compliance audit finding from the Direction Nationale de Contrôle de la Commande Publique against a procurement file.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDnccpAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDnccpAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a compliance audit finding from the Direction Nationale de Contrôle de la Commande Publique against a procurement file.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} auditDate
 * @param {ActionParam.PrimitiveType<"string">} auditRecordId
 * @param {ActionParam.PrimitiveType<"string">} auditScope
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} findingsCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"string">} [procurementFileId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDnccpAudit extends ActionDefinition<recordDnccpAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDnccpAudit';
    description: 'Logs a compliance audit finding from the Direction Nationale de Contrôle de la Commande Publique against a procurement file.';
    displayName: 'Record DNCCP Audit';
    modifiedEntities: {
      DnccpAuditRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDnccpAudit.ParamsDefinition;
    rid: 'ri.action.record-dnccp-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-dnccp-audit';

    signatures: recordDnccpAudit.Signatures;
  };
  apiName: 'recordDnccpAudit';
  type: 'action';
  unsanitizedApiName: 'record-dnccp-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDnccpAudit: recordDnccpAudit = {
  apiName: 'recordDnccpAudit',
  type: 'action',
  unsanitizedApiName: 'record-dnccp-audit',
  osdkMetadata: $osdkMetadata,
};
