export var var1Boolean: boolean = true;
export var var2Decimal: number = 13;
export var var3Hex: number = 0xf00d;
export let var4Binary: number = 0b111111;
export let var5Octal: number = 0o744;
export var var6String: string = "Hello, world!";
export let var7Array: (string | number | {a: number})[] = [
  1, 'test', {a: 3}, 4, 5
];
export let var8NumericArray: number[] = [1, 2, 3, 4, 5];
export let var9Tuple: [string,number] = ['key', 12345]
export enum Color {
  Red = 1, Green = 2, Blue = 4
}
export let var10Enum = Color.Blue;
export let var11ArrayOfAny: any[] = [1, 'test', {a: 3}, 4, 5];
export function var12VoidFunction(): void{
  console.log("Hello there!")
}
export let var13Null: null = null;
export let var14Undefined: undefined = undefined;
export function var15NeverFunction(): never {
  throw new Error("This function never return anything")
}