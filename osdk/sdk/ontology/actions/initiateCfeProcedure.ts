import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateCfeProcedure {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    procedureId: {
      displayName: 'ProcedureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procedureType: {
      displayName: 'ProcedureType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    processingDays: {
      displayName: 'ProcessingDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Opens a new registration procedure at the Centre de Formalités des Entreprises for a business entity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly procedureId: ActionParam.PrimitiveType<'string'>;

    readonly procedureType: ActionParam.PrimitiveType<'string'>;

    readonly processingDays: ActionParam.PrimitiveType<'integer'>;

    readonly submissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new registration procedure at the Centre de Formalités des Entreprises for a business entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateCfeProcedure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateCfeProcedure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new registration procedure at the Centre de Formalités des Entreprises for a business entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} procedureId
 * @param {ActionParam.PrimitiveType<"string">} procedureType
 * @param {ActionParam.PrimitiveType<"integer">} processingDays
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateCfeProcedure extends ActionDefinition<initiateCfeProcedure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateCfeProcedure';
    description: 'Opens a new registration procedure at the Centre de Formalités des Entreprises for a business entity.';
    displayName: 'Initiate CFE Procedure';
    modifiedEntities: {
      CfeRegistrationProcedure: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateCfeProcedure.ParamsDefinition;
    rid: 'ri.action.initiate-cfe-procedure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-cfe-procedure';

    signatures: initiateCfeProcedure.Signatures;
  };
  apiName: 'initiateCfeProcedure';
  type: 'action';
  unsanitizedApiName: 'initiate-cfe-procedure';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateCfeProcedure: initiateCfeProcedure = {
  apiName: 'initiateCfeProcedure',
  type: 'action',
  unsanitizedApiName: 'initiate-cfe-procedure',
  osdkMetadata: $osdkMetadata,
};
