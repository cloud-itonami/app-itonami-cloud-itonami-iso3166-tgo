import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitArcopProcurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReservedForYouthWomen: {
      displayName: 'IsReservedForYouthWomen';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    procurementFileId: {
      displayName: 'ProcurementFileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procurementType: {
      displayName: 'ProcurementType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provisionId: {
      displayName: 'ProvisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Submits a new public-sector procurement dossier to the ARCOP e-procurement platform for publication.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReservedForYouthWomen?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly procurementFileId: ActionParam.PrimitiveType<'string'>;

    readonly procurementType: ActionParam.PrimitiveType<'string'>;

    readonly provisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a new public-sector procurement dossier to the ARCOP e-procurement platform for publication.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitArcopProcurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitArcopProcurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a new public-sector procurement dossier to the ARCOP e-procurement platform for publication.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReservedForYouthWomen]
 * @param {ActionParam.PrimitiveType<"string">} procurementFileId
 * @param {ActionParam.PrimitiveType<"string">} procurementType
 * @param {ActionParam.PrimitiveType<"string">} [provisionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitArcopProcurement extends ActionDefinition<submitArcopProcurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitArcopProcurement';
    description: 'Submits a new public-sector procurement dossier to the ARCOP e-procurement platform for publication.';
    displayName: 'Submit ARCOP Procurement';
    modifiedEntities: {
      ArcopProcurementFile: {
        created: true;
        modified: false;
      };
    };
    parameters: submitArcopProcurement.ParamsDefinition;
    rid: 'ri.action.submit-arcop-procurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-arcop-procurement';

    signatures: submitArcopProcurement.Signatures;
  };
  apiName: 'submitArcopProcurement';
  type: 'action';
  unsanitizedApiName: 'submit-arcop-procurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitArcopProcurement: submitArcopProcurement = {
  apiName: 'submitArcopProcurement',
  type: 'action',
  unsanitizedApiName: 'submit-arcop-procurement',
  osdkMetadata: $osdkMetadata,
};
