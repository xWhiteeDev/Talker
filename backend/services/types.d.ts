export type TValidationType = 'string' | 'number' | 'object' | 'array' | 'date';

export type TRequirementsMap = {
  string: StringRequirements;
  number: NumberRequirements;
  array: ArrayRequirements;
  object: ObjectRequirements;
  date:DateRequirements
};

export type TValueMap = {
  string: string;
  number: number;
  array: any[];
  object: Record<string, unknown>;
  date:string;
};

export type TRequirements = {
  [K in TValidationType]: {
    type: K;
    requirements: TRequirementsMap[K];
  };
}[TValidationType];

export type TValidationHandler = {
  [K in TValidationType]: (toValidate: TValueMap[K], requirement: TRequirementsMap[K]) => boolean;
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

export interface DateRequirements {
  minAge?:number;
  maxAge?:number;
  canBeNull?:boolean
}
export interface ObjectRequirements {
  [key: string]: TRequirements;
}
