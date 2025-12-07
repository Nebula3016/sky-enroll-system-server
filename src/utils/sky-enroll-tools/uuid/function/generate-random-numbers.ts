import { generateUUIDOptionsV1Interface } from "../types/generate-random-numbers";

export function generateRandomNumbersV1(
  length: number = 20,
  options: generateUUIDOptionsV1Interface = {
    prefix: "",
    suffix: "",
  },
): string {
  const timestamp: string = new Date().getTime().toString();
  const random: string = Math.random().toString(10).substring(2);
  let generate: string = (timestamp + random).substring(0, length);
  if (options.prefix) {
    generate = generate.slice(options.prefix.length);
  } else if (options.suffix) {
    generate = generate.slice(generate.length - options.suffix.length);
  }
  generate = (options.prefix ?? "") + generate + (options.suffix ?? "");
  return generate;
}
