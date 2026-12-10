// One Line for 2027: Bitcoin and AI — entry program.
//
// Writes the forecast to /output/entry.txt. The call: agents will
// not turn Bitcoin into everyday currency in 2027; they will turn
// it into a meter, paying sats per API call and per unit of data.
// The price band is the falsifiable part, and "more likely than
// not" is the honest confidence attached to the whole line.
// A meter gets read a million times a day and argued about never.

import { mkdir as makeFolder, writeFile as saveText } from "node:fs/promises";
import { dirname as parentOf } from "node:path";

interface ForecastSpec {
  sentence: string;
  destination: string;
  floor: number;
  ceiling: number;
}

const spec: ForecastSpec = {
  sentence:
    "My 2027 call: agents won't make Bitcoin a currency, they'll make it a meter — sats per API call — and BTC ends the year between $60k and $150k, more likely than not.",
  destination: "/output/entry.txt",
  floor: 1,
  ceiling: 200,
};

function validate(candidate: string, floor: number, ceiling: number): string[] {
  const problems: string[] = [];
  if (candidate.trim().length === 0) {
    problems.push("the forecast is blank, which predicts nothing");
  }
  if (candidate.length < floor) {
    problems.push(`entry runs ${candidate.length} characters, under the ${floor} allowed`);
  }
  if (candidate.length > ceiling) {
    problems.push(`entry runs ${candidate.length} characters, over the ${ceiling} allowed`);
  }
  if (/[\r\n]/.test(candidate)) {
    problems.push("the forecast must fit on one line");
  }
  return problems;
}

async function publish(text: string, destination: string): Promise<void> {
  await makeFolder(parentOf(destination), { recursive: true });
  await saveText(destination, text, "utf8");
}

async function main(): Promise<void> {
  const problems = validate(spec.sentence, spec.floor, spec.ceiling);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`refusing to forecast: ${problem}`);
    }
    process.exitCode = 1;
    return;
  }
  await publish(spec.sentence, spec.destination);
  console.log(`wrote ${spec.sentence.length} characters to ${spec.destination}`);
}

main();
