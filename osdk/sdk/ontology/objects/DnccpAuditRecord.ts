import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ArcopProcurementFile } from './ArcopProcurementFile.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DnccpAuditRecord {
  export type PropertyKeys =
    | 'auditDate'
    | 'auditRecordId'
    | 'auditScope'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'findingsCount'
    | 'governanceStatus'
    | 'isCompliant'
    | 'procurementFileId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditedProcurementFile: $SingleLinkAccessor<ArcopProcurementFile>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditDate'
     */
    readonly auditDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditRecordId'
     */
    readonly auditRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AuditScope'
     */
    readonly auditScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FindingsCount'
     */
    readonly findingsCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCompliant'
     */
    readonly isCompliant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcurementFileId'
     */
    readonly procurementFileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DnccpAuditRecord, DnccpAuditRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DnccpAuditRecord.Props = keyof DnccpAuditRecord.Props,
  > = $Osdk.Instance<DnccpAuditRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DnccpAuditRecord.Props = keyof DnccpAuditRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DnccpAuditRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DnccpAuditRecord';
  primaryKeyApiName: 'auditRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DnccpAuditRecord.ObjectSet;
    props: DnccpAuditRecord.Props;
    linksType: DnccpAuditRecord.Links;
    strictProps: DnccpAuditRecord.StrictProps;
    requiredProps: 'auditRecordId';
    apiName: 'DnccpAuditRecord';
    description: 'An audit or compliance verification record produced by the Direction Nationale de Contrôle de la Commande Publique.';
    displayName: 'DNCCP Audit Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      auditedProcurementFile: $ObjectMetadata.Link<ArcopProcurementFile, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'auditRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditDate'
       */
      auditDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditRecordId'
       */
      auditRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditScope'
       */
      auditScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingsCount'
       */
      findingsCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCompliant'
       */
      isCompliant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcurementFileId'
       */
      procurementFileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DnccpAuditRecord';
    status: 'ACTIVE';
    titleProperty: 'auditRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const DnccpAuditRecord = {
  type: 'object',
  apiName: 'DnccpAuditRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'auditRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DnccpAuditRecord',
  },
} satisfies DnccpAuditRecord & { internalDoNotUseMetadata: { rid: string } } as DnccpAuditRecord;
