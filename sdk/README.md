# jobmentis

Client and command line for the [JobMentis API](https://www.jobmentis.com/en/developers): what jobs pay, what employers ask for, how one employer hires, practice interview questions, and whether a job posting is still open. No dependencies. Node 20 or later.

## Try it without a key

```bash
npx jobmentis salary data-analyst united-states --test
```

`--test` answers fixed examples and counts nothing.

## Get a key

Free, at [jobmentis.com/en/developers](https://www.jobmentis.com/en/developers). Then:

```bash
export JOBMENTIS_API_KEY=jmk_...
npx jobmentis salary product-manager germany
npx jobmentis questions google swe
npx jobmentis check https://jobs.example.com/data-analyst --title "Data analyst"
```

An AI agent can give itself a small key, with no email:

```bash
npx jobmentis key --agent "PayBot 1.2" --purpose "Answer what a nurse earns in France"
```

## In code

```js
import { JobMentis, JobMentisError } from 'jobmentis';

const api = new JobMentis(); // reads JOBMENTIS_API_KEY

const { percentiles, currency, basis } = await api.getSalary('data-analyst', 'united-states');
console.log(percentiles.p50, currency, basis);

try {
    await api.getCompany('no such company');
} catch (e) {
    if (e instanceof JobMentisError) console.log(e.status, e.code, e.message);
}
```

Keep the key on your server. The API does not answer calls from a web page.

| Method | Command | What you get |
|---|---|---|
| `checkPosting({ url, text, title, country })` | `check` | Whether a job is still open, and its risk signals |
| `getCompany(company)` | `company` | How one employer hires |
| `getInterviewQuestions(company, role)` | `questions` | Three practice questions |
| `getJobMarket()` | `market` | Skills, pay shown, remote work and time open, in the postings JobMentis reads |
| `getSalary(role, country)` | `salary` | Gross annual pay at four percentiles |
| `listSalaries({ limit, cursor })` | `salaries` | The role and country ids that work |
| `registerAgent({ agent, purpose })` | `key` | A small key for an AI agent |

## When you show the data

- Look at `basis` first. `regional_estimate` is an estimate by JobMentis, not an official figure.
- Show `source.licence_notice` when there is one, and link `page_url`.
- A posting check lists signals. It cannot tell that a job is fake, or that it is real.

Fields, limits and versioning: [developer docs](https://www.jobmentis.com/en/developers) and [openapi.json](https://www.jobmentis.com/openapi.json).
