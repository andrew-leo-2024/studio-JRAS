export interface Provenance {
  source_id?: string;
  author?: string;
  created_at?: string;
  hash?: string;
  taxonomy_version?: string;
  model_version?: string;
  ruleset_id?: string;
  ruleset_version?: string;
}

export interface Primitive {
  id: string;
  ontology?: string[];
  function?: string;
  processes?: string[];
  inputs?: string[];
  outputs?: string[];
  constraints?: Record<string, string | boolean | number>;
  behavior_modes?: string[];
  autonomy_level?: string;
cps_relevance?: string;
  digital_twin_relevance?: string;
  cross_role_relevance?: number;
  truth_conditions?: string;
  justification_model?: string;
  uncertainty_model?: string;
  belief_revision?: string;
  epistemic_risks?: string[];
  provenance?: Provenance;
  evolution?: string[];
}

export interface Composite {
  id: string;
  type?: string;
  composition: string[];
  orchestration?: string;
  processes?: string[];
  constraints?: Record<string, string | boolean | number>;
  autonomy_level?: string;
  behavior_modes?: string[];
  relations?: { to: string; type: string }[];
  truth_conditions?: string;
  uncertainty_propagation?: string;
  cps_digital_twin_role?: boolean;
  governance_implications?: string[];
  provenance?: Provenance;
  justification?: string;
}

export interface Role {
  id: string;
  name: string;
  summary: string;
  foundational_functions?: string[];
  core_processes?: string[];
  micro_capabilities?: string[];
  provenance?: Provenance;
  tags?: string[];
}

export interface Relation {
  from: string;
  to: string;
  type: string;
}

export interface AgentSystem {
  meta: {
    schema_version: string;
    generated_at: string;
  };
  role: Role;
  primitives: Primitive[];
  composites: Composite[];
  relations: Relation[];
}
