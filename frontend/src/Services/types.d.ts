export type Types = 'string' | 'number' | 'object' | 'array';

export type RequirementsMap = {
  string: StringRequirements;
  number: NumberRequirements;
  array: ArrayRequirements;
  object: ObjectRequirements;
};

export type TValueMap = {
  string: string;
  number: number;
  array: unknown[];
  object: Record<string, unknown>;
};

export type TRequirements = {
  [K in Types]: {
    type: K;
    requirements: RequirementsMap[K];
  };
}[Types];

export type TValidationHandler = {
  [K in Types]: (toValidate: TValueMap[K], requirement: RequirementsMap[K]) => boolean;
};

export interface NumberRequirements {
  min?: number;
  max?: number;
  canBeNull?: boolean;
}
export interface StringRequirements {
  minLength?: number;
  maxLength?: number;
  trimmed?: boolean;
  expectedValues?: string[];
  regex?: RegExp;
  canBeNull?: boolean;
  maxBytes?:number
}
export interface ArrayRequirements {
  minElements?: number;
  maxElements?: number;
  canBeNull?: boolean;
}

export interface ObjectRequirements {
  [key: string]: TRequirements;
}
