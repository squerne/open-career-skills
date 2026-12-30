#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { JobMentis, JobMentisError, registerAgent, TEST_KEY } from './index.js';

const HELP = `Usage: jobmentis <command>

  check <link>                     Is this job still open, and what does its posting show
  check --text -                   The same, for the words of a posting read from standard input
  company <company>                How one employer hires
  key --agent <name> --purpose <why>  A small key for an AI agent, with no email
  market                           What employers ask for and show in their postings
  questions <company> <role>       Three practice interview questions
  salaries [--limit n --cursor c]  Roles and countries that have a salary figure
  salary <role> <country>          What a role pays in a country

Options
  --country <country>   Country of the job, for check
  --title <title>       Job title, for check
  --test                Use the test key: fixed examples, nothing counted

Answers are JSON. Set your key in JOBMENTIS_API_KEY. Get one at https://www.jobmentis.com/en/developers`;

const OPTIONS = {
    ...Object.fromEntries(['agent', 'country', 'cursor', 'limit', 'purpose', 'text', 'title'].map((name) => [name, { type: 'string' }])),
    help: { type: 'boolean', short: 'h' },
    test: { type: 'boolean' },
};

async function standardInput() {
    let text = '';
    for await (const part of process.stdin.setEncoding('utf8')) text += part;
    return text;
}

/** Command: how many words it needs after its name, and the call. */
const COMMANDS = {
    check: [0, async (api, [url], { text, title, country }) => {
        if (!url && !text) throw new TypeError('check needs a link or --text');
        return api.checkPosting({ url, text: text === '-' ? await standardInput() : text, title, country });
    }],
    company: [1, (api, [company]) => api.getCompany(company)],
    key: [0, (_, __, { agent, purpose }) => {
        if (!agent || !purpose) throw new TypeError('key needs --agent and --purpose');
        return registerAgent({ agent, purpose });
    }],
    market: [0, (api) => api.getJobMarket()],
    questions: [2, (api, [company, role]) => api.getInterviewQuestions(company, role)],
    salaries: [0, (api, _, { limit, cursor }) => api.listSalaries({ limit, cursor })],
    salary: [2, (api, [role, country]) => api.getSalary(role, country)],
};

try {
    const { values, positionals: [name, ...words] } = parseArgs({ options: OPTIONS, allowPositionals: true });
    if (values.help || !name) {
        console.log(HELP);
    } else {
        const [needs, run] = Object.hasOwn(COMMANDS, name) ? COMMANDS[name] : [];
        if (!run) throw new TypeError(`no command named ${name}`);
        if (words.length < needs) throw new TypeError(`${name} needs ${needs} ${needs === 1 ? 'word' : 'words'} after it`);
        console.log(JSON.stringify(await run(new JobMentis(values.test ? { apiKey: TEST_KEY } : {}), words, values), null, 2));
    }
} catch (e) {
    // 2: the command was typed wrong. 1: the API or the network said no.
    const typed = e instanceof TypeError && !e.cause;
    console.error(e instanceof JobMentisError && e.code ? `${e.code}: ${e.message}` : e.message);
    if (typed) console.error('Run jobmentis --help to see the commands.');
    process.exitCode = typed ? 2 : 1;
}
