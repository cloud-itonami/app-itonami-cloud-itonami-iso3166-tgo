import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ArcopProcurementFile } from './ArcopProcurementFile.js';
import type { TogoBusinessEntity } from './TogoBusinessEntity.js';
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

export namespace OhadaStatuteProvision {
  export type PropertyKeys =
    | 'articleNumber'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isInForce'
    | 'provisionId'
    | 'statuteReference'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applicableProvisions: TogoBusinessEntity.ObjectSet;
    readonly governingProvisions: ArcopProcurementFile.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArticleNumber'
     */
    readonly articleNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsInForce'
     */
    readonly isInForce: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvisionId'
     */
    readonly provisionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StatuteReference'
     */
    readonly statuteReference: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<OhadaStatuteProvision, OhadaStatuteProvision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OhadaStatuteProvision.Props = keyof OhadaStatuteProvision.Props,
  > = $Osdk.Instance<OhadaStatuteProvision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OhadaStatuteProvision.Props = keyof OhadaStatuteProvision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OhadaStatuteProvision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OhadaStatuteProvision';
  primaryKeyApiName: 'provisionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OhadaStatuteProvision.ObjectSet;
    props: OhadaStatuteProvision.Props;
    linksType: OhadaStatuteProvision.Links;
    strictProps: OhadaStatuteProvision.StrictProps;
    requiredProps: 'provisionId';
    apiName: 'OhadaStatuteProvision';
    description: 'A specific provision from the OHADA Uniform Act on Commercial Law or related statutes applicable to Togolese market-entry compliance.';
    displayName: 'OHADA Statute Provision';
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
      applicableProvisions: $ObjectMetadata.Link<TogoBusinessEntity, true>;
      governingProvisions: $ObjectMetadata.Link<ArcopProcurementFile, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'provisionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArticleNumber'
       */
      articleNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsInForce'
       */
      isInForce: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvisionId'
       */
      provisionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteReference'
       */
      statuteReference: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.OhadaStatuteProvision';
    status: 'ACTIVE';
    titleProperty: 'provisionId';
    type: 'object';
    visibility: undefined;
  };
}

export const OhadaStatuteProvision = {
  type: 'object',
  apiName: 'OhadaStatuteProvision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'provisionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OhadaStatuteProvision',
  },
} satisfies OhadaStatuteProvision & { internalDoNotUseMetadata: { rid: string } } as OhadaStatuteProvision;
