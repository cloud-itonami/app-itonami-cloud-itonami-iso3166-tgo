import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DnccpAuditRecord } from './DnccpAuditRecord.js';
import type { OhadaStatuteProvision } from './OhadaStatuteProvision.js';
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

export namespace ArcopProcurementFile {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedValue'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReservedForYouthWomen'
    | 'procurementFileId'
    | 'procurementType'
    | 'provisionId'
    | 'publicationDate'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditRecords: DnccpAuditRecord.ObjectSet;
    readonly governedProcurementFile: $SingleLinkAccessor<OhadaStatuteProvision>;
  }

  export interface Props {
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
     *   display name: 'EstimatedValue'
     */
    readonly estimatedValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsReservedForYouthWomen'
     */
    readonly isReservedForYouthWomen: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcurementFileId'
     */
    readonly procurementFileId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProcurementType'
     */
    readonly procurementType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvisionId'
     */
    readonly provisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationDate'
     */
    readonly publicationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ArcopProcurementFile, ArcopProcurementFile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArcopProcurementFile.Props = keyof ArcopProcurementFile.Props,
  > = $Osdk.Instance<ArcopProcurementFile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArcopProcurementFile.Props = keyof ArcopProcurementFile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ArcopProcurementFile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ArcopProcurementFile';
  primaryKeyApiName: 'procurementFileId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ArcopProcurementFile.ObjectSet;
    props: ArcopProcurementFile.Props;
    linksType: ArcopProcurementFile.Links;
    strictProps: ArcopProcurementFile.StrictProps;
    requiredProps: 'procurementFileId';
    apiName: 'ArcopProcurementFile';
    description: 'A public-sector procurement dossier managed by the Autorité de Régulation de la Commande Publique under Loi n°2021-033.';
    displayName: 'ARCOP Procurement File';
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
      auditRecords: $ObjectMetadata.Link<DnccpAuditRecord, true>;
      governedProcurementFile: $ObjectMetadata.Link<OhadaStatuteProvision, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'procurementFileId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EstimatedValue'
       */
      estimatedValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsReservedForYouthWomen'
       */
      isReservedForYouthWomen: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcurementFileId'
       */
      procurementFileId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcurementType'
       */
      procurementType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvisionId'
       */
      provisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationDate'
       */
      publicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ArcopProcurementFile';
    status: 'ACTIVE';
    titleProperty: 'procurementFileId';
    type: 'object';
    visibility: undefined;
  };
}

export const ArcopProcurementFile = {
  type: 'object',
  apiName: 'ArcopProcurementFile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'procurementFileId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ArcopProcurementFile',
  },
} satisfies ArcopProcurementFile & { internalDoNotUseMetadata: { rid: string } } as ArcopProcurementFile;
