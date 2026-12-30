/** Client for the JobMentis API. Docs: https://www.jobmentis.com/en/developers */
const ORIGIN = 'https://www.jobmentis.com';
const BASE = '/api/public/v1';

/** Answers fixed examples and counts nothing. */
export const TEST_KEY = 'jmk_test';

export class JobMentisError extends Error {
    constructor(status, body, retryAfter) {
        super(body?.message ?? `JobMentis answered ${status}`);
        this.name = 'JobMentisError';
        this.status = status;
        /** Stable code for your program, or null when the firewall answered. */
        this.code = body?.error ?? null;
        /** Seconds to wait, or null. */
        this.retryAfter = retryAfter;
    }
}

async function send(fetch, url, { headers, body } = {}) {
    const res = await fetch(url, {
        method: body ? 'POST' : 'GET',
        headers: { accept: 'application/json', ...(body ? { 'content-type': 'application/json' } : {}), ...headers },
        ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const answer = await res.json().catch(() => null);
    if (!res.ok || answer === null) throw new JobMentisError(res.status, answer, Number(res.headers.get('retry-after')) || null);
    return answer;
}

export class JobMentis {
    #get;
    #post;

    constructor({ apiKey = globalThis.process?.env?.JOBMENTIS_API_KEY, origin = ORIGIN, fetch = globalThis.fetch } = {}) {
        const headers = apiKey ? { authorization: `Bearer ${apiKey}` } : {};
        this.#get = (path) => send(fetch, `${origin}${BASE}${path}`, { headers });
        this.#post = (path, body) => send(fetch, `${origin}${BASE}${path}`, { headers, body });
    }

    /** The roles and countries that have a figure: all of them, or a page with `limit` and `cursor`. */
    listSalaries({ limit, cursor } = {}) {
        const query = new URLSearchParams({ ...(limit ? { limit: String(limit) } : {}), ...(cursor ? { cursor } : {}) });
        return this.#get(`/salaries${query.size ? `?${query}` : ''}`);
    }

    /** What a role pays in a country. Read `basis` before you quote a figure. */
    getSalary(role, country) {
        return this.#get(`/salaries/${encodeURIComponent(role)}/${encodeURIComponent(country)}`);
    }

    /** What employers ask for and show, in the postings JobMentis reads. */
    getJobMarket() {
        return this.#get('/job-market');
    }

    /** How one employer hires, by id or exact name. */
    getCompany(company) {
        return this.#get(`/companies/${encodeURIComponent(company)}`);
    }

    /** Three practice questions for a company and role. */
    getInterviewQuestions(company, role) {
        return this.#get(`/companies/${encodeURIComponent(company)}/questions/${encodeURIComponent(role)}`);
    }

    /** Whether a job is still open, and the risk signals in its posting. Send `url`, `text` or both. */
    checkPosting({ url, text, title, country }) {
        return this.#post('/posting-check', { url, text, title, country });
    }
}

/**
 * A small key for an AI agent, with no email and no person. If the network drops the answer, it asks
 * once more with the same Idempotency-Key, which gives the same key and not a second one.
 */
export async function registerAgent({ agent, purpose, idempotencyKey = globalThis.crypto.randomUUID(), origin = ORIGIN, fetch = globalThis.fetch }) {
    const ask = () => send(fetch, `${origin}/api/developers/key/agent`, { headers: { 'idempotency-key': idempotencyKey }, body: { agent, purpose } });
    try {
        return await ask();
    } catch (e) {
        if (e instanceof JobMentisError) throw e;
        return ask();
    }
}
