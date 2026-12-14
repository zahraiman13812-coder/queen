export type Branch={name:string;address:string;phone:string;hours:string};
export function emptyBranches():Branch[];
export function validBranches(value:unknown):value is Branch[];
export function normalizeBranches(value:unknown):Branch[];
